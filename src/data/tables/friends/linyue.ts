import type { FriendWords } from "./types";

// Lin Yue: a busy healer with a clinic of her own now, still sorry for the draught when she opens a door.
export const FRIEND_LINYUE: FriendWords = {
  id: "linyue",
  game: "tiles",
  pick: "The jade tiles? Oh, good. I like a game where the whole point is that nobody’s left on their own.",
  plays: {
    pitch: {
      in: [
        "Oh, well thrown! *She’s clapped before she remembers whose side she’s on.*",
        "Two points. And your shoulder moved so nicely. It was stiff on that side in the spring.",
        "It went in like a swallow going under the eaves... Do another?",
      ],
      inHers: [
        "It... it’s in the vase. Senior Brother, it’s in the vase! I had both eyes open and everything!",
        "Two for me. I pretended it was a splinter and I was only putting it back.",
        "I did that! I’m going to sit on my hands for a moment, they’ve gone all fluttery.",
      ],
      ear: [
        "Through the ear! I can’t thread a needle that neatly, and I do it forty times a day.",
        "Three? With that much wind from the door? Please don’t tell my students there’s a way to do it without practising.",
        "Oh, that was unkind of you... and very beautiful. Mostly beautiful.",
      ],
      earHers: [
        "Did I... that’s the little ring! I was aiming for the middle. Don’t write that part down.",
        "Three points! *She looks behind her, in case somebody else threw it.*",
        "I breathed out first, the way Yun Xi showed me for stitching. It works on vases as well!",
      ],
      miss: [
        "It’s only gone under the cabinet. I lose corks there all the time, it’ll be in good company.",
        "Never mind. It was a very determined arrow. It just had somewhere else to be.",
        "Is it your wrist? No, don’t shrug at me, give it here. ...It isn’t your wrist. You missed.",
      ],
      missHers: [
        "Sorry! Sorry. Did that hit your cup? I’ll throw the next one more... away.",
        "I thought about it too long. It’s the same with pulling out a thorn, you mustn’t stop halfway.",
        "Oh, floor again. The floor and I know each other quite well.",
      ],
      plan: [
        "The vase has shuffled along, Senior Brother. If you throw where it was, you’ll only hurt the carpet.",
        "I’m behind by enough that I ought to try the ears. I’d like it noted that I’m frightened.",
        "Take the mouth, I think. Two points you can have are kinder than three you’ll fret about.",
      ],
    },
    tiles: {
      rare: [
        "You found that pair? I’ve been looking straight at the one half and feeling sorry for it.",
        "That’s a whole three... Your heap looks ever so well fed, Senior Brother.",
        "Oh, they match! I’m on the other side and I’m still pleased. I’m no good at having a side.",
      ],
      rareHers: [
        "Look, look, the scarce ones! They were at opposite ends, poor things, and now they’re in my lap.",
        "Three for me. I nearly left them for you, and then I thought, Su Tang would shout at me.",
        "I had my eye on these two from the start. I didn’t say anything. Was that sly? It felt so sly.",
      ],
      stir: [
        "Nobody left who fits? Then everyone into the middle, please, and we’ll introduce them all again.",
        "Stir gently... There. It’s like the waiting room when I open the second door.",
        "Oh, they’re all muddled up. I’d only just learnt who was sitting on whom.",
      ],
      plan: [
        "Before you lift one, look at what it’s sitting on. You might be uncovering something lovely for me.",
        "A tile can only come if one long side’s free. Try the ends of the rows first, they’re just waiting to be asked.",
        "If two pairs are worth the same, take the pair that’s holding the others down. That’s how I’d do a ward.",
      ],
    },
  },
  claims: {
    day: [
      {
        line: "I won, so... I’d like you to be a patient. A pretend one! I’ve new students tomorrow, and nobody well will ever lie still for the sling lesson.",
        pay: ["Which arm have I broken?", "I’ll groan if you like"],
        back: "The left, please, and only a little. *She’s already got the cloth round your neck, and her tongue between her teeth.* You needn’t groan. Well... one groan. For realism. Oh, that was a dreadful one, that’s perfect.",
      },
      {
        line: "Does the winner get to ask for something? Then may I have your sleeve? There’s a button that’s been hanging by one thread since you came in, and I haven’t heard a word you’ve said.",
        pay: ["Take the whole coat", "You watched my button?"],
        back: "It was swinging. *She sews it on where you sit, eight stitches, and bites off the thread close to your wrist.* There. I’ve used the strong gut. That button will outlive us all, Senior Brother.",
      },
    ],
    night: [
      {
        line: "I won... and it’s late, so I’m going to say this quickly. There’s something I put on under my robe, every time you come, and I always lose my nerve. *She moves the lamp nearer, not further.* I haven’t lost it tonight.",
        pay: ["Why did you hide it?", "Leave the lamp there"],
        back: "Because I like how I look in it, {name}. That seemed such a bold thing to tell somebody. *She’s pink all the way down, and she doesn’t reach for her shawl.* I’ve told you now. Your turn to be shy.",
      },
      {
        line: "My prize is that you hold still, please. No, this isn’t an examination. I want to show you what I bought, and I want to see your face when I do. *Her fingers aren’t quite steady on the ties of her robe.* Ready, {name}?",
        pay: ["Ready", "What does my face say?"],
        back: "It says... *She reads you the way she reads a pulse, with all her attention, and starts to smile.* Oh. Nobody could put that in a bottle. May I sit on your side of the table now?",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "linyue_g_pot",
        about: ["sutang"],
        line: "I’m having a quarrel, I think. My first! Su Tang borrowed my big fever pot for a stock, and she says that it’s her pot, because it makes better soup than medicine. And now my cough syrup tastes of pork. And the patients want seconds.",
        replies: [
          { say: "So who gets the pot?", back: "She has it on even days. I chalked a line on the shelf, and I was so firm that I had to go and lie down after. She brought me a bowl to say sorry. It was out of the pot.", later: "It’s Su Tang’s day for the fever pot. I looked in just to be sure that it was happy. She’s given it a name, Senior Brother. I’ll never get it back now." },
          { say: "Pork syrup sounds like progress", back: "Nobody’s hidden from a dose all week! One old man coughed at me quite falsely... I ought to be cross. I’ve written it up instead. Page one says, ‘Bones, two pounds.’" },
        ],
      },
      {
        id: "linyue_g_washer",
        about: ["waner"],
        line: "May I tell you a secret that everybody knows? A washerwoman comes to the House of Healing on rest days and leaves silver in the mending. It’s Wan’er. She’s got a wart, and a limp that changes legs. The whole ward has agreed not to notice.",
        replies: [
          { say: "Does she know you all know?", back: "Old Fu told her she reminded him of his sister, and she was so proud that she had to go behind the sheets. I think that’s the only audience that she’s ever been frightened of. Please don’t say anything, will you?", later: "The washerwoman’s wart was on the other cheek this week. Old Fu asked it how it had travelled. She said, ‘By boat, dearie.’" },
          { say: "How much silver?", back: "Eleven beds’ worth. I counted it out loud, near her, by accident. She said, ‘Fancy that, love,’ and wrung out a clean towel." },
        ],
      },
      {
        id: "linyue_g_door",
        about: ["huaqian"],
        when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
        line: "Hua Qian knocked, last night. On the infirmary door! After all those windows, and she knocked. I was so startled that I said ‘come in’ to the shutters. She waited until I’d turned round. She’d cut her thumb on a tin of peaches.",
        replies: [
          { say: "A very ordinary wound", back: "It was the most ordinary thing I’ve ever bandaged. She kept looking at it. I don’t believe she’s ever been hurt by something that didn’t mean it. Then she gave me the peaches.", later: "Hua Qian’s thumb has healed. She came to show me, though it was only a scratch, and she used the door again. I’ve oiled the hinge so that it’ll be nice for her." },
          { say: "Were they good peaches?", back: "They were terribly good. We ate them with one spoon, standing up, and she told me she’d always wondered what people did with an evening. I said, ‘Well... this.’" },
        ],
      },
      {
        id: "linyue_g_duck",
        about: ["qingxue"],
        when: { arc: "pa_guardian_holiday" },
        line: "Qingxue and I take turns with the Azure Mist seals now, and she writes a report every time. Nine points. So I do one too, and mine was a bit short, so I drew a duck in the margin. She’s sent it back with an assessment of the duck.",
        replies: [
          { say: "What did she say about it?", back: "‘One: the duck is not standing correctly. Two: it appears content regardless. Three: include it in future, for comparison.’ I’ve got it folded in my sleeve, Senior Brother. I read it on the bad days.", later: "There was a duck in Qingxue’s report this month. A tiny one, by point six. It was perfectly balanced, and it looked furious. I haven’t said a word in case she stops." },
          { say: "Were the seals all right?", back: "Oh! Yes. They’re all holding. I did put that in. It was underneath the duck." },
        ],
      },
      {
        id: "linyue_g_exam",
        about: ["shenlian"],
        line: "Teacher Shen sent me a man to examine, and I couldn’t find anything. I was at it all afternoon. I thought, I’m going to have to say I’ve failed... And then I saw that he’d been looking at my teapot, and I asked him if he lived alone.",
        replies: [
          { say: "And that was the illness?", back: "She’d known the whole time! I wrote him down for tea on Thursdays, one cup, taken with somebody. She read it, and she sniffed, and she said, ‘Hm. You’ll do.’ I went home with my coat on inside out.", later: "My Thursday man has started to bring biscuits. There are four of them now, the lonely ones. I only had to put out the chairs." },
          { say: "She might have warned you", back: "I said that too! I was quite brave about it. She said that illness never warns anybody, child, and would I pass the salt." },
        ],
      },
      {
        id: "linyue_g_letter",
        about: ["yunxi"],
        night: true,
        line: "Yun Xi always puts the same question at the bottom of her letters. ‘And are you warm at night?’ She means blankets. I’ve started my answer three times, {name}, and I keep having to hold the page against my face, because it’s cooler than I am.",
        replies: [
          { say: "Tell her yes", back: "Just ‘yes’? *She tries it under her breath, and then leans over until her forehead’s on your shoulder.* She’ll know. She taught me my letters, she knows what it means when I press that hard with the brush.", later: "Yun Xi has answered my ‘yes’. There’s only one line, {name}. It says, ‘Then I shall send the thinner quilt.’" },
          { say: "Are you warm at night?", back: "It depends who’s asking... *She’s put out the lamp nearest her, all by herself, and she looks astonished at it.* Come round here and find out, and then I’ll have something accurate to write." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "The bells rang for {realm}, and I was so proud that I dropped a whole tray. And then I packed two boxes for their healers, the plain things, needles and lint... Everybody runs out of lint after a banner goes up.",
          replies: [
            { say: "Send four boxes. I’ll sign it", back: "I packed six. I was going to tell you in a minute, when you’d sat down. *She lets out a small breath and moves the good cushion to your side.*" },
            { say: "We hurt as few as we could", back: "I know. I read the lists before I read anything else, Senior Brother. They were short. I came and sat on your steps for a while, after, just being glad of how short they were." },
          ],
        },
      ],
      arrival: [
        {
          line: "I’ve taken {who} round the mountain. The baths, the kitchen, the step that everybody trips on... I tripped on it, to show how it’s done. I’ve said my door’s the one with the lamp, and that nobody has to be bleeding to use it.",
          replies: [
            { say: "You make people feel at home", back: "I only remember how my own first week was. I carried my bowl about for two days, looking for the right place to wash it. Now I start with where the bowls go." },
            { say: "Any allergies I should know of?", back: "None, a sound chest, and very little sleep on the road. I had all that by the time we’d got to the laundry. I was ever so discreet. I only took one pulse." },
          ],
        },
      ],
      wedding: [
        {
          line: "I cried at your wedding, didn’t I? I’d told myself only at the vows, and I started at the shoes. {who} looked so happy. I’ve pressed one lotus from the table for her, and one for me, because I was happy as well, and I wanted proof.",
          replies: [
            { say: "There’s a place for you, always", back: "I know there is. I looked, and it had my cup in it. *She squeezes your fingers once, hard for her.* I’m all right. I’m truly all right. I’ve just got a lot of face when I’m moved." },
            { say: "You started at the shoes?", back: "They were a bit too big, and she’d stuffed the toes with silk! Nobody else saw. I thought, oh, she’s frightened too, and off I went." },
          ],
        },
      ],
      office: [
        {
          line: "So {who} has a seal and a desk now. I’ve sent a cushion, and some drops for tired eyes, and a note that says when dinner is. People with a new office always think that dinner’s for other people.",
          replies: [
            { say: "Was that a hint, Lin Yue?", back: "It was for {who}, truly! *A pause.* But I did write two of the notes. The other one’s in your left pocket. I put it there on Tuesday." },
            { say: "A good choice, you think?", back: "I think so. I asked the porters, they always know. They said the thank-yous come before the orders. I’d trust a seal to that." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}, Senior Brother! The whole sickroom felt it. All my little bottles started to hum, and a boy with the mumps sat up and asked if it was a feast day. I said yes. I hope that’s all right. I let them have the honey.",
          replies: [
            { say: "It was a feast day, then", back: "I’ve put it in the book, with a pressed leaf. ‘Honey for everyone, on account of {name}.’ Oh. I wrote your name instead of your title. I’m going to leave it." },
            { say: "Check me over, would you?", back: "I was hoping you’d ask, I’ve had my hands warm since noon. *She listens for a good while.* It’s all bigger in there... but it’s the same tune. I was a little afraid that it wouldn’t be." },
          ],
        },
      ],
      shadow: [
        {
          line: "They told me that you’d gone out yourself, after that shadow. I didn’t fuss! I boiled water. I boiled it four times over, and then I washed the ceiling, because there wasn’t anything else left that could be washed.",
          replies: [
            { say: "Not a scratch on me", back: "There’s one by your ear. It’s very small. *She dabs it with something that doesn’t sting, and her hand stays there a moment too long.* Now there isn’t. Thank you for coming in by the front, where I could see you." },
            { say: "The ceiling looks lovely", back: "Doesn’t it? I found a spider up there and moved her to the stillroom. So one good thing had come of it already, even before you walked in." },
          ],
        },
      ],
      ruling: [
        {
          line: "I was at the back for your last ruling, holding a splint for somebody. I watched the one it went against. You waited until he’d found his hat, and nobody had to pick it up for him in front of everyone. I thought that was good medicine.",
          replies: [
            { say: "Losing hurts enough already", back: "It does. I’ve got a drawer for that, did you know? Peppermints and a clean handkerchief. He took three. He said the law was sound, but the peppermints were sounder." },
            { say: "Was I right, do you think?", back: "I think so... I’m not clever about boundary stones. But they both went down the hill by the same path, and one of them held the gate. I’d call that healing cleanly." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "Is it true that {who} beat you at {game}? I’m sorry... I’ve made you the tea for disappointments. It’s the same as the other tea, but the cup’s bigger.",
          replies: [
            { say: "It was very close", back: "I’m sure it was. I said so to everyone on the stairs, and I wasn’t even there." },
            { say: "I was thoroughly beaten", back: "Oh dear. Then you’d better have the biscuit as well. *There were two. She gives you hers, too.*" },
          ],
        },
        {
          line: "My orderlies have it that you lost at {game}. To {who}! One of them wants to know if it’s catching. I said only if you sulk.",
          replies: [
            { say: "I never sulk", back: "No, Senior Brother. *She smooths the crease between your brows with one thumb.* That was just the lamp, then." },
            { say: "Prescribe me something", back: "One easy win, taken sitting down. I can’t promise I’ll manage it, though. I’ve got rather good." },
          ],
        },
      ],
      won: [
        {
          line: "You beat {who} at {game}! I heard it from three people, and each of them had you winning by more. By the last one you’d done it blindfolded.",
          replies: [
            { say: "I had one eye open", back: "I’ll tell them. It won’t help. They’d already got you standing on one leg." },
            { say: "Were you proud?", back: "I said, ‘Oh, well done,’ out loud, to a man with a boil. He thought that I meant him. He was so pleased." },
          ],
        },
        {
          line: "{who} lost to you at {game}, I hear? You were nice about it, weren’t you? You didn’t do the thing with your eyebrow?",
          replies: [
            { say: "Perhaps a little eyebrow", back: "Senior Brother! *She’s hiding a laugh in her sleeve and it isn’t hidden at all.* I’ll send something round. A pear. Pears are good for eyebrows." },
            { say: "I was a perfect gentleman", back: "Then I’m twice as pleased. Winning’s easy to be happy about. It’s the other bit that I like to hear." },
          ],
        },
      ],
    },
    views: {
      sutang: "I used to follow Su Tang about, because she always knew which door to go through. Then I found out she doesn’t! She just picks one, and says hello to whatever’s behind it. I’ve started to do that. I got a broom cupboard the first time, Senior Brother, but I did say hello.",
      qingxue: "Everybody thinks Qingxue’s cold, and her hands are, but look what she does with them. She holds the lamp for me when I’m stitching. She’s never once let it shake, and she looks away at just the right time, because she knows that I don’t like to be watched when I’m sad about somebody.",
      shenlian: "Teacher Shen says terrible things, and I’ve learnt that you mustn’t listen to those, you must look at what she’s doing while she says them. Usually she’s warming the spoon. I asked her once how she knew she’d be a healer. She said she’d run out of other people to be angry for.",
      ruoxi: "Bai Ruoxi brought me a disciple that she’d broken a bit. She was carrying him under one arm like a door. There was a queue, so she got in it. An hour and a half! Nobody dared say that she could go first, and she was so surprised that I’d thanked her for waiting.",
      hanfeng: "Han Feng’s started to come on Fridays and sit with the ones who aren’t going to get better. I never asked him to. He doesn’t say it’ll be all right. He tells them about a mule he used to know. I listened at the curtain once, and I had to stay there until my face was fit to be seen.",
      mingyue: "I had a man who’d been quite well since Tuesday, and he kept limping back to me. It was because Ming Yue sings on the ward, on Wednesdays, for nothing. So I’ve told him that he may come and be healthy at the back. She winks at him. He’s very nearly ill again.",
      luchen: "He holds people’s hands for me when it’s going to hurt. Lu Chen’s got the best hands for it, you could squeeze them all day. He tells them, ‘You’re doing BRILLIANTLY!’ and they always look so surprised, and then they are. I think I’d have learnt faster, if someone had shouted that at me.",
      qingcheng: "Lady Gu frightened me for a whole year. Then one night I found her in my corridor at the bad hour, and she said that she’d come to count the exits. I gave her a blanket to roll. She rolled nine. She does them so beautifully, with the corners in... She comes when she can’t sleep. I’ve never asked why.",
    },
  },
  pastime: {
    kind: "brew",
    title: "The Winter Fever Draught",
    place: "Her stillroom, by the window",
    start: [
      "It’s for the river market. Half of them are coughing already. I’ll read you the order, and you put them in, and I promise not to hover.",
      "I’ve laid the roots out in a row for you, Senior Brother. They go in just as they’re written. The fire won’t wait, I’m afraid, I did ask it.",
      "Roll your sleeves up... a little more. There’s an apron. It’s the one without the flowers. No? Oh. You wanted the flowers.",
    ],
    mid: [
      "That one, and then the next. You needn’t apologise to it.",
      "Don’t rush your hand. Rush your eyes instead.",
      "It’s gone the colour of weak tea. That’s right, that’s what we want!",
      "I’m not hovering. I’m standing near you with a towel.",
      "The heat’s dropping a little... you’ve time, if you know what’s next.",
    ],
    splendid: [
      "Oh, look at it... you can see the spoon right through it. *She holds the jar up to the window with both hands.* That’s thirty chests that won’t rattle this winter. We did that. Between lunch and tea!",
      "Every single one in its turn! I’ve had students for a year who’d have put the liquorice in early. May I use you as an example? I won’t say who. I’ll just say ‘a man I know’, and go red.",
      "It smells just the way it did in the tea hills, when somebody in the house was about to get better. I haven’t had a batch do that in ages, Senior Brother. I’d like to stand here a minute.",
    ],
    fair: [
      "That’s good and strong. It’s a tiny bit cloudy, but so’s the river, and people have been fond of that for years. I’ll put the pretty labels on.",
      "It’ll do its work, and that’s what medicine’s for. One of the roots went in a little late. I shan’t say whose elbow was in the way. It was mine.",
      "Twenty-six bottles, and a drop left over for whoever licks the ladle. *She looks at the ladle, and at you.* I’d advise against that, actually.",
    ],
    poor: [
      "Oh... it’s gone solid. No, please don’t look like that! It’s not for coughs any more, but I think it’d be marvellous on a squeaky gate. We’ll light the fire again when you’ve had a sit-down.",
      "I’ve done this one, too, in my first year. It was the same green. I cried into it, and that made it worse. You’re doing much better than I did, you’ve only sighed at it.",
    ],
    talks: [
      {
        id: "linyue_p_boat",
        line: "I’m saving up for a boat. It’s only a flat one, with a roof, so that the clinic could go down to the villages that can’t come up to us. I’ve a jar for it behind the camphor. Please don’t buy it for me, Senior Brother. I can see that you’re about to.",
        replies: [
          { say: "I wasn’t going to say a word", back: "You’d breathed in! *She dries the ladle, smiling at it.* I want to do this one slowly. Everything good I have, somebody gave me. I’d like to know how it feels to have carried something home myself.", later: "The boat jar’s got forty-one taels in it. Somebody had put in a button. I think it was a patient with nothing else to give, so I’ve counted it." },
          { say: "What will you call her?", back: "The Sorry I’m Late. *She claps a hand over her mouth.* My patients thought of it. I was shocked for a whole day, and now I can’t think of her as anything else." },
        ],
      },
      {
        id: "linyue_p_hands",
        line: "A little girl held on to my hand all through her stitches today. And when it was over, she smelled it, and she said, ‘You’re ginger.’ I didn’t know, Senior Brother. I’d been thinking of my mother’s hands for so long, and I’d never once sniffed at my own.",
        replies: [
          { say: "Let me see. Yes. Ginger", back: "Truly? *She lets you keep the hand, damp from the basin as it is.* I went and sat in the linen room. I wasn’t sad. I wanted to be by myself with it for a minute, that’s all.", later: "I’ve stopped using the scented soap, Senior Brother. I’d like that ginger to stay where it is. Somebody small might need it to remember me by." },
          { say: "She’d be proud of your hands", back: "I think that she’d say they were chapped, and get the goose fat. *She laughs, and wipes her eyes on her wrist.* And then she’d hold on to them. Yes. I think so, too." },
        ],
      },
      {
        id: "linyue_p_spare",
        line: "May I tell you something that isn’t very nice? My students ran the whole ward yesterday, and nobody came to fetch me. Not once. I was so proud. And then I went and tidied a cupboard that was already tidy, and I felt like a spare chair.",
        replies: [
          { say: "You taught them that well", back: "I did, didn’t I... It’s just that nobody warns you. You work and work so that they won’t need you, and then they don’t. *She hands you a jar to dry.* It’s better, saying it. Thank you for not telling me I’m silly.", later: "I took a whole afternoon off, Senior Brother! I sat by the river and nobody was ill. I was very bad at it. I’m going to practise." },
          { say: "Spare chairs get sat in", back: "*She considers this quite seriously, and then sits down on the bench, right up against you, with her wet apron and all.* Oh. Yes, I see. It works better when there are two." },
          { say: "What was in the cupboard?", back: "Corks. I’d put them in order of size. And then I saw that I’d done it last week as well, and they were still in order of size, Senior Brother." },
        ],
      },
    ],
  },
};
