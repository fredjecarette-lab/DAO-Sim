import type { FriendWords } from "./types";

/** Qin Shuang's table and her arena before breakfast: everything at full volume, everything counted, and the kind things said fastest. */
export const FRIEND_QINSHUANG: FriendWords = {
  id: "qinshuang",
  game: "four",
  pick: `FOUR! I love this one! It’s an ambush with stones! I’m the dark ones! No, the other dark ones!`,
  plays: {
    pitch: {
      in: [`IN?! You weren’t even looking! You were looking at ME!`, `Two points! Ugh! It was a GOOD throw! I hate it!`, `How’s your arm so QUIET? Mine makes a noise!`],
      inHers: [`IN! Get in there! Stay in there!`, `TWO! That arrow’s my favourite now! I’m naming it!`, `HA! Straight down its stupid neck!`],
      ear: [`The EAR?! That’s not a hole, that’s a RUMOUR!`, `Three! Do it again! No! Don’t! I’ve got to live here!`, `You put it through the EAR and you’re just SITTING there?`],
      earHers: [`THE EAR! THE EAR! Somebody wake somebody up!`, `THREE! I meant that! Mostly! From the elbow down!`, `Through the ear! I felt it go! My whole BACK tingled!`],
      miss: [`HA! Floor! …Bad luck. No! Not luck! Bad THROW! Good!`, `You’ve speared a cushion! It surrenders!`, `Missed! Keep your wrist stiff! Why am I HELPING you?`],
      missHers: [`The pot DODGED! Pots can’t do that! Can they?`, `ARGH! Too hard! It’s in the ceiling! Is it in the ceiling?`, `That one was a warning shot! To the pot!`],
      plan: [`The pot moves every round! So don’t throw at your LAST throw! I did that for a whole winter!`, `I always go for the ear! Three’s more than two! Ruoxi says that’s “not a plan”! It’s the ONLY plan!`, `If you’re ahead, take the mouth. See? I know things! I just don’t DO them!`],
    },
    four: {
      three: [`THREE? When? You were talking about SOUP!`, `That’s three! I see it! I’m stopping it! Which end? WHICH END?`],
      threeHers: [`Three! THREE! Don’t look at the right! There’s nothing on the RIGHT!`, `One more! One more and I’m running round the table! You’ve been told!`],
      block: [`GET OUT of my column! I was BUILDING there!`, `Blocked! That’s a parry! You PARRIED me! With a PEBBLE!`],
      blockHers: [`CLANG! Shut! Go home!`, `Saw it! Stopped it! I’m so CLEVER today!`],
      slip: [
        `WAIT. You could’ve WON! There! You had it! That doesn’t… I’m not taking a win you DROPPED! Look properly!`,
        `You missed it! It was RIGHT there! Are you ill? Are you being NICE? Stop it!`,
      ],
      plan: [
        `Grab the middle column! Whoever owns the middle owns the fight! Same as the arena!`,
        `Don’t put a stone under the place I need! I’ll CLIMB on it! I’m telling you because it’s FAIR!`,
        `Two threats at once! You can’t parry both! I found that out by LOSING to it!`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `I WON, so you carry me round the arena! On your shoulders! ONE lap! And when we pass the armoury you’ve got to say who won, and you’ve got to say it LOUD!`,
        pay: ["Qin Shuang won!", "Mind the archway"],
        back: `LOUDER! They’re at the window! *You can feel her laughing all the way down through your collar.* Put me down. No! One more lap! I’ve never been this TALL!`,
      },
      {
        line: `Loser gets a plait! I’ve been practising on a horse! Sit DOWN, it only takes a bit, and you’ve got to wear it till supper, and if anybody laughs, you send them to me.`,
        pay: ["Is it a war plait?", "How did the horse look?"],
        back: `HOLD STILL. *Her hands are quick, and much gentler than her voice.* There! It’s crooked! It’s the best one I’ve ever done! The horse kept eating hers!`,
      },
    ],
    night: [
      {
        line: `I won! So I pick, and I’ve picked, and I picked it at BREAKFAST. I’ve had it on ALL DAY. *She’s got hold of her own collar in one fist.* I’m going to let go. In a minute. Don’t rush me.`,
        pay: ["Take your time", "You’re blushing already"],
        back: `*She lets go, one finger at a time.* There. That’s me. I look like I’m about to win something. *Then, right down in a whisper.* I was thinking about you. That’s why.`,
      },
      {
        line: `My prize is that you’ve got to say what you see. Out LOUD. In words. *She throws her coat at the door, and stands there, chin high, scarlet to the collarbones.* Go on. I can take it. I’ve taken LIGHTNING.`,
        pay: ["I see trouble", "Come closer. I’ll whisper"],
        back: `*She listens to the whole of it with her eyes screwed shut.* Say the bit about the shoulder again. I wasn’t ready. I’m ready now. I’m NOT ready. Say it anyway.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "qinshuang_g_spelling",
        about: ["ruoxi"],
        when: { arc: "pa_fifteenth_duel" },
        line: `Ruoxi borrowed my notebook. The TALLY one! She gave it back in the morning, and she’d corrected my SPELLING! In red! “Glaive has an i in it.” Three hundred pages! And on our page, down at the bottom, she’d put, “Accurate. Untidy. Keep it safe.”`,
        replies: [
          {
            say: "She read every word of it.",
            back: `She DID, didn’t she? All of it. Even the snow cave. She didn’t say anything. She just turned up beside me at drill, on my left side. My bad side! Which I haven’t GOT!`,
            later: `I got hold of Ruoxi’s manual! I corrected it! There weren’t any mistakes! So I drew a fish on page forty! She found it in an HOUR!`,
          },
          {
            say: "And is there an i in glaive?",
            back: `YES, all RIGHT, there is! I’ve been fighting one for twelve years! Nobody ever asked me to WRITE it! When somebody’s swinging one at your head you don’t stop and think about the VOWELS!`,
          },
        ],
      },
      {
        id: "qinshuang_g_belly",
        about: ["mingyue"],
        line: `Ming Yue’s teaching me to shout! I KNOW how to shout! But she says I’m doing it from the throat, and I’ll be croaking at thirty, so it’s got to come from down HERE. I tried it. Two pigeons fell off the roof. She said, “Oh, darling. There you are.”`,
        replies: [
          {
            say: "Are the pigeons all right?",
            back: `They’re FINE! They sat down for a bit! Ming Yue gave them some cake. And then she asked what I’d call the song, and I said it wasn’t a song, and she said, “Everything’s a song, sweetheart, yours just has a sabre in it.”`,
          },
          {
            say: "So you’ll be louder from now on?",
            back: `And LONGER! I did a whole battle cry on one breath, right round the yard! *Then she fiddles with her cuff.* She says I can do soft with it too. It’s the same muscle. I’m not very good at that end.`,
            later: `I did the soft one! For Ming Yue! She put down her pipa and didn’t say darling, or anything. She had to go and look out of a window! Is that good? I think that’s GOOD!`,
          },
        ],
      },
      {
        id: "qinshuang_g_master",
        about: ["luchen"],
        line: `I had breakfast with Lu Chen, and I kept a tally! “Master always said.” THIRTY-ONE! Before the porridge was cold! Master always said chew. Master always said sit up. I said, “Did Master ever say PASS THE SALT?” And he went all quiet. He HAD.`,
        replies: [
          {
            say: "Oh, Qin Shuang.",
            back: `I KNOW! I felt like a boot! So I gave him my egg. And I said, “What else?” And he talked for an hour. His master cheated at dice! And snored! I’d have LIKED him! I’d have fought him every day!`,
            later: `Lu Chen beat me this morning! With one of his master’s moves! He’d been saving it! He was so happy that I only sulked till LUNCH!`,
          },
          {
            say: "Thirty-one is impressive.",
            back: `Thirty-two! He told me, “Master always said never to keep count of a friend’s faults.” So that’s one MORE! He didn’t even see why I was laughing! I fell off the bench!`,
          },
        ],
      },
      {
        id: "qinshuang_g_dinner",
        about: ["lengshuang"],
        when: { beat: "ch6_b4" },
        line: `The Queen had me to supper. Leng Shuang! Just the two of us! And I WHISPERED. Seven courses! My neck went! And over the pears she put down her knife and said, “You may stop. We have been unable to hear one word.”`,
        replies: [
          {
            say: "What had you been telling her?",
            back: `EVERYTHING! The skewers, and my grandmother, and how I used to stand in the snow just to watch her ride by! She’d sat there and nodded at the lot! And then she made me go back to the SOUP and start again!`,
            later: `I got another invitation from the Queen! It’s one line! “Supper. At your usual volume.” They’ve taken the good glasses out of the room! I can’t believe she THOUGHT of that!`,
          },
          {
            say: "I’d have paid to see that.",
            back: `The footman was CRYING. He had his face in a napkin! And she looked at him, and I swear to you, on my sabre, one side of her mouth went UP. This much! I’m not lying! THIS MUCH!`,
          },
        ],
      },
      {
        id: "qinshuang_g_boot",
        about: ["hanfeng"],
        line: `Han Feng showed me an old palace guard trick. You stand on the other man’s FOOT. That’s it! He goes to step back, and he can’t! I got three people with it. And now I can’t sleep. Is it cheating? Is it LUCK? It’s got to go in the notebook, and I don’t know which END!`,
        replies: [
          {
            say: "Did they see your foot coming?",
            back: `They could have! If they’d looked! I wasn’t hiding it! It’s a big foot! *It’s like watching the sun come up.* So it’s not an accident. It’s an ATTACK! They got attacked by a BOOT! Oh, that’s so much better!`,
            later: `I tried the boot on Han Feng. He’d put on iron toecaps. He’d been wearing them for a WEEK, just waiting for me. He said, “Heh.” That was ALL he said!`,
          },
          {
            say: "Then tell them beforehand.",
            back: `I tried it! I said, “I’m going to stand on your foot!” and he was so busy watching his feet that I hit him on the hat. It works BETTER! Honesty’s a WEAPON! Why doesn’t anybody say so?`,
          },
        ],
      },
      {
        id: "qinshuang_g_duck",
        about: ["yingxue"],
        when: { flag: ["qin_haoran_released"] },
        line: `Haoran’s written to me! He keeps DUCKS now! Forty of them! And he’s called one after me. “She is small, and very loud, and has bitten the bailiff.” I showed it to Ying Xue. She read it twice and she said, “Good likeness.” I’m going to put her in the POND!`,
        replies: [
          {
            say: "He sounds happy.",
            back: `He does. It’s weird. He got rained on, and he wrote it down like it was a present. “It rained on me, Shuang. Just as it does on anybody.” I read that bit about six times. I’d got something in my eye. A FEATHER, probably.`,
            later: `Haoran sent an egg! In straw! It’s from the duck that’s me! I’ve got it in my helmet! Ying Xue sniffed it and says it’s only an egg, but I’m giving it another week!`,
          },
          {
            say: "Will you go and see them?",
            back: `In the spring. I said I’d fight him by the pond. Just for fun. We’ve never had one for FUN. He said that he’d like that, and the loser has to clean out the ducks. *She cracks her knuckles.* He’s going to be SO clean.`,
          },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `You took {realm}! And I got it off a NOTICE! Stuck on a DOOR! It said “decisive”. That’s all! I need the size of the biggest one, how long he lasted, and what you shouted! You did shout something, didn’t you?`,
          replies: [
            {
              say: "I didn’t shout, no.",
              back: `NOTHING? You walked in and took a whole… and you didn’t even… *Her forehead hits the table.* That’s so much worse. That’s so GOOD. I’d have dropped my sword. I mean THEIR sword! They’d have dropped it! Shut up!`,
              later: `I tried it your way! I walked into the arena, and I didn’t shout! Three of them put their swords down! One asked if I’d had bad news!`,
            },
            { say: "Next time you’re in front.", back: `Say it again. No, write it down. No! There’s no time, you’ll change your mind! SHAKE on it! *Your hand’s going to hurt until Thursday.* HA! I’m going to go and tell my boots!` },
          ],
        },
      ],
      arrival: [
        {
          line: `{who}’s moved in! I went to say welcome! I had it all ready, “Welcome to Cloudpeak”, with a bow, and the door opened and I said “DO YOU FIGHT?” It just came OUT! And then I gave away my skewer!`,
          replies: [
            {
              say: "The skewer said it for you.",
              back: `It was a good one! It still had the corner bit! That’s how Old Ba used to do it. He never said “there, there”. He just gave you the hot end, and looked at something else.`,
              later: `{who} gave me a skewer back! With the corner bit on! We didn’t say ANYTHING! We just stood there and chewed! I think that’s a treaty!`,
            },
            { say: "And what was the answer?", back: `I didn’t WAIT for it! I ran! I’m going back tomorrow with a cloth over my mouth! I’ll do the bow! It’s a good bow, everybody says so when I’m not holding food!` },
          ],
        },
      ],
      office: [
        {
          line: `{who} got a SEAL! I cheered! And everybody turned round, because apparently you don’t DO that, you’re meant to stand there and look at your sleeves! Well, I’d do it again! Somebody ought to cheer when it’s good news!`,
          replies: [
            { say: "I heard you. I liked it.", back: `You did? You had your throne face on! I couldn’t TELL! *She goes pink, all in one go.* Right. That’s every time, then. I’ll bring a drum.` },
            {
              say: "Do you want a seal, then?",
              back: `ME? I’d lose it! I’d crack a walnut on it! …I did think about what I’d put. If it was mine. “CHECK THE ICE FIRST.” That’s good, isn’t it? That’s a good thing for a seal to say.`,
              later: `I carved it. On a turnip. “CHECK THE ICE FIRST.” I’ve stamped it on everything in the arena. It’s gone a bit soft now, and it smells, but it’s OFFICIAL!`,
            },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}?! AGAIN? I was on the arena steps, and the SAND jumped! I’d only just worked out how to beat the old you! I had a diagram! It’s got ARROWS on!`,
          replies: [
            {
              say: "Show me the diagram.",
              back: `It’s good, look! That’s you. That’s me. That’s my foot. And that’s you, falling over, and there’s a crowd. I drew everyone’s FACES. *She folds it in four.* I’ll do a new one. You’ll need more lines on you.`,
              later: `New diagram! I put in the glow! You’re bigger, so there wasn’t room for the crowd. It’s just you and me now. I like this one better.`,
            },
            { say: "You’ll catch me up.", back: `I WILL! I’ve only got to do it once! You’ve got to keep not being caught, every single day, for EVER! *She sticks her jaw out, delighted.* I’d hate to be you!` },
          ],
        },
      ],
      shadow: [
        {
          line: `You went after that thing in the dark, by YOURSELF! I’m two doors down! I sleep in my BOOTS! What’s the point of me sleeping in my boots if you go and creep past on your tiptoes being all considerate?`,
          replies: [
            {
              say: "Next time I’ll kick your door.",
              back: `KICK it! Good! Right in the middle! I’ll have it open before you’ve got your foot back! *She lets go of a breath she’s clearly had in since last night.* All right. Good. Did you win big, or just win?`,
              later: `I’ve painted a target on my door. That’s where you kick. It’s got a ring round it and everything. So there’s no EXCUSE.`,
            },
            { say: "You sleep in your boots?", back: `Only since I moved in near you! It’s PRACTICAL! And they’re nice boots! Don’t change the subject! *A pause.* The left one gets hot. I don’t care.` },
          ],
        },
      ],
      ruling: [
        {
          line: `I watched you do that petition! I was up in the gallery, sitting on my HANDS! There was one of them I wanted to throw off the balcony, and then he told his side, and I wanted to throw the OTHER one off! How do you DO it?`,
          replies: [
            { say: "I wait for the second side.", back: `The SECOND side! That’s the whole trick? I always hit the first one! *She chews it over.* I’m going to try it. At breakfast. When somebody takes the last bun, I’m going to ask WHY.` },
            {
              say: "By sitting on my hands too.",
              back: `Really? Under the big sleeves? HA! I’m going to look! Every single time! I’ll be up there, and I’ll wave, and you can’t wave BACK, because then they’ll all know!`,
              later: `I waved! At the audience! You didn’t wave, but your eyebrow did! I SAW it! The old man beside me changed seats!`,
            },
          ],
        },
      ],
      wedding: [
        {
          line: `You married {who}! I caught the flowers! I didn’t mean to, they came at my HEAD, it was reflexes! And then everybody went “ooooh”, and I’d drawn my sabre! On a BOUQUET! She laughed so much that her crown fell off. I like her.`,
          replies: [
            {
              say: "What became of the bouquet?",
              back: `It’s in two halves. She’s got one. I’ve got the other in my window, in the good helmet. She said that’s how we ought to do it. Halves. I couldn’t say anything, so I just sort of HIT her on the arm.`,
              later: `{who} and I had tea! With CUPS! She’s got her half of the flowers pressed in a book! I’d been watering mine! Nobody TOLD me!`,
            },
            { say: "And how do you feel?", back: `Loud! And quiet! Both! I went out to shout about it, and I’d got nothing to shout. I was only happy. *She thumps your chest with one knuckle.* You still owe me tomorrow’s spar. Married or NOT.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `{who} beat you? At {game}? That’s MY job! I’ve been trying for WEEKS! I’m so angry that I forgot what I came in for!`,
          replies: [
            { say: "You came in to beat me.", back: `YES! Sit! I want what’s left! And I’m writing in the book that you were already tired!` },
            { say: "Will you avenge me?", back: `Already did! I went round there! I lost too! We’re both AWFUL at it! It was great!` },
          ],
        },
        {
          line: `I heard you lost at {game}! I went and asked {who} if it was fair. It was. I checked the table for wobble and everything. I had to SAY sorry.`,
          replies: [
            { say: "You checked the table?", back: `With a marble! You’d do it for me! …You HAVE done it for me. You thought I was asleep.` },
            { say: "It was fair. It stings.", back: `GOOD! That’s the good kind! That kind’s yours, nobody can give it to somebody else! Come on. Skewers.` },
          ],
        },
      ],
      won: [
        {
          line: `You BEAT {who}! At {game}! I ran all the way here! I haven’t got any breath, and I’m still SHOUTING!`,
          replies: [
            { say: "Breathe, Qin Shuang.", back: `I’ll breathe LATER! Do the last move! Do it with the biscuits! I’ll be {who}! I’ll do the FACE!` },
            { say: "It was close.", back: `Those are the ones that count DOUBLE! It’s in my rules! It’s been in there since your STAIRS!` },
          ],
        },
        {
          line: `You won at {game}, and {who} shook your hand after! I saw it through the window! It’s my favourite bit, and I NEVER get to see it from outside!`,
          replies: [
            { say: "What do you like about it?", back: `It means you’re both still there! After! Nobody’s in the snow! *She blinks hard.* Anyway! My go! Losers shake hands FIRST!` },
            { say: "You were at the window?", back: `I was PASSING! Up a drainpipe! People pass up drainpipes all the TIME!` },
          ],
        },
      ],
    },
    views: {
      ruoxi: `She never says “nearly”. Everybody else does, they say, “Oh, you nearly had it, Shuang.” Bai Ruoxi says, “No. Lower. Again.” Do you know how NICE that is? She’s never been sorry for me in her life. If I’m ever properly dying, I want her there, telling me I’m doing it wrong.`,
      yingxue: `She’s so quiet that I talk to her for ages before I find out that she LEFT. But if I’ve got a fever, or it’s one of the bad nights, there’s a hare on the step, and she’s sitting on the rail with her back to me, like she just happened to be there. Ying Xue ALWAYS just happens to be there.`,
      lengshuang: `When I was a girl she rode past our gate with blood on her sleeve and nobody told her to WAIT. That’s all. That’s what I saw. I went home and cut my hair with a sabre. I’ve never told Leng Shuang that. My grandmother told her. A comb came, in a box. It’s a very good comb.`,
      duguxue: `YES! I like Dugu Xue! She hits like a door! I asked if she wanted to go best of three, and she said, “Three what?” And I said bouts, and she said, “Oh. I thought days.” DAYS! Then she tied up my hand for me. She’s good at bandages. I didn’t like thinking about why.`,
      yaoling: `Yao Ling stood on my practice ground and said it was SAD. The ground! I said it’s SAND! She said, “Well, you do hit it a lot.” So now I say sorry to it after drill. Out loud! In front of people! There’s a flower come up by the weapon rack, and nobody’s allowed to step on it. I made a FENCE.`,
      xiewuyou: `He’s sneaky and he smiles! I asked him straight out if he’d fight me, and Xie Wuyou said, “My dear, I lost to you the moment you asked.” What does that MEAN? Did I win? I put it in the book with a question mark! He came by later and told me to rub it out. I don’t TRUST it!`,
      linyue: `Lin Yue stitches me up about once a week, and she says, “I’m sorry, does this hurt?” and I say “NO!” and she says “I’m sorry” again because I shouted. So I got a bit of leather to bite. And she’d been keeping one for me already! With my name on it! In a little BAG!`,
      waner: `Ye Wan’er told me that I’ve a “devastating natural charm”. I said I’d a devastating natural LEFT CUT. She laughed so much that she took down a curtain. Then she fixed my collar, and she saw the… she saw something I’d sewn there. And she’s never teased me about it. Not ONCE. I keep waiting!`,
    },
  },
  pastime: {
    kind: "spar",
    title: "Again! Again!",
    place: "The arena, before breakfast",
    start: [
      `I come at YOU, you knock it away! Four blows! If you stop three, I’ll admit that you’re awake!`,
      `Up! Come on! I’ve been here since it was DARK! I’ve already beaten the straw man, and he didn’t like it!`,
      `No hitting back! Just parry! I want to see how many of these you can stand there and be CALM at!`,
    ],
    mid: [
      `Wait for it… Not yet… NOW! That was now!`,
      `Don’t watch my face! My face LIES!`,
      `My shoulder does NOT drop! What are you looking at?`,
      `Too early! I hadn’t finished being TERRIFYING!`,
      `Good! Hear that ring? That’s right on the edge!`,
    ],
    splendid: [
      `You stopped EVERYTHING! I threw you the one with the lightning in, and you just put your sword there, like shutting a cupboard! I’m so annoyed! That was BEAUTIFUL!`,
      `Look at my sabre! It’s HUMMING! It only does that when somebody’s met it dead on! It’s never done it four times before breakfast!`,
      `HA! HA! I’m not even cross! I want you to do that in front of EVERYBODY, and I’ll stand next to you, and I’ll say, “I threw those!”`,
    ],
    fair: [
      `That’s a fine bout! One got through! It’s all right, I turned the flat! I ALWAYS turn the flat, with you. Shut up. Good parries!`,
      `Not bad! You were a hair late on the last one, because you were SMILING! You can’t smile and parry! I’ve tried!`,
      `See? Three good ones is REAL! I’d have knocked anybody else into the water butt! I’ve got a list of who’s been in the water butt!`,
    ],
    poor: [
      `You’re half ASLEEP! I nearly had your ear! I like your ear! Go and put your head in the bucket, and we’ll go again tomorrow!`,
      `That was TERRIBLE! I got you three times, and one of them was with the HANDLE! …Are you all right? You’d say. You’d better say.`,
    ],
    talks: [
      {
        id: "qinshuang_p_grandmother",
        line: `My GRANDMOTHER’S coming! To stay! For a WEEK! I wrote and told her I eat vegetables, and that I’ve got a nice tidy room with a rug! I haven’t got a rug! There’s a SABRE in my bed! She’s going to look at me, and she won’t even say anything, she’ll just start FOLDING!`,
        replies: [
          {
            say: "I’ll lend you a rug.",
            back: `The blue one? The GOOD one? *She grabs your sleeve.* And a cabbage! I need to be SEEN near a cabbage! And come to supper, and don’t mention the river, or the BEAR, and if I kick you it means STOP!`,
            later: `Grandmother knew about the rug! In a MINUTE! She turned up the corner, and she said, “Tell him it’s a kind boy who lends his rug.” She called you a BOY! I choked on the CABBAGE!`,
          },
          {
            say: "She’ll be glad just to see you.",
            back: `I KNOW! That’s what’s so awful! She’ll climb all those stairs with a jar of something, and I’ll shout at her for carrying it! *Very fast.* I’m going to go and wait at the bottom of the stairs. She’s not due till THURSDAY.`,
          },
        ],
      },
      {
        id: "qinshuang_p_roof",
        line: `I’m saving up! For a house! With a roof that leaks! And I went to see a man, and he says it costs MORE to make it leak! He says anybody can do a bad roof, but if I want it to drip in one PLACE, that’s a craftsman! Is he robbing me?`,
        replies: [
          {
            say: "No. That sounds quite right.",
            back: `ARGH! All right! Then it’ll take me till next winter! I sold my second-best helmet! I’ve been doing without the big skewers! *She scowls at you through her fringe.* It’s going to be SUCH a good drip, though.`,
            later: `I’ve got the BUCKET! For under the drip! It’s copper! I hit it with a spoon and it goes “bonnng”! I haven’t got a house yet, but the bucket’s DONE!`,
          },
          {
            say: "I’ll poke a hole in it for free.",
            back: `You WOULD, too! With your thumb! And you’d get it in the right place first time, and look all modest! *She’s laughing, and then she isn’t quite.* You’d have to come round and check on it. When it rains. That’s in the PRICE.`,
          },
        ],
      },
      {
        id: "qinshuang_p_twelve",
        line: `This sabre still hasn’t got a name. My eleven others all had one, and they all broke, so I thought, don’t tell it! Don’t tell it that it’s mine! And it’s lasted ages! But now I think that it KNOWS. Do you think it minds, not having one?`,
        replies: [
          {
            say: "It’s waiting to be asked.",
            back: `*She looks down at the blade, and for once she drops her voice.* …Do you want one? *A tiny blue spark runs up the edge and off the end.* DID YOU SEE THAT? Don’t say anything! I’m not ready! I’ve only got rude ones!`,
            later: `I’ve told it its name! Just it! Not you! It’s private! …It’s a good one. It isn’t about spite at all. That’s your clue! You’re not getting another!`,
          },
          {
            say: "Names don’t break swords.",
            back: `I KNOW that! It was Heaven! With its stupid lightning! But I thought for years that things broke because I LIKED them. *She sheathes it, slowly, with her palm on the guard.* You can’t just stop. You’ve got to stop a bit every day.`,
          },
        ],
      },
    ],
  },
};
