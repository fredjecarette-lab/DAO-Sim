import type { FriendWords } from "./types";

// Ye Wan'er: she has an opera house of her own now, with a hole in its roof, and does her good deeds in disguise.
export const FRIEND_WANER: FriendWords = {
  id: "waner",
  game: "four",
  pick: "Seven columns, two colours and a stab in the back~ They’ve put my childhood in a frame, my saint. I’ll go first.",
  plays: {
    pitch: {
      in: [
        "Straight down the throat~ Two points, and not a hair out of place. I could be sick.",
        "Oh, bravo. No, sit down, darling, one doesn’t bow for the mouth.",
        "In it goes. And you did it looking at me, you showy creature. Do it again and I’ll swoon on somebody.",
      ],
      inHers: [
        "Two for the wicked lady~ You may throw flowers. You may throw jewellery, if you’re out of flowers.",
        "Did you see the wrist? I stole that wrist from a swordswoman, along with her afternoon.",
        "In! And I was talking the whole time. Imagine if I’d been paying attention~",
      ],
      ear: [
        "Through the ear? I felt that in my own, my saint. Who’s been teaching you subtlety behind my back?",
        "Three. Well! One lets a man into one’s theatre and he steals the second act.",
        "That was indecently good. I’m going to look out of the window until I’ve stopped admiring you.",
      ],
      earHers: [
        "The little ear~ I’ve always known how to get a word into one of those.",
        "Three points, and the vase never felt a thing. I’m told I leave a room the same way.",
        "Oh, that one I’d like painted. Me, the arrow, and your poor face, in oils.",
      ],
      miss: [
        "And the messenger dies in the wings, his letter undelivered~ Tragic. Next arrow.",
        "The floor thanks you for thinking of it, my saint. It gets so few presents.",
        "Hush, I won’t tell. I’ll merely hum about it, at dinner, in front of people.",
      ],
      missHers: [
        "That was a feint. The real arrow’s still up my sleeve. ...It’s this one. Hush.",
        "Somebody moved the vase. No, I know that it moves. I mean that somebody ought to be punished~",
        "Missed! How humanising. I do one a year, for the look of the thing.",
      ],
      plan: [
        "Keep your eye on the vase, not on my ankle. It moves between throws. So does the vase~",
        "You’re ahead, darling, so play the dull safe mouth. I’m behind, so I shall have to be thrilling.",
        "The ears pay three, and they ruin honest men. Do try one~ I’m asking as your friend.",
      ],
    },
    four: {
      three: [
        "Three of yours in a row, and that look of a man whistling past a guard~ I can count, my saint.",
        "Oh, there’s a plot. I do like to be plotted against by someone with nice hands.",
        "Three! And the fourth hole wide open. Were you going to mention it, or simply let me perish?",
      ],
      threeHers: [
        "Three little stones, darling, arm in arm. Who’s going to stop them? ...I’d hurry.",
        "Look away from my eyes and at the frame, my saint. That was your cue, and I’m a generous actress.",
        "One more and the curtain’s down~ Shall I hum something funereal while you think?",
      ],
      block: [
        "You’ve sat on my fourth. *She taps the stone with one long nail.* That’s the rudest thing anyone’s done to me since breakfast.",
        "Foiled! And I’d already written the speech. It had a sob in it.",
        "Oh, you noticed. I put such a lovely distraction three columns over, too.",
      ],
      blockHers: [
        "No, no~ That chair’s taken, darling. I’m in it.",
        "I dropped it in your way, and I’d do it again. Villainess. It’s painted on the door.",
        "Did that hurt? Tell me precisely where. I’m collecting notes for act four.",
      ],
      slip: [
        "My saint... you had it. It was there, one stone, one! You stepped over it like a puddle~",
        "You could have finished me, and you put it over there? I’ve been spared by a man who wasn’t looking.",
        "Oh, I shan’t say what you missed. I’ll say it at length, later, when I’ve won.",
      ],
      plan: [
        "Take the middle column while nobody’s fighting over it. Every good plot runs through the middle~",
        "Mind what you put under my stones, my saint. Whatever you drop, I may stand on it.",
        "Threaten me in two places at once. I’ve only the one stone a turn, poor weak woman that I am.",
      ],
    },
  },
  claims: {
    day: [
      {
        line: "The winner’s fee, my saint~ My new understudy has a wedding scene to rehearse, and no groom. You’ll stand there, you’ll look adoring, and you’ll be read at. She’s sixty-eight.",
        pay: ["Which side is my best?", "I’ll bring her flowers"],
        back: "She’ll have you eating from her hand by the second page. *She turns your chin to the light, considering.* This side. No. Oh, it’s hopeless, they’re both your best, how is anyone supposed to direct you?",
      },
      {
        line: "I’ve won, so I’ll have a compliment. Not one of the good ones. I’ve a drawer full of moonlight and jade. I want something true about me that nobody would ever put in a song~",
        pay: ["You snore in two voices", "You feed every stray cat"],
        back: "*The fan stops.* That’s a slander, and it’s accurate, and I’ll deny it in three provinces. *She’s delighted. She writes it on the inside of the fan, very small.* There. That’s going next to my face.",
      },
    ],
    night: [
      {
        line: "I won, and I’ve sent the audience home. Now, there’s a portrait here that I’ve never let the box office have. *A card turns over between her two fingers, slowly, like the end of a scene.* One performance, {name}. One seat.",
        pay: ["I’ll take the seat", "Is there an interval?"],
        back: "No interval~ *Then the purr goes out of her voice, and what’s left is quieter and rather better.* I used to think that the trick was to be looked at. It isn’t. It’s wanting the person to look. Hold the lamp nearer.",
      },
      {
        line: "You’ve lost, darling, so you must guess. One of these cards is the woman I play, and the other’s only me, with my hair in a state. *She turns up one, and watches you, not the card.* Well? Which have you got?",
        pay: ["This is only you", "The better one"],
        back: "Oh, that’s not fair, you’re not supposed to be right. *She puts her cold little feet on top of yours beneath the table.* Everyone picks the other. Everyone. Keep that where I can see you looking at it, {name}.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "waner_g_hero",
        about: ["luchen"],
        line: "My leading man caught cold, my saint, so I borrowed Lu Chen for the matinee. In act two the villain creeps up on the heroine with a knife. He stopped the play. He turned round, and he said, ‘Miss! Behind you!’",
        replies: [
          { say: "What did the audience do?", back: "They stood, darling. They stamped. The villain apologised! I’ve been at this since I was fourteen and I’ve never had a silence like the one after that shout. I’ve hired him for the season~ He thinks he’s on guard duty.", later: "Lu Chen has saved my heroine nine afternoons running. She’s started to walk downstage a little early, so that he won’t be worried." },
          { say: "And your poor heroine?", back: "She said ‘Thank you, sir,’ and meant it, and forgot the rest of her lines. We had to go straight to the wedding. It’s twenty minutes shorter and everybody cries. I think he’s fixed it." },
        ],
      },
      {
        id: "waner_g_portrait",
        about: ["qingxue"],
        when: { arc: "pa_marquis_red_letter" },
        line: "The marquis has sent back my portrait. There’s no letter with it, naturally. Just a crate, and me in it at sixteen, looking as if I’d bitten the painter. I wanted to burn it. And Su Qingxue put her boot on the lid.",
        replies: [
          { say: "Why ever did she?", back: "‘One: the nose is insolent. Two: that is accurate. Three: she looks as if she needs a friend.’ *She fusses with her fan for longer than it wants.* So it’s hanging in the sword hall, among the rules. I visit it. I’m not sentimental, there’s a draught to see about.", later: "Somebody’s been leaving candied hawthorn under my portrait in the sword hall, my saint. As if I were a shrine. I’ve eaten it. One must encourage worship~" },
          { say: "I’d have hung it in my hall", back: "You’ve the original, you greedy man, and she keeps better hours. *She leans over and straightens a collar that’s perfectly straight.* ...Say that again some time, though. When I’m tired." },
        ],
      },
      {
        id: "waner_g_front",
        about: ["qingxue"],
        when: { lovers: true },
        line: "She comes to every single performance, my saint. My Qingxue. Front row, back like a ramrod, with a notebook. I died last night for four whole minutes, I was exquisite, and afterwards she came round and said, ‘Point one: you breathed.’",
        replies: [
          { say: "Was there a point two?", back: "‘Point two: I knew that you were pretending, and I did not care for it.’ And she had hold of my sleeve, darling, and she’d creased it. I’ve changed the ending. Nobody dies on the nights she’s in~", later: "The critics want to know why my tragedy has two endings. I said that it’s art. It’s a woman in the front row with a very sharp brush." },
          { say: "Did you breathe?", back: "Of course I breathed! Four minutes! I offered to let her come up and check, and she went that heavenly colour, right up to the ears. And then she did, in front of the scene-shifters. They clapped." },
        ],
      },
      {
        id: "waner_g_pew",
        about: ["chilian", "yunxi"],
        line: "Chi Lian and I aren’t to sit together any more. Not at funerals, blessings or treaties. It’s in writing~ So at the abbot’s jubilee they put Yun Xi between us, for ballast. And who do you suppose went first?",
        replies: [
          { say: "Never. Not Yun Xi", back: "The abbot said ‘the long road of the spirit’, and he sat down on his own bell. Not a sound out of Chi Lian. I was biting my fan. And from the middle came this tiny, dignified squeak. They had to help her out by the elbows, my saint. Yun Xi!", later: "Yun Xi has written to the abbot to say that she was overcome. It’s perfectly true, she never lies. He’s sending her a book of comfort for the bereaved." },
          { say: "What had you two done before?", back: "Nothing! We’d wagered on a duke’s wig, once, at a memorial. It slid, darling. It slid during the names. And she’d breathed on it first, just a little warm air, but nobody can prove it." },
        ],
      },
      {
        id: "waner_g_review",
        about: ["shenlian"],
        line: "I let Shen Lian smell the new perfumes. Three months’ work, my saint, fourteen flowers, one night-blooming thing that bites. She put her nose in, and handed it back, and said, ‘Smells like a man about to lie.’",
        replies: [
          { say: "You poured it down the drain?", back: "I printed it on the label. We sold out by noon~ There’s a queue of duchesses. I’ve sent her a case of wine and nine more bottles, and I’m begging her to be cruel.", later: "Shen Lian’s been at the perfumes again. ‘Widow, but cheerful about it.’ ‘Someone else’s pillow.’ She’ll make me rich, that dreadful old darling." },
          { say: "Which man, though?", back: "I asked her! She said, ‘Pick a century.’ *She laughs, properly, and it’s got a snort in it.* I want to be a hundred and forty, my saint. I want to have that aim." },
        ],
      },
      {
        id: "waner_g_ledger",
        about: ["qingcheng"],
        night: true,
        line: "Qingcheng keeps a page on you, and there’s a gap in it. She asked me, over the almonds, very offhand, what you’re like once the door’s shut, {name}. So I sold her an account~ Six sheets. Not a word of it’s true.",
        replies: [
          { say: "What did you tell her I do?", back: "That you recite the grain laws! *She’s laughing into your neck by now.* She read it with a face like a tax office, and paid me in full, and said, ‘Lovely work. He’d never.’ So she’s no wiser, and I’ve a new hat. The truth’s mine~", later: "Qingcheng’s offered me double for the true version. I told her that she couldn’t afford it. Then I looked at my new hat, and I thought of you, and I didn’t feel at all witty, {name}." },
          { say: "Why not tell her the truth?", back: "*She turns the bangle on her wrist, twice round.* Because I’ve sold everything else I ever had, darling, and laughed about it. I found out that I’d like to keep something. Isn’t that dreadfully respectable? Come here." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "You’ve taken {realm}, and I had to hear it from a man selling eels~ I’ve sold the story to three playhouses already. In one you’re a monster, in one you’re a martyr, and in the third you sing. I’d avoid the third.",
          replies: [
            { say: "Which one is true?", back: "None, darling, that’s why they’ll run. *She drops her voice.* I kept the true one. A tired man took his boots off, and asked if anybody on the other side had been hurt. No one would buy a ticket. I’d go every night." },
            { say: "What do I sing?", back: "A duet with your own shadow. The shadow’s got the better voice. I did write to them about it, my saint, but I laughed all over the letter." },
          ],
        },
      ],
      arrival: [
        {
          line: "I’ve inspected {who} for you~ I spilled tea, I wept, I told one enormous lie, and I offered a bribe. It’s a very short audition. You learn everything about a person from the way they hand you a napkin.",
          replies: [
            { say: "And how was the napkin?", back: "Folded. And there was no pity in it at all. *She taps your chest with her closed fan.* You’ve an eye, my saint. I’ve moved {who} to a better seat, where I can be a bad influence." },
            { say: "You did that to me, too", back: "To you I did it for a month. And you never once handed me a napkin. You sat down in the tea. I’ve never got over it~" },
          ],
        },
      ],
      wedding: [
        {
          line: "Such a wedding, my saint~ {who} looked like the last page of something. I’d prepared a scene, you know, with a veil and a fainting. And then I saw her hands shaking, so I went and stood where she could see me, and pulled faces.",
          replies: [
            { say: "That’s why she laughed", back: "Don’t you dare tell her it was kindness. Tell her that I’d got something in my eye. *She looks away.* I had, as it happens. The lighting was very well done." },
            { say: "I was hoping for the fainting", back: "I’ve saved it~ There’ll be a jubilee, or a flood. A good swoon keeps, darling, if you wrap it." },
          ],
        },
      ],
      office: [
        {
          line: "{who}, with a seal, a desk and a door that locks. How it suits the villain’s house~ I’ve sent the traditional gift: a paperweight, hollow, with somebody else’s secret in it. Something to nibble on through the dull afternoons.",
          replies: [
            { say: "Whose secret?", back: "Mine. A tiny one. I thought {who} should begin the job with something to hold over me. It’s so lonely, being trusted with nothing~" },
            { say: "Please don’t corrupt my officers", back: "Too late for the whole left wing, my saint. But I’ve never touched the granary. One does like to eat." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}! Every candle in my theatre leaned towards your mountain, in the middle of the love scene. The audience thought it was an effect. I took a bow for it, naturally, and I’m only confessing now because you’re bound to find out.",
          replies: [
            { say: "Take all the bows you like", back: "I shall. And do you know, I was offstage before I noticed that I was grinning like a kitchen maid. *She touches her own cheek, as if to check.* For you, idiot. Not for the candles." },
            { say: "I’ll do it on cue next time", back: "Second act, on the word ‘forever’. If you’re early I’ll have you fined~" },
          ],
        },
      ],
      shadow: [
        {
          line: "They tell me that you saw to that business in person. No herald, no speech. You simply arrived. Darling, it’s the best entrance there is, and you wasted it on people who couldn’t clap.",
          replies: [
            { say: "One of them did clap", back: "Did he? Oh, spare that one. *She’s already hunting for a pen.* What was he wearing? I’ve a part for a man who knows when he’s beaten and enjoys the craftsmanship." },
            { say: "You’d have liked it", back: "I’d have hated it. I’d have been in the third row, counting your fingers. *She takes your hand up and does count them, lightly, all five.* There. Now I like it~" },
          ],
        },
      ],
      ruling: [
        {
          line: "I crept into the gallery for your last judgement, veiled to the eyes. I wanted thunder, my saint. And you asked him if he’d like a chair! The man had come to be hated, and he hadn’t a line prepared for a chair.",
          replies: [
            { say: "He looked as if his feet hurt", back: "That’s the trouble with you, you go and look. *She sighs, enormously, and her eyes are shining.* I’ve cut the thunder out of my trial scene. We’ve put in a chair. It’s devastating." },
            { say: "You were wearing a veil?", back: "Two. And a cough. Four people still said good morning, and one asked me to sign his cuff~ I’m a martyr to my own cheekbones." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "{who} beat you at {game}? My poor darling. I’ve had black bunting hung across the balcony. It clashes with nothing, so I may keep it~",
          replies: [
            { say: "It was one game, Wan’er", back: "So was the fall of Troupe Master Bao, my saint, and he never worked again." },
            { say: "Avenge me", back: "With pleasure. I’ll marry into the family and ruin the curtains. Give me until spring~" },
          ],
        },
        {
          line: "I hear {who} sent you home in ribbons, at {game} of all things. Come, how did it feel? I’m asking for a friend who writes tragedies.",
          replies: [
            { say: "Humbling", back: "One word! I’ll have to pad it. Could you weep a little, or gaze at a pond?" },
            { say: "Your friend has your handwriting", back: "She has my hats, too. We’re very close~" },
          ],
        },
      ],
      won: [
        {
          line: "So you trounced {who} at {game}. Did you gloat? Tell me you gloated. It’s no use beating people if you only go and shake their hands~",
          replies: [
            { say: "I shook hands", back: "Hopeless. I’ll have to gloat on your behalf. I’ve cleared Thursday." },
            { say: "One small gloat", back: "Oh, show me. *You show her.* No, darling, that’s how people look when the soup’s good." },
          ],
        },
        {
          line: "Victory at {game}, over {who}! I’d a wager on it with my wardrobe mistress. You’ve won me two yards of silver ribbon, my saint~",
          replies: [
            { say: "What if I’d lost?", back: "Then she’d have had my second-best wig. I was cool as marble. I only bit through the one fan." },
            { say: "Half that ribbon’s mine", back: "And you shall see it. Eventually. I’m not going to tell you what it’s holding up~" },
          ],
        },
      ],
    },
    views: {
      qingxue: "I set out to be her nemesis, darling, I’d ordered the gloves. But you try hating a woman who gives you back your dropped earring with a note of the time and place. I called her dull for a year. She’s about as dull as a drawn sword, and she lends me her good umbrella.",
      qingcheng: "I came to her a clever little viper, and Qingcheng taught me when not to bite. It’s most of the art, my saint. She pretends that I’m a nuisance. But I was ill in the autumn, and I woke up and she was doing her accounts at the foot of my bed. She’d moved her whole desk in.",
      xiewuyou: "He’s the only man alive who’ll sit through my rehearsals and tell me the murder’s not tidy. We’d burn down an empire together before supper, Wuyou and I, and quarrel over the matches. He writes the loveliest traitors. I’ve told him that he ought to try a man who gets forgiven. He went quite pale.",
      fengzhi: "Feng Zhi told me that my pauses were a finger too long. My pauses! I didn’t sleep. And I tried them shorter, my saint, and a hardened tax collector wept in row nine. I’ve sent her my lowest curtsey and my highest invoice. She paid it, and corrected the curtsey as well.",
      linyue: "I gave her a serpent for her hair, because every nice girl ought to own one thing that bites. Lin Yue wears it on the wards. The little ones have named it. That’s what becomes of my wickedness, darling, when I leave it lying about near that woman. It gets a name and a saucer of milk.",
      hanfeng: "Captain Han does my thunder~ He’s got a sheet of tin and a chair, back in the wings. He’s the finest thunder in the province, only he gets caught up in the fourth act and forgets, and it comes in late. So the villain’s struck down on his way home. I’ve kept it. It’s so much crueller.",
      ruoxi: "I asked Bai Ruoxi to teach me to fall. For the stage. She said, ‘Do not.’ I said that falling was the entire point, darling. So she knocked me over nineteen times, onto a mattress that she’d carried up herself. I’ve got the best collapse in the business now. And I’ve kept the mattress.",
      mingyue: "Ming Yue sings in my house at the new year, and it’s the one night when I don’t go on. I’m not fool enough. I sit in the dark on the prompter’s box, with my shoes off, and let somebody else break everyone’s heart. She always finds me with that last note. I pretend I’ve a cinder in my eye.",
    },
  },
  pastime: {
    kind: "study",
    title: "Other People’s Letters",
    place: "Your study, shutters closed",
    start: [
      "Smugglers’ post, my saint, still warm~ It’s all in stars. The brush will draw you the key across the old chart, once, and once only. Then it’s you and your memory.",
      "Shutters, lamp, and don’t breathe on the seal. These gentlemen hide their words in the sky. Watch which star comes first. I’ll hold the wax.",
      "I’ve bribed a courier, seduced a satchel, and stolen a star chart~ All you have to do is look, remember, and touch them back in the same order.",
    ],
    mid: [
      "It fades so quickly. Don’t look at me, look at the sky, darling.",
      "Say them under your breath. Everyone at court moves their lips.",
      "That bright one, and then... no, I’ll not prompt. I’ll suffer visibly.",
      "Ooh, that’s a verb. I’m nearly sure that’s a verb~",
      "Same road, same order. A cipher’s only a dance with ink on it.",
    ],
    splendid: [
      "Every star, and in order~ *She has the sheet up to the lamp already, reading aloud under her breath.* ‘Barrels, Tuesday, bring the short ladder.’ Oh, my saint. We’re going to be so inconvenient to somebody.",
      "You read that sky like a menu! It took the last spymaster of the Metropolis a week and a nervous rash. Kiss the letter for luck and hand it here, I want to forge the reply before the wax cools.",
      "Not one step wrong. Do you know what we could’ve been, you and I, if we’d met years ago over a candle and a stolen satchel? Hanged, darling. Gloriously hanged~",
    ],
    fair: [
      "We’ve most of it. ‘Meet me at the’ something, ‘with the’ something, ‘or the goose dies.’ I’ve worked from thinner scripts, my saint. I rather like not knowing about the goose.",
      "One star wandered off, and it’s taken the name of the harbour with it. Never mind~ There are only four harbours. I’ll send a nosy widow to each. I’ve got the hats.",
      "Good enough to blackmail with, not quite good enough to print. *She blots the page with your sleeve, without asking.* We’ll have the rest out of the next one.",
    ],
    poor: [
      "Well, it says here that the Lord Magistrate is a turnip. I don’t think that’s right, darling. I think it’s true, but I don’t think it’s what they wrote. Shall I steal us another?",
      "Oh, we’re hopelessly lost~ That’s not a cipher any longer, it’s a laundry list with ambitions. Pour the wine. Even the great villains have evenings like this, they just burn the evidence.",
    ],
    talks: [
      {
        id: "waner_p_clerk",
        line: "This little one isn’t smuggling at all, my saint. It’s from a salt clerk to a ferryman’s daughter. He’s used the whole cipher, seven constellations of it, to ask her whether she likes plums. *She’s refolding it along his creases, very exactly.* He’ll have been up all night.",
        replies: [
          { say: "Seal it and send it on", back: "I already have the wax hot. *One drop of scent goes on the corner, from a bottle in her sleeve.* That’s the cure, before you ask, not the twin. Somebody’s got to have the easy sort of love story. I only want to stand near it.", later: "She likes plums~ It was in Tuesday’s bag. She doesn’t know the cipher, poor love, so she just drew one. I’ve had it copied for my dressing table." },
          { say: "Does she like plums?", back: "How should I know? That’s the agony of the profession. One reads everybody’s first act, and they never send you the ending. I’ll have that ferry watched. For plums, darling. I’m not made of stone." },
        ],
      },
      {
        id: "waner_p_roof",
        line: "Do you know what my opera house has got? A hole over row six. I sell those seats as ‘the storm experience’~ But I’m putting by for a real roof, my saint, copper, with a dragon. I gave up gowns for a month. There, now you know I’m serious.",
        replies: [
          { say: "A whole month without gowns?", back: "I’ve been wearing last year’s. In daylight. A woman in the arcade asked after my health. *She counts something on her fingers and folds two of them down.* Ninety more taels, and the first night it rains, you and I are going to sit in row six and get nothing on us whatever.", later: "The copper’s come. It’s stacked in the foyer, and I’ve told everybody that it’s scenery. I go down at night and knock on it~" },
          { say: "I could patch it for you", back: "You? On a ladder, with nails in your mouth? *She’s shut her eyes to see it better.* Oh, don’t, I’d charge admission, and we’d be able to afford the dragon by Friday." },
        ],
      },
      {
        id: "waner_p_girl",
        line: "I’ve a girl at the theatre who does my old part. Same exit, same laugh. And last night I stood in the wings and thought, she’s better than I am. *She winds up the ribbon from the letters, round and round.* I went on thinking it for quite a while. It wasn’t even unpleasant. Isn’t that odd?",
        replies: [
          { say: "Did you tell her?", back: "I told her that her hem was crooked. And then I got as far as the stairs, and I went back and I told her, my saint. She burst into tears, I burst into tears, and the hem was perfectly straight. I’m a monster.", later: "My girl asked for a rise in pay today, on the strength of what I told her. With a pause before the figure! I’ve never been so robbed, or so proud~" },
          { say: "She’s only got the one laugh", back: "And how many have I got? *You tell her.* You’ve counted? *She’s quite pink, and she bats at you with the ribbon.* You’re not supposed to know about the fifth one. That one just gets out." },
          { say: "What will you do instead?", back: "Direct. Meddle. Sit in a box, wear enormous hats, and be frightening to leading men. I think I was always meant to be sixty, darling, and I’ve only been waiting about until my face caught up." },
        ],
      },
    ],
  },
};
