import type { VisitWords } from "./types";

// War-Queen Feng Ling when you go to her: loud, delighted, up to the elbows in something beneath her rank, and never says goodbye.
const TENT = { art: "realmhall/ashen_blade_wastes_hall", name: "The War Tent" };
const PASS = { art: "realmplaces/ashen_blade_wastes_ashfall_pass", name: "Ashfall Pass" };

export const VISIT_FENGLING: VisitWords = {
  id: "fengling",
  home: TENT,
  hello: {
    morning: [
      "You’re up! Good. I’ve been up since the bugle, and I’ve had nobody to say so to.",
      "Mind, that’s hot. That’s my breakfast, and that’s the horse’s. Which d’you want?",
      "Don’t look at me yet. I’ve only got one eye open, and it’s not the good one.",
    ],
    day: [
      "VILLAIN! Get in here! What are you standing out there for, like a tax?",
      "Quick, look busy, they’ll think we’re in council. What is it? Who’ve you upset?",
      "I smelt that soap of yours right down by the horse lines. I said, that’s not a horse.",
      "Sit on that. No, that’s a map. Sit on it anyway, we won that one.",
    ],
    night: [
      "Shh. They’re all down. I’ve just got the last one to stop talking. What’ve you brought?",
      "In, in, and drop the flap, you’re letting the warm out. There’s half a sausage. There WAS half a sausage.",
      "I heard your step. I can pick it out from all the others. You’d make a rotten assassin.",
    ],
  },
  back: ["What’ve you left behind? ...Nothing? You just turned round? Ha! Sit DOWN!", "You got as far as the second bend, didn’t you? I had money on it."],
  scenes: [
    {
      id: "fengling_vs_owl",
      place: { art: "realmhall/ashen_blade_wastes_market", name: "The ash market" },
      hour: "day",
      find: "You can hear the War-Queen from two streets off. “ELEVEN!” A very old man is sitting behind a blanket of pots with his arms over his head. “Eight,” he whimpers. “Eight, Majesty, and I’ll put in the lid.” “It’s worth ELEVEN, you old goat! LOOK at it!” It’s a jug in the shape of an owl. One eye’s a good deal bigger than the other. Feng Ling swings round on you, hot and desperate. “Nobody’ll haggle with me!” she says. “Eighteen years! I say a number, and they give me the shop. I only want one decent fight about a jug.”",
      answers: [
        {
          label: "Sit down by the old man. “Fifteen.”",
          tone: "righteous",
          reply: "“FIFTEEN?” Pure joy goes over her face. You put your ear to the old man’s mouth. He’s called Dou, he’s had this pitch for sixty years, and he used to be the terror of the street. “My client made it for his mother,” you say. “Then I’m sorry for his mother!” roars Feng Ling. By noon there’s a crowd, and old Dou has taken his arms down off his head and is calling her a bandit. She gets it for thirteen and a half. She has been robbed. She kisses him on both cheeks.",
          later: "Old Dou’s sent word. He’s got a teapot that’s a pig, and he’s asking TWENTY, the shameless old crook. I’ve hardly slept.",
        },
        {
          label: "Buy it over her head. “Four. Wrap it.”",
          tone: "demon",
          reply: "“Done!” cries the old man, and it’s in your arms, in straw, with the lid. Feng Ling looks at you as if you’d ridden off on her horse. “That’s MY owl.” “It’s nine,” you say, “to you.” She walks right round you. “Six,” she says through her teeth. You point out the big eye. She points out the small one. It goes on all the way up the street, with you walking backwards and children running ahead to tell people, and at the fortress gate she has you by the collar at eight and a half. “Gods,” says Feng Ling, and lets go. “I NEEDED that.”",
        },
        {
          label: "“What’s the matter with its eyes?”",
          tone: "neutral",
          reply: "“NOTHING’S the matter with its...” She picks it up, and has a proper look. “My grandson made it,” says the old man to his knees. “He’s seven. I told him that nobody’d give him a copper.” Feng Ling squats down until she’s on a level with the blanket. “What’s it called?” she says. “The owl.” There’s a dreadful pause. “Majesty,” whispers the old man, “he called it after you.” She considers the big eye and the little one. She counts out eleven, coin by coin, and goes off up the street with the beak sticking out of her coat, looking from side to side for somebody who might like to laugh.",
          later: "I’ve been pouring the captains’ wine out of my owl. It comes out of the beak, all over the maps. Nobody’s said a word. They’re very brave men.",
        },
      ],
    },
    {
      id: "fengling_vs_stretcher",
      place: PASS,
      find: "“I’m DYING!” bellows the War-Queen. She’s flat on a stretcher with a red rag on her chest, and four recruits are running it down the pass at four different speeds. “I’m dying, and you’ve got my head lower than my arse! Which way’s the blood going to go, Radish? Which WAY?” The whole thing tips. She hits the ash like a dropped anvil, and lies there. The recruits stand and look at the body. After a moment one of its eyes opens, and finds you. “That’s five times they’ve killed me since breakfast,” says the corpse. “Don’t just stand there, villain. I’m bleeding out.”",
      answers: [
        {
          label: "Pick up the front corner.",
          tone: "righteous",
          reply: "The other three are called Radish, Long Fu and Mei, and they’re shaking. “Don’t look at me,” says the casualty. “Don’t look at your feet, either. Somebody count.” So you count. Round about the second bend you find it, all four at once, that long flat stride that doesn’t spill. It’s gone quiet back there. You look round. She’s asleep, with her mouth open, in the sun, and the red rag’s going up and down. “Do we stop, sir?” breathes Radish. You take her round again.",
          later: "Radish carried a lad in off the glass on Tuesday. A real one. Two li! He says that it was like being in a boat. I gave her your name for it.",
        },
        {
          label: "“She’s gone. Who wants the boots?”",
          tone: "demon",
          reply: "There’s a shocked hush. Then somebody at the back puts a hand up. “I’m a nine, sir.” “They’re a TEN!” says the corpse. “The dead don’t talk,” you tell it. You give the boots to Long Fu and the belt to a girl called Mei. You offer the sabre round, and no one will touch it. You’ve got as far as the horse when the deceased sits up. “Breakfast wouldn’t HAVE any of you!” She stops. They’re all laughing. Not one of them’s green any more. “Right,” says Feng Ling, in her socks. “That’s what it costs you when you drop me. Again!”",
        },
        {
          label: "Lie down next to her. “They got me too.”",
          tone: "neutral",
          reply: "“Where?” says Feng Ling, turning her head in the ash. “All over.” “Lucky.” Now they’ve two bodies and one stretcher, and they’ll have to choose, and that, she tells you out of the side of her mouth, was going to be tomorrow’s lesson. You lie there shoulder to shoulder looking up at a strip of red sky while they argue in whispers. “Him,” a small voice says at last. “She’d want us to take him.” “WHO SAID THAT?” roars the corpse. Nobody owns up. She lies there with her jaw stuck out. “Well, go ON, then,” she says. “Take him. Mind his head.”",
        },
      ],
    },
    {
      id: "fengling_vs_sentry",
      place: { art: "realmplaces/ashen_blade_wastes_ashfall_pass", name: "The gatepost, third watch" },
      hour: "night",
      find: "“HALT!” The spear’s about a foot from your nose. The helmet behind it was made for a smaller head, and it’s sitting on top like an egg in a cup. “Who goes there? And don’t say it’s you, I can SEE it’s you.” Feng Ling jerks her thumb at a heap of sacking in the gatehouse door. It’s snoring. “That’s Private Chu,” she whispers. “He was asleep on his feet. It’s a month of latrines if his sergeant catches him, and she’s a terror. So I’m him. I’m Chu till sun-up.” Along the wall, a lantern has started to come your way.",
      answers: [
        {
          label: "Take the other half of the gate.",
          tone: "righteous",
          reply: "There isn’t a second helmet. She gives you Chu’s bucket. The sergeant’s grey and square, and she holds up her lantern and looks for some time at Private Chu, who’s grown a foot since supper. “All quiet, Chu?” “Yes, Sarge,” squeaks the War-Queen. “And what’s that?” “His mate, Sarge.” “I see.” The lantern goes off along the wall. A little way on it stops, and shakes. You stand there until it’s light, on either side of a gate that nobody wants to come through, and about once an hour one of you says, “All quiet?”",
        },
        {
          label: "“Friend. With a pie.”",
          tone: "neutral",
          reply: "“What sort?” says the spear. “Onion.” “Advance, Onion.” She has to eat it with the helmet on, because it won’t come off. By the time the lantern swings round the corner there’s gravy all down Private Chu. The sergeant sniffs. “Somebody’s been eating on watch,” she remarks to the night. “It can’t be Chu. He can’t abide onion.” She waits a moment. “I’d have thought that anybody who was being Chu would’ve looked into that.” And she holds out her hand, not looking at either of you, until you’ve put a slice in it.",
        },
        {
          label: "“I’ve come to take the fortress.”",
          tone: "demon",
          reply: "“On your own?” A grin splits the dark. “I’m all I brought.” “Then you’re my prisoner!” says Private Chu, enchanted, and has you up against the gatepost, and searches you, very thoroughly, twice. The lantern comes round the corner. “Got one, Sarge!” The sergeant takes it all in. “So I see, Chu,” she says. “Does he need both hands?” “He’s slippery, Sarge.” “Carry on.” And in the doorway the heap of sacking, which hasn’t snored for quite a while now, pulls its blanket up over its head.",
          later: "Private Chu’s been made corporal. For that arrest! He’s very puzzled. I told him, modesty’s all very well, lad, but I saw your hands.",
        },
      ],
    },
    {
      id: "fengling_vs_portrait",
      place: TENT,
      hour: "day",
      find: "“Please don’t move,” somebody’s begging. “I’m NOT moving!” says Feng Ling, moving. There’s an easel in the war tent, and behind it a thin young man with blue on his ear. The Inkstone Academy has sent him to paint the War-Queen for its Hall of Heroes. He has been here for six days. His first five tries are stacked against the tent pole, and in every one there’s a magnificent suit of armour with a sort of red weather on top. “I itch!” she says. “The minute he looks at me, I itch! Villain, how do people DO it?”",
      answers: [
        {
          label: "Stand behind him, and talk to her.",
          tone: "righteous",
          reply: "“What did you have for breakfast?” you say, over his shoulder. “Dumplings.” “How many?” And she tells you. There was a dispute about the last one. Bao was involved. She has got an elbow on her knee and one hand going, and she’s forgotten that there’s anybody in the way. The brush whispers along. “I’ve GOT it,” breathes the young man. It’s a big scarred woman, telling someone about a dumpling. In the picture she’s looking just past you, a bit to the left, at whoever’s standing there. You’d never seen it from outside before.",
          later: "They’ve hung me at the Academy. Bao went to look. He says there’s a bit of floor, a bit to the left, where everybody goes and stands, and they don’t know why.",
        },
        {
          label: "“Go out for a walk. He’ll paint the chair.”",
          tone: "neutral",
          reply: "“The CHAIR?” “With your coat on it. And leave the boots.” The painter looks at the chair. The tiger has half an ear gone. There are wine rings on one arm, and the other’s worn down to the wood, where she hangs her leg over. He picks up his brush very slowly. When she comes back he’s asleep under the easel, and she stands in front of it with her hand on the back of her neck. “She’s only popped out, hasn’t she?” says Feng Ling. “You can tell. She’ll be back in a minute.” She leans closer. “She’s left her boots, the daft cow.”",
        },
        {
          label: "Take his brush. “Shout at me.”",
          tone: "demon",
          reply: "“What about?” “Latrines.” It turns out that she has strong views. You use the biggest brush, and paint as fast as she goes, and you’re no painter. It’s mostly mouth. The young man has got his hands over his eyes, and then he’s looking through them. “You can’t put... is that a TONGUE?” There’s hardly an inch of it that’s like her. A lancer comes in with a dispatch, sees it, drops the dispatch and salutes. The Academy never gets that one. She has it nailed up in the latrines, and they’ve not been so clean since the banners were founded.",
        },
      ],
    },
    {
      id: "fengling_vs_socks",
      place: { art: "realmplaces/ashen_blade_wastes_long_kitchens", name: "The wash-yard behind the Kitchens" },
      find: "Behind the Long Kitchens there’s a yard full of steam, and of women with arms like carters. Nobody bows in there. The War-Queen of the Wastes is at the end tub, the one that leaks, with her sleeves up, doing socks. “She’ll never make a shirt hand,” says the one in charge, who’s seventy, and has a pipe. “No patience with a cuff.” “I’m READING, Mother Hu,” says Feng Ling. She holds something wet and grey against the light. “Rust Hounds. See that? Darned. Tiny little stitches. That lot aren’t going anywhere this year. It’s when they stop darning that you want to count your horses.”",
      answers: [
        {
          label: "Roll up your sleeves. Take the wringer.",
          tone: "righteous",
          reply: "“Can he wring?” says Mother Hu, to nobody. You take one end of a blanket and Feng Ling takes the other, and you twist, and you both get it in the eye. You’re put right: lean, don’t heave. By the time that the lines are full your hands are like boiled pork, and you know the private business of eleven companies. “He can come Thursdays,” Mother Hu says round the pipe. Feng Ling stands there and stares after her with her mouth open. “I didn’t get THURSDAYS,” she says, “until I was thirty-three!”",
          later: "Mother Hu wants to know where you were on Thursday. I said, he’s got a sect to run. She said, “Then he’ll have a note.”",
        },
        {
          label: "Hold out your foot. “Read mine.”",
          tone: "neutral",
          reply: "She has your boot off before you’ve finished, and sits back on her heels with your sock pulled over her fist. They all come round to look. “Walks on the outsides,” says one. “Thinks a lot.” “That’s from standing on a stair, that is. That’s worry.” Feng Ling’s found the hole. She puts a finger through it and waggles it, and then she brings it up close to her nose. “That’s not sect dust,” she says slowly. “That’s cinders. There’s only one road’s got...” She doesn’t finish it. Eleven washerwomen do. “AAH,” they say, and she throws the sock at them.",
        },
        {
          label: "Push her in.",
          tone: "demon",
          reply: "It takes both hands and a shoulder. There’s a wave. She comes up with a sock on her head, in a silence so deep that you can hear the leak. “In eighteen years,” says Feng Ling, “no living soul has DARED.” “High time,” says Mother Hu. “She’s not been in that tub since New Year except to work.” Then a fist closes on your belt. It’s warm in there, and there’s a good deal of soap. The women go on with their morning round the two of you, only leaning over now and then, when they want a sock, to tell somebody to lift his leg.",
          later: "They’ve put a notice up on that tub. I read it all by myself. It says SOCKS ONLY.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "fengling_v_scar",
      ask: "How did you get the scar on your chin?",
      line: "This? Duel. On a bridge, in a thunderstorm. A great big lad with an axe in each hand and a knife in his teeth, and he says to me, “Surrender!” *She lets you picture it.* That took some saying, round the knife. I did for him with a ladle.",
      replies: [
        { say: "And what really happened?", back: "I fell over a hen. *She doesn’t even put up a fight.* I was nine, I was running with the soup, and she was just STOOD there. You try telling twelve banners, “It was a hen, lads.” They’d still march for me. They’d just do it with a different face on.", later: "There’s a hen outside my tent, villain. Just standing. Looking at my chin. D’you think that they tell each other?" },
        { say: "Where were you going, over the bridge?", back: "Where was I... *Nobody has ever asked her that.* There was a fair on. On the other side. And I’d promised somebody that I’d bring them back a, shut UP, I’ve been telling that story for twenty years, and now I’ll have to have the fair in it!", later: "I told the new lads the one about the bridge last night. With the fair in. It’s a lot better. There’s a bear now." },
      ],
    },
    {
      id: "fengling_v_teeth",
      after: "fengling_v_scar",
      by: 0,
      ask: "So which of your scars are true?",
      line: "That’s an arrow, that’s an arrow, that’s a gate. The long one was a proper duel, and it was ever so dull, he tripped. *She turns over her left hand, and on the edge of it there’s a small white half-ring, like a bite out of a biscuit.* That’s teeth. That’s the only one I’d miss.",
      replies: [
        { say: "Whose teeth?", back: "A lad in a hayloft. It was on fire, he was six, and I was the biggest, ugliest thing he’d ever seen come through smoke. So he bit me! I’d have bitten me. He’s eighteen stone now, and he does pastry. I get a bun every year on the day, with a note. “Sorry about the hand.”", later: "My bun’s come! From the hayloft lad. There’s a bite out of it already. He always takes the bite out first, that’s the joke. You can have the clean side." },
        { say: "Did it hurt?", back: "I never knew he’d done it till I put him down on the grass, and he didn’t come off. He would NOT let go. I did my whole rounds that night with him hanging there like a ferret. I inspected a siege tower. Nobody liked to mention it." },
      ],
    },
    {
      id: "fengling_v_ill",
      ask: "What are you really bad at?",
      line: "Being ill. I had a cold last winter. That’s all, a cold! And by the second day I’d said goodbye to the horses. I’d Bao in to write down my will. I did it in a very weak voice, with my eyes shut. And then I sneezed, and I felt a lot better, and I had to ask for it all back.",
      replies: [
        { say: "I’d have brought you soup.", back: "You’d have made it WORSE! I’d have been ill until the spring! *She goes on scowling, but you can see it working in her, like yeast.* ...What sort of soup?", later: "I’ve got a cough. *She does it for you. It’s a dreadful, stagey noise.* It’s come on very sudden, villain. I think it’s the sort that wants soup." },
        { say: "What did Bao say?", back: "He said, “Is that ‘horse’ or ‘house’, ma’am?” I was DYING! *She wipes her eyes.* He wrote the lot, he sanded it, and he sat there all night with my feet in his lap in case I went. He’d his best coat on. I only found that out after. He’d gone and changed." },
      ],
    },
    {
      id: "fengling_v_will",
      after: "fengling_v_ill",
      ask: "What did you leave me, in the will?",
      line: "Nothing! It was a cold, I was raving. *She’s found something to do with a strap.* ...The last word. All right? It’s in writing. “To {name}, the last word, because he’s never had it yet, and he’s been very good about it.” Bao had to stop and sharpen the brush.",
      replies: [
        { say: "Keep it. I’d rather have you.", back: "That’s... *She opens her mouth, and points at you, and shuts it.* You just HAD it! You had it just then! I’m not even DEAD! Give that back!", later: "I’ve thought of what I should’ve said to you, about the last word. It took me two days. It was “So would I.” ...It was better when I said it to the horse." },
        { say: "What did you think I’d say with it?", back: "I lay there wondering! With my nose running! I thought, it’ll be something good, it’ll be the best thing he’s ever said, and everybody’ll have heard it but me. And I was that annoyed, villain, I got up." },
      ],
    },
    {
      id: "fengling_v_coward",
      ask: "What makes a really good soldier?",
      line: "Being a coward. I mean it! Send a brave man up a hill, and he says there’s nothing there, or he doesn’t come back and say anything. A coward’ll give you how many, how far, which ones looked cross, and three ways out. I’ve a scout called Mouse who’s frightened of geese. I wouldn’t swap her for a regiment.",
      replies: [
        { say: "Does Mouse know that?", back: "I gave her a medal! I had it cast. It says “For Running Away”. She wouldn’t come out from under the cart to get it, so I got in as well, and we did the ceremony under there. It was very moving. I hit my head on the axle.", later: "Mouse came back early. She’d heard a funny noise, and she hadn’t stopped to look. LANDSLIDE. There’d have been sixty lads under that. She’s getting a bar on her medal." },
        { say: "So what does that make you?", back: "Me? I’m no use at all. I’m brave. *She says it as you’d own up to a bad knee.* You only want the one. You stand it at the front, where people can see it, and you hope that somebody with some sense has got hold of its belt. ...That’s you, by the way. You’ve been promoted." },
      ],
    },
    {
      id: "fengling_v_least",
      ask: "Who would you least like to fight?",
      line: "Lin Yue. *She hasn’t stopped to think.* I’ve been through it. She’d hit me the once, about here, with a roll of bandage. And then she’d see what she’d done, and her lip’d go. I’d have to surrender. I’d have to give her a TOWN, villain, to make it stop.",
      replies: [
        { say: "I’d have said Leng Shuang.", back: "Oh, I’d LIKE that! That’d be a holiday! We’d go at it till the lake gave out, and she’d tell me that my elbow was dropping. *A long, happy sigh.* Don’t you go putting that in the same basket as somebody crying at me." },
        { say: "And what about me?", back: "You don’t fight fair. You’d put your sword down, and come across, and ask me what the matter was. *She glowers at your hands.* I’ve got nothing for that. I’ve got no drill. I’d just be stood there, with an axe, telling you.", later: "I’ve got a plan for if you ever put your sword down and ask what’s the matter. I say, “Nothing.” That’s as far as I’ve got." },
      ],
    },
    {
      id: "fengling_v_turnips",
      ask: "When’s your birthday?",
      line: "No idea. Ma could never tell me what day it was. We’d lost a wheel, she said, and it was turnips. So I go by that. If it’s turnips, I’m a year older. *She counts it up on her fingers, and then has to start on yours.* I’m about four hundred.",
      replies: [
        { say: "Then pick one. Any day you like.", back: "And people’d KNOW? *You can see the whole idea open out in front of her, like a valley.* Not a cold one. Not if there’s drill. I’d want to be let off drill. ...Is anybody using today?", later: "It WAS my birthday, that day we picked! I’ve told everybody. I said, “You missed it,” and they were all so ashamed, villain, that I’ve had eleven pies." },
        { say: "What would you like for it?", back: "For turnips? *She blows her cheeks out.* I’d like somebody else to carry the sack. I always get given the sack. No, wait. A DRUM! No. *She’s gripping your arm.* What do people have? What did you have? Did you get to keep it?" },
      ],
    },
    {
      id: "fengling_v_egg",
      after: "fengling_v_turnips",
      ask: "What did your Ma do, on turnip days?",
      line: "She’d get hold of an egg. I never asked how. I think some officer went short. Any other day it was one between the two of us, cut down the middle with a thread. But turnips, I got the whole thing. *She looks at her hand, held out flat, with nothing in it.* I used to eat it facing the wagon, so that nobody’d see how big it was.",
      replies: [
        { say: "Now you can have forty.", back: "I’ve HAD forty. For a bet! *She shakes her head.* It’s not the same. You’ve got to know what half of one’s like. ...Don’t look at me like that, I was a very happy kid. I had an EGG." },
        { say: "Halve one with me.", back: "You need to keep the thread tight. *She does it on her knee, breathing through her nose. One bit’s plainly bigger than the other. She looks at the big bit, and you watch her fight it out.* That’s yours. Go on. Take it QUICK.", later: "I boiled an egg this morning, and I’d got the thread out before I saw I was on my own. So I had my half. Yours is in my hat." },
      ],
    },
    {
      id: "fengling_v_weather",
      ask: "What do your soldiers call me?",
      line: "I’m not telling you. *She tells you.* “Fair Weather.” They’ve got it on a slate! “Is Fair Weather due this week?” They save it all up, the bad news, and the boots, and who dented the ram, and they wait until you’ve been. And then they come trooping in. And I say YES to everything!",
      replies: [
        { say: "How much have I cost you?", back: "Nine hundred pair of boots. A bandstand. *She’s adding it up, with growing horror.* Captain Meng’s had a WEEK off, and I never even noticed! You’re the dearest thing that’s ever happened to this army. Don’t you dare stay away.", later: "You watch, when you leave. There’ll be four captains outside that flap, holding bits of paper and looking at the sky. “Lovely day, sir.”" },
        { say: "And when I’ve gone home again?", back: "There’s a flag. It’s only small. It’s grey. Bao runs it up by the cookhouse. I thought that it was for the LAUNDRY. *She puts her face in her hands.* Eight months it’s been going up and down that pole! Even the mules know! They go and stand behind things!" },
      ],
    },
    {
      id: "fengling_v_carryon",
      ask: "What’s the worst order you ever gave?",
      line: "“Carry on.” I was going past, and there was a lad digging a latrine, and I said, “Carry on.” And I went off to a war. Nine weeks! I get back, and there’s the end of a ladder sticking up out of the ground. *She holds up her finger and thumb, very close together.* I could see his lamp. It was about that big.",
      replies: [
        { say: "What did he say?", back: "“Nearly there, ma’am.” NEARLY THERE! He’d struck WATER! It’s the sweetest well in the Wastes, and we call it the Carry On. *She rubs her nose.* I say, “That’ll do, thank you,” these days. To everyone. In case.", later: "I said “Carry on” to a cook this morning. It just slipped out. I RAN back. He’d done two hundred dumplings. We’re having dumplings." },
        { say: "What became of him?", back: "He’s Sergeant Mole. He came up, and he stood about in the daylight, and he said it was all a bit much. *She lowers her voice, and points at the carpet between your feet.* He’s under there somewhere. I don’t know what he’s doing. I’m scared to ask." },
      ],
    },
    {
      id: "fengling_v_pretty",
      ask: "Why do you call me “pretty one”?",
      line: "Because you ARE. Have you never looked? *But you go on waiting, and she starts picking at the edge of the table.* They used to say it to the other girls. I’d hear it go by. I get “mighty”. I get “magnificent”. Some envoy said I was “imposing”, and I thought that was a sort of tax. So I thought, well, it’s a nice word, it’s going spare. I’ll give it to somebody.",
      replies: [
        { say: "It was yours, pretty one.", back: "You can’t... that’s MINE, you can’t just turn it ROUND! *She has actually looked behind her.* You’re not laughing. Why aren’t you laughing? ...Say it once more. Not loud. And then go away, I’ve got to go and hit something.", later: "I said it to the back of a shield. That thing you called me. I felt a right fool. Then I had another go, in case I’d been doing it wrong." },
        { say: "I’d hoped for “mighty”.", back: "You? You look like the man who reads out the will. *She gets you by the jaw and turns you to the light, as if there were a price on you.* Look at those lashes. What does a man want with those? I’ve got horses that’d kill for them." },
      ],
    },
    {
      id: "fengling_v_poet",
      after: "fengling_v_pretty",
      by: 0,
      ask: "Did nobody ever write you a poem?",
      line: "There was one. He’d come out for the wars. He got up in front of everybody at supper, forty verses, and I came in at the ninth. *She recites it like a casualty list.* “Her brow a gatehouse. Her tread the tramp of oxen.” OXEN! And he looked over at me, villain, to see if I was pleased.",
      replies: [
        { say: "What did you do to him?", back: "I PAID him! He’d worked at it! He’d found a rhyme for “catapult”! *She kicks the table leg.* And then I went and walked up and down by the horse lines, listening to my feet. And Bao comes up and says, “I’d have said two oxen, ma’am, at the most.”" },
        { say: "I know that tread. I listen for it.", back: "You what? *She looks down at her boots as if they’d spoken.* They’re only nailed. I was going to have some soft ones made, after him, so that I wouldn’t... Well. I’ll keep the nails in, then. If somebody’s LISTENING.", later: "Did you hear me coming? I put my feet down specially. There’s a cup come off the shelf." },
      ],
    },
    {
      id: "fengling_v_plaits",
      ask: "What can you do that nobody knows about?",
      line: "Plaits. *She says it very low.* The wagon women taught me. I can do fourteen sorts. And the night before a battle, they come. Nobody says a word about it. Great hairy lancers with their helmets off, sitting down one after another between my knees. I do beards as well. If you tell the Gold Crows I’ll deny it.",
      replies: [
        { say: "Do mine.", back: "Yours? It’s like silk, it’ll slide right out. It’d want the tight one. *She’s already got you by the scruff and put you down on the floor. It goes quiet. For somebody with fists like that, she’s got a touch like a bird walking.* Keep still. No rush. There’s nobody behind you tonight.", later: "You’ve washed it OUT! That was a nine-strand! *She shoves a stool at you with her foot.* Sit. I’m not having you go about like that." },
        { say: "What do they talk about?", back: "Their mums. Their teeth. One lad told me where he’d buried a pig. *She shrugs.* It’s because I’m behind them. You can say anything, if somebody’s got hold of your hair and you can’t see their face. I’d like to put the whole Upper Court through it, one at a time." },
      ],
    },
    {
      id: "fengling_v_onions",
      ask: "What is it that you shout, in a charge?",
      line: "ONIONS! *Outside, a horse falls over something.* Well, nobody can hear the words, can they? It’s just got to have a good open middle to it. Ma used to shout it off the tail of the cart, and you’d hear her in the next province. There’s a scholar at Qingyun who’s written a book about it. He thinks that it’s a god.",
      replies: [
        { say: "Didn’t you tell him?", back: "He came to ask me, with a little folding table! “And what are the attributes of the great Un-Yan, Majesty?” I said, he’s got layers. He wrote it DOWN! I said, he makes strong men weep. *She has to hold on to you.* There’s a temple, villain. They’ve put up a temple.", later: "I went to that temple. There was a lad in there asking the onion to make his dad better, so I put a copper in. And he’s UP! His dad’s up! I don’t know what to think." },
        { say: "What should I shout?", back: "Something you’d run at. From the belly. *She puts her palm on it, to feel.* Go on. ...“FENG LING”? *It takes her a while to get her face back in order.* No. No good. It’s all up in the nose, nobody’d hear that past the ditch. ...Do it again, though.", later: "I heard you. Up on the ridge yesterday, practising. The whole CAMP heard you. It carries a lot better than I said it did." },
      ],
    },
    {
      id: "fengling_v_goodbye",
      ask: "Why do you never say goodbye to me?",
      line: "Nobody does, here. It’s worse luck than whistling. You lend them something. A comb, a bootlace, it doesn’t matter what, and you say, “I’ll want that back.” And then they’ve got to come, haven’t they? *She’s rubbing at a spot on the table.* There’s a lad called Yu who’s had my good needle for nine years.",
      replies: [
        { say: "Will he bring it back?", back: "He’s late, that’s all. *She’s quite calm about it.* I saw him go down. I know where he’s put. But he was always careful with other people’s things. He’ll have it stuck in his collar, where he won’t lose it. I bought another one, and I call it the spare." },
        { say: "What have you lent me?", back: "You’ve never NOTICED? *Her eyebrows have gone right up.* With all that brain! You can see a thread on a man’s neck at forty paces! No. I’m not telling you. You go home, and have a think, and turn your pockets out." },
      ],
    },
    {
      id: "fengling_v_glove",
      after: "fengling_v_goodbye",
      by: 1,
      ask: "It’s a glove. Your left one.",
      line: "TOOK you long enough! That’s from the first day. You’d said your piece, and you got up to go, and I thought, that’s him dead by Thursday. So I put it up your sleeve while you were looking for the way out. *She holds up her left hand, and wiggles the fingers.* I’ve been cold on this side ever since.",
      replies: [
        { say: "Here. You can have it back.", back: "DON’T you... *She’s right up against the canvas with both hands in the air, as if you’d pulled out a snake.* Put it AWAY! D’you want to drop down dead on the step? You give that back when you’re ninety and you can’t go anywhere. And then I’ll put it on.", later: "Have you got it on you? The glove. Just show me the thumb. ...Good. That’s all. What are we eating?" },
        { say: "Then you should have something of mine.", back: "I’ve GOT something of yours. *She’s very smug. It lasts about as long as it takes to pull her boot off.* There. I pinched it the first week. “Two shirts, one sash, mind the cuffs.” It’s your washing list. I thought that it was a poem till I’d spelt it out.", later: "I can do your washing list with no finger now. Straight through. “Two shirts, one sash, mind the cuffs.” I like how it ends." },
      ],
    },
    {
      id: "fengling_v_count",
      night: true,
      ask: "Did you know you give orders in your sleep?",
      line: "I do NOT. *A pause, and then one eye comes round to you.* What did I say? Was it the bridge? Bao’s never told me. He’s gone a funny colour, some mornings. Oh, gods. Tell me that it wasn’t the one about the ducks.",
      replies: [
        { say: "You put me in charge of the left flank.", back: "Did I? *She has a think about which flank that would be, and then, slowly, she starts to grin.* Well, that’s a very exposed position. I’d not trust it to just anybody. How did you do? ...You can have it tonight as well." },
        { say: "You said, “That’s him in.”", back: "*For once there isn’t a joke.* I do the count, you know. In my head. Every tent, all down the lines, I can’t go off till they’re in. *She gets her cold feet up against your legs, and looks at the roof.* That’s you, that is. That’s me getting to the end.", later: "I went off like a lamb. I got to the end of the count, and there you were, snoring. You DO. Like a very small saw." },
      ],
    },
  ],
  favours: [
    {
      id: "fengling_vf_mother",
      title: "The mother’s chair",
      glyph: "母",
      ask: "What are you measuring yourself for?",
      asked: "“Nothing! It’s a siege thing.” She’s got a knotted string round her own chest, and has run out of string.\n\nThere’s a corporal in the scouts called Magpie. She was left at the gate in a turnip sack the first winter, two years old or so, and was brought up by whoever was nearest. Now she’s marrying a clerk from Qingyun. And at a wedding, it turns out, they put out two chairs. “One’s for his mother,” says Feng Ling. “She’s a magistrate’s widow. She’s got a CROWN, for best. And the other one’s just going to stand there. So Magpie comes in here, and she stands on one leg, and she says to me...” She can’t do that bit. She has another go at the string. “I’ve only got armour,” she says. “What do you WEAR, villain?”",
      answers: [
        { label: "“A bigger crown than hers.”", tone: "demon", reply: "“How big’s hers?” “Does it matter?” You watch that go in. Feng Ling holds her hands out on either side of her head, and then a bit further, until she’s knocked the lamp over. “With bits that swing,” she says. “And red stones. And I’ll come in LAST.” She thinks about it. “It’s not very nice, is it? At a wedding.” “No.” “No,” she agrees, deeply contented, and she sends a boy to Qingyun to find out how wide the door is." },
        { label: "“Something she can’t miss.”", tone: "righteous", reply: "“She’s blind as a boot,” says Feng Ling. “She’ll be watching her feet, the whole way up. But there’s a bit where she’s got to turn round, with the tea, and it’s only her and the chair.” She sits down on a drum, so as to see it better. She tries her hands on her knees, and then folded. “Red,” she says, rather gruff. “If it’s red enough, she’ll not have to look for it. She’ll just know where to go.”" },
        { label: "“Big sleeves. For the ham.”", tone: "neutral", reply: "“What ham?” “There’ll be little cakes,” you tell her. “There’ll be one each.” She’s appalled. “Magpie can’t get wed on a CAKE! She never eats when she’s nervous, she’ll be flat on her back by the second bow!” Her eyes go down to her wrists. She’s seeing sleeves there, right down to the floor. “You could get a whole leg up one of those,” Feng Ling says slowly, “if you kept your hands folded.” She folds them, to see. For a moment she looks remarkably like a lady." },
      ],
      needs: [
        { kind: "resource", key: "copper_ore", qty: 12, use: "The crown’s copper, gilded. Nobody’s to know" },
        { kind: "resource", key: "cinnabar_ore", qty: 8, use: "Red. All the red there is" },
        { kind: "resource", key: "boar_tusk", qty: 4, use: "Hairpins. The ordinary ones just bend" },
      ],
      bring: "Get her into it",
      made: [
        "The widow’s in her chair already when the doors open, and she has on the good crown. It’s got a pearl in it. She looks very well.\n\nThen the drums stop. What comes in under the lintel has to come in sideways. It’s gold and green and red, it’s as wide as a cart, and it has fringes; and beneath it, in scarlet, with dragons all down her sleeves and shoulders that you could stand a lamp on, comes Feng Ling, extremely slowly, because if she nods she’ll go over. There’s no sound but the beads. She lowers herself. She folds her hands. The widow looks up, and up. “Is that for every DAY?” she says faintly. And from behind the bride’s veil, quite distinctly, there comes a snort.",
        "There are two chairs at the top of the hall in Qingyun, and there’s somebody in both. She’s scarlet to the floor. She has gold dragons down her sleeves, a phoenix up the middle on black, and a great shivering crown of red stones that you could find in a fog. She hasn’t moved since dawn. She doesn’t dare to.\n\nMagpie comes up the carpet, counting her steps. She gets to the place where you turn round. She has the cup in both hands, and she screws up her eyes to look for the chair, as she must have done in every doorway since she was two. And then she stops screwing them up. It takes up the whole end of the room. “You came as a BONFIRE,” says Magpie, and the tea goes everywhere.",
        "She sits at the top of the hall in Qingyun like something on an altar. Scarlet and black, a phoenix in gold thread, a crown that rings when she breathes. Her hands are folded in front of her. They’ve been folded for two hours. “Such composure,” murmurs the magistrate’s widow, who’d been told to expect a bandit.\n\nThe bride comes up with the tea. She’s as white as paper, and swaying, though you’d have to know her to see it. One vast sleeve goes out, very stately, to draw her close. Something passes across underneath. Magpie’s head goes down on the War-Queen’s shoulder, and stays there. “She feels it so deeply,” whispers the widow. “Mm,” says Feng Ling, without moving her lips. There’s a strong smell of ham.",
      ],
      thanks: [
        { label: "“You look like somebody’s mother.”", tone: "righteous", reply: "She can’t look down, it’d fall off. So she looks straight ahead over all the tables with her chin up, as she’d sit out a charge, and her eyes fill up, and run over, and she can’t wipe them either, because of the sleeves. “DO something,” says the War-Queen, through her teeth. You do it with your cuff. “She said, ‘Ma, mind the step,’” says Feng Ling. “When we came in. She never noticed she’d said it. Don’t you tell her. She’ll stop.”" },
        { label: "“Can you get up again?”", tone: "neutral", reply: "“No,” says Feng Ling out of the corner of her mouth. “I’ve been stuck since the second toast.” It weighs as much as a pony. You get a hand under each of her arms, and count three, and she comes up with a noise like a dropped tray of spoons. The whole hall turns to look. “The War-Queen,” you tell them, “will dance.” “The War-Queen WHAT?” But the drummer’s one of hers. They clear the floor. They have to clear rather more of it than usual." },
        { label: "“Keep it on. For later.”", tone: "demon", reply: "“I can’t, it takes two people and a...” Up by her ear one bead begins to tick against another, very fast. She puts up a hand to stop it. “It’s got nineteen hooks,” says Feng Ling. “It’s got a belt BEHIND the belt.” “I’ve taken fortresses.” “You’re at a WEDDING,” hisses the mother of the bride. “There’s a magistrate’s widow!” The magistrate’s widow, who’s sitting quite close, looks into her cup. “Mine had twenty-two,” she remarks. “It can be done.”" },
      ],
      look: "court",
    },
    {
      id: "fengling_vf_bath",
      title: "A bath with room in it",
      glyph: "浴",
      ask: "Why are there knees sticking out of that trough?",
      asked: "“Because I’m in it,” says Feng Ling. It’s the horse trough behind the farrier’s. She has rigged up a blanket, for manners. Breakfast is drinking out of the other end.\n\n“There isn’t a tub in the Wastes that goes past my ribs,” she says. Her teeth are knocking together. “You do the top. Then you stand up and do the bottom, and by then the top’s got cold. They’ve one at the Upper Court you can FLOAT in, I’ve heard. With your ears under.” She scoops up a handful, and there are oats in it. “I’ve never had my ears under. You’d not hear a thing down there, would you? You’d not hear anybody wanting you.”",
      answers: [
        { label: "“It should hold two. I’ve thought about it.”", tone: "demon", reply: "“HAVE you?” The knees go down, and the rest of her comes up a bit, with the blanket. “How much have you thought about it?” You tell her: how deep, where you’d sit, who gets the end out of the wind. She’s stopped shivering. “There’s that old oil cauldron up on the siege gate,” she says slowly. “You’d get an ox in that.” She looks you over. “Or a man, if he kept his elbows in.” Breakfast lifts his dripping nose, and gives you both a long, long look." },
        { label: "“You want it up a ladder.”", tone: "righteous", reply: "“They’d still find me. They’d find me down a WELL.” But there’s a ledge, over the forges, with nothing on it but warm stone. You’ve seen it. You’d need a ladder to get there, and somebody could pull the ladder up. Feng Ling stares at you with the drops running off her chin. “Pull it UP,” she repeats. It’s plain that in eighteen years of ladders she’s never once thought of that. “And what if they shout for me?” “Ears,” you say." },
        { label: "“I’ll want the oil cauldron, and a plug.”", tone: "neutral", reply: "“The one off the GATE?” She nearly stands up, and remembers. “That’s been tipped on four armies!” “Then it’s owed some peace and quiet.” You mark it out in the yard with a stick while she shouts orders from the trough: deeper, and something for your back, and somewhere to put a pie. All the farriers join in. One of them’s wondering about fishes. “No FISHES,” says the trough. There’s a slosh while it thinks. “One,” it says." },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 6, use: "A seat. You can’t sit on a cauldron’s bottom" },
        { kind: "resource", key: "mist_mint", qty: 15, use: "To float in it. It still smells of siege" },
        { kind: "resource", key: "cave_sulphur", qty: 5, use: "For the knees, says Auntie Rong. It stinks" },
      ],
      bring: "Light the fire under it",
      made: [
        "It takes two days to get the oil out, and nine men to get it down off the gate. By the time that there’s steam coming off it, it’s dark, and all nine of them have remembered something they had to do elsewhere.\n\n“You first,” says Feng Ling. “In case it’s still cross.” You get in. There are two seats, planed smooth. Then there’s a splash that puts half of the fire out; and out of the steam comes a noise you’ve never heard her make, very long, and going slowly downhill, like some enormous door being shut. It smells of mint, and a little of sieges. A foot finds your ribs, and stays there. “Shove up,” she says, a good while later. There’s any amount of room. You shove up.",
        "It takes nine men, a crane and a mule to get it on to the ledge, and you’ve sworn them all to silence, and the mule twice.\n\nShe pulls the ladder up herself. She does it hand over hand, looking down through the gap, like somebody landing a tremendous fish. After that there’s only the sky, and steam, and the old cauldron muttering to itself. You sit on the warm stone with your back against it, looking out over the valley, on guard. “Oh,” you hear. “Oh, you BEAUTY.” There’s a gulp, and then nothing at all. Far below a bugle goes. “Ma’am?” they’re calling, all down the lines. “Ma’am?” A wet hand comes over the rim, and feels about until it’s found the top of your head.",
        "They put it up behind the farrier’s, inside a wall of shields. It’s got a seat, a plug, and a shelf for a pie. It has a step, with NO SPEARS on it. It has one fish, carved out of a turnip, which floats on its side.\n\nShe goes in behind the shields with a scrubbing brush, and a face like a woman on her way to be hanged. There’s a long gurgle. The farriers wait outside, with their caps off. “Well?” somebody calls. No answer. “Ma’am?” So you look over the top. There’s a sheet of steaming water with mint on it, and a great deal of loose red hair, going gently round. In the middle of that there’s a nose. The turnip sails by. You’d never known that a nose could look so happy.",
      ],
      thanks: [
        { label: "“Can you hear me?”", tone: "neutral", reply: "“WHAT?” says Feng Ling, coming up like a whale. “No! It’s WONDERFUL! I heard my own insides!” There’s water running out of both her ears. “It goes boom,” she tells you. “In there! Boom, boom, like Pang’s drum when he was three hills off. Has it been doing that the whole TIME?” She takes an enormous breath, to go down and listen to it again, and lets it all out, because she’s had a better idea. “Put your head in,” she says. “Put your HEAD in, villain, quick, it’s doing it now!”" },
        { label: "Make off with her clothes.", tone: "demon", reply: "You’ve gone about six paces. “Villain,” says a voice behind you, quite pleasantly. “I’ve got your boots.” You look down. You’d thought that the ground was cold. “I had them when you were seeing to the fire.” There’s a contented slosh. “You don’t get twelve banners,” the War-Queen tells the evening, “by lying in the bath with your eyes shut.” So you negotiate. It takes the best part of an hour. The terms are shocking, and the water’s still warm." },
        { label: "“Stay in till you’re wrinkled.”", tone: "righteous", reply: "“Is that ALLOWED?” She keeps taking her fingers out, to see how they’re getting on. The captains come looking for her, and Bao heads them off. She’s in a meeting, he says. “Who with?” “With herself, sir. It’s overrunning.” When she does come out the stars are up, and she’s as pink as a prawn, and so loose in the joints that she walks straight past her own tent. “Look at that!” says Feng Ling, and holds both her hands up to the lantern, with pride. “I’m a PRUNE.”" },
      ],
    },
    {
      id: "fengling_vf_cricket",
      title: "A house for Bao’s cricket",
      glyph: "蛩",
      ask: "What are you listening for?",
      asked: "“Shh!” She’s got her ear against the canvas. It’s the wall of her tent, and it’s the wall of Bao’s on the other side. There’s nothing to hear. “That’s just it,” says Feng Ling.\n\nHe keeps a cricket. He’s had one every year that she’s known him. It lives in his spare helmet, and he gives it lettuce, and he thinks nobody knows. “A standard-bearer!” she whispers. “With a chest like a barrel! It goes all night. Zip, zip. Eighteen years I’ve gone to sleep to that bloody insect, and I’ve never said. He’d DIE.” She has still got her hand flat on the cloth. “It’s turned cold, and it’s stopped. And he’s polishing. I can hear him, villain. He’s done that pole three times.”",
      answers: [
        { label: "“Tell him that you like it.”", tone: "righteous", reply: "“TELL him?” You’d think you had asked her to walk in on him in the bath. “Eighteen years! What do I say, ‘By the way’?” She goes up and down. She comes back. “You do that,” she says accusingly. “You just thank people. Out loud, with them standing there. I’ve seen you.” She squares up to the tent pole, and salutes. “Bao,” she tells it. “About your lodger.” The pole takes it very well. She has another six goes before she’s satisfied." },
        { label: "“Enlist it. Then it’s owed a billet.”", tone: "neutral", reply: "Her mouth comes open. “On the strength,” says Feng Ling. “With a NUMBER.” “And rations.” “It’s a MUSICIAN!” She’s scrabbling under the maps for the muster roll. “He can’t say no! It’s regulations! He’d have to SIGN for it!” She fills it in herself, with a blot for every word. Under “height” she has to come and ask you. When she gets to “next of kin” she doesn’t ask. She puts “Bao”, and gives it a bit of a flourish." },
        { label: "“Burgle him. Leave it by his pillow.”", tone: "demon", reply: "“In and out,” says Feng Ling. Her eyes are glittering. “Under the back.” It’s years since she burgled anybody. People will keep giving her things. She draws it for you on the table, in wine: his cot, his boots, the rope that squeaks. “And not a word, after. Not ever. He’ll wake up, and he’ll think that it was...” She stops, with her finger in the wine, wondering who he’d think it was. “Who’s he GOT?” she says. Then she draws the pillow in, very carefully, with a tassel." },
      ],
      needs: [
        { kind: "resource", key: "wutong_wood", qty: 2, use: "They make zithers from it. He’ll want the tone" },
        { kind: "resource", key: "fog_hare_fur", qty: 3, use: "A carpet. A very small one" },
        { kind: "resource", key: "glowcap", qty: 5, use: "A fire that he can’t fall into" },
      ],
      bring: "Show her the little house",
      made: [
        "It’s the size of a fist: wutong wood, turned as thin as an eggshell, and pierced all over to let the music out. There’s hare’s fur on the floor. There’s a glowcap for a hearth. Feng Ling carries it round in both hands, plants herself in front of Bao, and forgets every word.\n\n“You’ve got a cricket,” she says. He goes as red as the banner. He looks at the helmet, and he looks at his boots. “I can explain, ma’am,” says Bao. “I LIKE him!” shouts Feng Ling, since it was that or not at all. “I’ve always liked him! I can’t get to sleep without him! So THERE!” And she shoves the house at his chest. It’s very quiet in the tent. Then in the straw, down in the spare helmet, somebody tries out one leg.",
        "“Standard-Bearer!” Bao comes to attention, and is handed a paper. He reads it a long way off, as he does. *One musician, black. Legs, six, all sound. Attached to: Bao.* Something happens to his moustache. “It says ‘quarters’ here, ma’am,” he says presently.\n\nSo she gives him the quarters. They’re the size of a fist, in wutong wood, pierced like lace, with hare’s fur on the floor and a glowcap burning in the corner. He turns them round and round in those great hands. He goes down on one knee by his spare helmet, and there’s some whispering. “He’d like to know if it’s boots off, ma’am,” says Bao. Nobody can answer him. And then from inside the little house, rather cracked, and only the once: zip.",
        "You go in on your stomachs, at second watch. The rope squeaks. You lie there with your noses in the carpet until the snoring starts again. And then, on the pillow, beside that big grey moustache, she sets it down: a house as large as a fist, wutong wood, pierced like lace, hare’s fur on the floor, a glowcap for a hearth. The cricket goes in off the palm of her hand. She’s holding her breath so hard that she’s purple.\n\nYou’ve only just got back when the snoring stops. The cot creaks. There’s a long quiet, with a man sitting up in it. “Well, now,” says Bao’s voice, very low. “And who’s been looking after you?” Zip, says somebody, a bit rusty. Zip, zip. Feng Ling’s flat on the floor with both fists in her mouth.",
      ],
      thanks: [
        { label: "“Now go to sleep.”", tone: "neutral", reply: "“I can’t! I’m too pleased!” She lies down on the tiger to listen, with her boots on. Zip, zip, goes the other side of the cloth. “He’s a bit sharp,” she says critically. “There was a lovely one the year we took the... it had a sort of a...” You wait to hear which year. She’s got one arm flung out, and her mouth’s come open. The cricket carries on by itself. After a while, next door, you hear somebody put down a polishing rag." },
        { label: "“What does Bao go to sleep to?”", tone: "righteous", reply: "She’s never thought. “Me, I suppose,” says Feng Ling. “I’ve only ever been the other side of that.” She looks at the canvas, for quite a time. “I sing,” she says, with dawning horror. “I talk to the HORSE. He’s never said!” She reaches out and raps on the tent pole, twice, rather shyly. There’s a pause. Then two raps come back, so quick and so easy that he might have been waiting eighteen years to be asked." },
        { label: "“All it needs is a bass.”", tone: "demon", reply: "“I’ll give it a bass!” She starts on the one about the goose, in a whisper like gravel going down a chute. The cricket comes in on the beat. It doesn’t miss once. It even waits for the ladder. “It KNOWS it!” breathes Feng Ling. “He’s only had it since the summer. Who’s been teaching it my...” She stops. Both of you look at the canvas. And from behind it, in the fourth verse, deep, and mortified, and perfectly in tune, there comes the bass." },
      ],
    },
  ],
  enough: [
    "That’s me emptied out, pretty one. There’s nothing left in there but swearing. Come and hit something with me.",
    "You’ve had every story I’ve got. I’ll have to go out and get wounded. Let’s DO something.",
    "That’s enough jaw. My tongue’s tired, and nothing else is. What shall we go and break?",
  ],
  bye: [
    "Here, hang on to this button for me. No reason. I’ll want it back.",
    "Take my scarf. I’m not being nice, I’m lending it. I’ll need it Thursday.",
    "You owe me half a pie, so you’ll have to come again. That’s the law.",
    "That’s my good knife in your belt. Don’t look at it. Just fetch it home.",
    "Go on, hop it! And mind the... no, I’m not saying it. Take this hat.",
  ],
};
