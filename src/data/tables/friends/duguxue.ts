import type { FriendWords } from "./types";

/** Dugu Xue: fast, blunt, loud laugh, “By the Tomb”. She has a school to run now, students she worries about, and a plum tree. */
export const FRIEND_DUGUXUE: FriendWords = {
  id: "duguxue",
  game: "draughts",
  pick: `Draughts. You’re not allowed to walk away from a fight in this one. It’s the RULE. Who invented it?`,
  plays: {
    pitch: {
      in: [`In. Good wrist. Do that at my head sometime.`, `Two! You didn’t even swear at it first.`, `Straight down its throat. Ha!`],
      inHers: [`Two. I wasn’t looking. I was. I was looking.`, `In! It knew better than to move.`, `Down it goes. Who’s next?`],
      ear: [`Through the EAR? With that elbow? By the Tomb!`, `Three. I’d hang that arrow on a wall.`, `You threaded it! I’m angry! Do another!`],
      earHers: [`Ear! Three! That’s a stab, that is, that’s a proper stab!`, `HA! Little gap, big arrow. Story of my life.`, `Three. Frame the pot.`],
      miss: [`You missed. The pot’s laughing. I’ll hit it for you.`, `Low. You dropped your shoulder. You always do when you’re hungry.`, `That’s the wall, Sovereign. I know him. He’s not in this.`],
      missHers: [`It DODGED. You saw that.`, `Floor. Fine. I never liked that board.`, `Missed. Don’t look at me. Look at something else.`],
      plan: [`It’s moved again. Good. I hate a thing that just stands there.`, `Three through the ear, or two down the middle. I’d do the ear with my eyes shut.`, `Stop aiming. You’ve aimed enough. It’s a pot. Throw!`],
    },
    draughts: {
      take: [`Ow. Good. Do that again.`, `You got one! Look at you, all teeth.`, `Jumped clean over him. He never saw your feet.`],
      takeHers: [`Got you. That was a nice little man. Was.`, `Over the top! Next!`, `Off the board. Go and sit with the others.`],
      chain: [`Two in one go? That’s my trick! That’s MINE!`, `You kept going! You didn’t stop to look at it! I taught you that!`],
      chainHers: [`One. And two. And where are YOU off to?`, `Hop, hop! I could do this all day. Set up more.`],
      crown: [`You’re crowned. Now he goes backwards. Now he’s a problem.`, `Big hat. Bigger target.`],
      crownHers: [`Crowned! He can retreat now. He won’t. But he CAN.`, `Look at my lad in his hat! He started from nothing, that one.`],
      plan: [`You’ve got to jump if there’s a jump. So I don’t chase you. I just stand where it’ll hurt.`, `Sides of the board. Nobody can jump you with your back to a wall. Found that out young.`, `Keep somebody home on your last row. No gap, no crown. I never do it. You should.`],
    },
  },
  claims: {
    day: [
      { line: `I win, so I want your sleeve. The left one. My sword rag’s worn through, and that’s good cloth, and it’s been on you. Hold your arm out. I’m very accurate.`, pay: ["Not the good robe!", "Take the arm with it"], back: `*One flick, and you’re half a robe lighter.* Lovely. Soft. I’ll do the blade with that every night. Stop looking at it like that. You’ve got another one.` },
      { line: `My prize. You take my sword for a walk. Round the yard, once, both hands, slow. Nobody’s carried it but me since it was made. Don’t talk to it. It’s shy.`, pay: ["I’d be honoured", "What if it bites?"], back: `*She doesn’t blink till you’re back.* You held it off the ground on the corners. I didn’t tell you to do that. Give it here. …Go round again, if you want.` },
    ],
    night: [
      { line: `Mine! Hands flat on the table. *She flips a card up between them: herself, on a rumpled bed, looking up as if she’d heard you come in.* That’s me. Look all you like. Move a finger and you’ve lost twice.`, pay: ["My hands aren’t moving", "Then I’ve lost twice"], back: `HA. Look at your knuckles. *She leans in until her hair’s on your wrist.* I didn’t say anything about me moving, did I? Read the rules.` },
      { line: `I win, so you get one. That’s how I like it. *She slides a card over, face up, and for once she’s looking at the wall.* It’s the one where I’m smiling. Don’t say anything about the smile.`, pay: ["It’s a very good smile", "What were you thinking of?"], back: `I said DON’T. *It’s there again, the same one, getting away from her.* The painter said, “Think of somebody.” So. That’s your doing. Come round this side of the table.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "duguxue_g_door",
        about: ["fengling", "yanming"],
        line: `Feng Ling sent me a present. It’s a door. No house, just the door, oak, in a frame, standing up in my yard. The note says “Kick it whenever.” Yan Ming did the hinges. Swings both ways.`,
        replies: [
          { say: "Have you kicked it?", back: `Broke a toe. So I leaned on it, and it opened. There’s no lock on it, Sovereign. She had it made with no lock. *She rubs her nose hard on her wrist.* Great soft idiot of a woman.`, later: `My lot queue up for that door now. Through it, round, through it again. Biggest one goes last and holds it for the others. Nobody told him to.` },
          { say: "What will you send her back?", back: `A window. She’s always looking for a way out of a council. I’ll have it put on a cart, with a cushion under it.` },
        ],
      },
      {
        id: "duguxue_g_cough",
        about: ["yanming"],
        when: { arc: "b_temper_and_edge" },
        line: `I go down to Yan Ming’s in the evenings, and I need a reason. I’ve used up the edge. I’ve used up the grip, and the damp. Yesterday I said the sword had a cough. She put her ear on it. She said, “Breathe in.”`,
        replies: [
          { say: "Try “I missed you”", back: `You can just SAY that? To her face? With nothing in your hands? *She’s gone quite pale.* That’s walking in with your guard on the floor. …How do you stand, while you’re doing it?`, later: `I said it. “I missed you.” Yan Ming dropped a whole tray of nails. Then she said, “You were here LAST NIGHT, you daft cat.” It was good.` },
          { say: "What was the diagnosis?", back: `Overwork. She prescribed a stool by the fire and a pie. For the sword! I ate the pie on its behalf. It’s feeling a lot better.` },
        ],
      },
      {
        id: "duguxue_g_goose",
        about: ["moqing"],
        when: { arc: "b_under_the_blindfold" },
        line: `I got that blindfold off him, and now Mo Qing keeps asking me what things are. Yesterday he pointed at a goose. Seven hundred years of stars, and nobody’d mentioned geese! I told him it was a swan with a temper.`,
        replies: [
          { say: "Did he believe you?", back: `He bowed to it. It bit him. He said, “How very unlike the constellation,” and he bowed AGAIN. By the Tomb, I respect that man. I’d have hit it with a bench.`, later: `The goose follows Mo Qing about now. Up the stairs and everything. He says it’s got a fine sense of direction. I’m jealous of a goose. That’s new.` },
          { say: "What else has he asked you?", back: `What colour my scar is. People always ask how I got it. I’d never looked. I had to go and find a mirror. It’s PINK. I was hoping for something grim.` },
        ],
      },
      {
        id: "duguxue_g_hedges",
        about: ["shenyi"],
        when: { office: { id: "justice", by: "duguxue" } },
        line: `You gave me the justice seal, so Shen Yi lent me her law books. Nine volumes. Volume four’s all hedges. I said, who’d fight about a hedge? She gave me a look. Everybody, Sovereign. I’ve had three this week.`,
        replies: [
          { say: "How do you rule on a hedge?", back: `I make them both dig it up. One spade, turn about. By midday they’re moaning about me instead of each other, and then somebody’s wife brings plums. Case closed.`, later: `Shen Yi came to watch me do a hedge. She wrote down every word. There were four words. She’s put it in as volume ten.` },
          { say: "You read all nine?", back: `Two and a bit. I’m stuck on “whereas”. She says to skip it. I can’t skip it. It’s been standing there on the page since the new moon, LOOKING at me.` },
        ],
      },
      {
        id: "duguxue_g_left",
        about: ["qinshuang"],
        line: `Qin Shuang shouts where she’s going to hit you. “LEFT!” And it’s left. For a month I thought it was the cleverest trick I’d ever seen. It’s not a trick. She thinks it’s rude not to. And I STILL can’t block it.`,
        replies: [
          { say: "Ask her to stop shouting", back: `I did. She went quiet. Quiet, Sovereign, with her lips moving. I’ve been in caves with things that had no eyes, and I was never so frightened. I begged her to start again.` },
          { say: "Then shout something back", back: `Shout WHAT? *She thinks about it, very hard.* …“NO!” By the Tomb. That’s good. That’s really good. Can I have that?`, later: `We both shout now. LEFT! NO! RIGHT! NO! You can hear us down in the valley. A farmer came up yesterday to ask if we were selling a cow.` },
        ],
      },
      {
        id: "duguxue_g_n_weather",
        night: true,
        about: ["chilian"],
        line: `I asked Chi Lian how you flirt. She said: look at his mouth, think of something filthy, and then talk about the weather. *She looks at your mouth. She goes on looking at it.* …Wind’s in the east.`,
        replies: [
          { say: "I’m in trouble, aren’t I?", back: `You’ve gone red! It WORKS! All those years I just hit the people I liked. *She comes round the table like a cat along a wall.* There’s a storm coming, {name}. That’s the filthy part. There isn’t any storm.`, later: `Looks like rain. *She’s looking at your mouth, and she’s got all night.* No, it doesn’t. I only wanted to see your ears do that again.` },
          { say: "Come and check it, then", back: `That’s better than anything she taught me! *She’s up, she’s got you by the front of the robe, and the shutters stay shut.* East. Yes. Very east. Now what do I say? Do I still have to say things?` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}’s yours! I was on the wall when the drums came in. Two of my students cheered. The third asked if anyone was hurt. I gave him the good sword for the day.`, replies: [{ say: "I’d have liked you there", back: `I’d have liked it too. But I had a class. Listen to me. A CLASS. I stayed home from a war to teach nine children where to put their feet.` }, { say: "What did the other two get?", back: `Extra footwork. They can cheer on one leg. By the Tomb, I’m turning into Gong. I heard myself say “hm”.` }] }],
      arrival: [{ line: `I met {who} at the gate. I said what I say to all of them: where do you want hitting? You learn a lot. Most people say “pardon?” That was a good answer, that one. I’m keeping it.`, replies: [{ say: "You could say hello first", back: `That WAS hello. *She’s honestly puzzled.* If I didn’t like the look of somebody, I’d be polite.` }, { say: "What was the answer?", back: `“Not in the hat.” Ha! No fear, and looks after the kit. Give me ten of those and you can have any wall you like.` }] }],
      wedding: [{ line: `You married {who}. I stood guard on the door, and nobody attacked. Not one person! So I went in and ate, and I cried at the cake. Very tall cake. Somebody took such a lot of trouble.`, replies: [{ say: "You looked wonderful there", back: `I looked like a sword in a curtain. But {who} fixed my collar, in the middle of all that, with everybody waiting. Just reached over and did it. I’d kill for that woman now. Tell her.` }, { say: "Did it make you sad?", back: `No. I checked. I pressed on it, like a bruise. There’s just a good warm place there, and it aches a bit when it’s funny. I think that’s allowed.` }] }],
      office: [{ line: `{who}’s got a seal of office. Heavy things. I picked one up once and threw it, to see. Went through a screen. So that’s what they’re for, I said. Nobody laughed. They were all behind the screen.`, replies: [{ say: "Good choice, do you think?", back: `Yes. Somebody who reads things twice. I only read things twice if they’re on fire.` }, { say: "Please don’t throw this one", back: `I’ve got my own bricks. *She looks shifty.* I’ve had a look at the balance, that’s all. It’d fly beautifully. I’m only telling you.` }] }],
      realm: [{ line: `{realm}! You went up in the night. I was asleep, and I had my sword out before I’d got my eyes open, and it was HUMMING. It never does that. It likes you better. We’ve had words.`, replies: [{ say: "Do you want to test it?", back: `Do I WANT to... *The chair’s already on its back.* Now. Outside. No, you finish that tea. I’ll wait. I’m good at waiting now. Are you done?` }, { say: "Can you still keep up?", back: `No. HA! No! Isn’t it marvellous? I’ve been out in front since I was eleven. There’s nobody to chase up there. Go on. Get further ahead.` }] }],
      shadow: [{ line: `Something came sniffing at one of our villages, and you went down yourself and dealt with it. And you didn’t knock on my window. It’s RIGHT there. It’s on your way. I leave it open.`, replies: [{ say: "It was over very quickly", back: `Then I’d have watched. I’d have sat on a roof and eaten an apple and shouted. You’ve no idea how good I’d be at it.` }, { say: "Next time I’ll knock", back: `Throw a stone. If I come out swinging, it’s only because I’m pleased. I’ve put my boots by the bed. Both facing out.` }] }],
      ruling: [{ line: `Heard you gave a ruling. I’m told there was shouting, and you just sat there till it ran out. How do you DO that? If somebody shouts at me, my arm goes off by itself.`, replies: [{ say: "I count their buttons", back: `*She’s delighted.* Buttons! And when you run out of buttons? …You start on the next man. Ha! That’s a drill. I’m teaching that.` }, { say: "They only want to be heard", back: `Hm. That’s old Gong all over. He’d roar, and I’d wait, and at the end of it there’d be soup. I never knew I was judging him.` }] }],
    },
    tables: {
      lost: [
        { line: `{who} beat you at {game}? And you SHOOK HANDS? I’d have gone straight back in through the window. Show me what happened. Use the cups. That one’s you.`, replies: [{ say: "Why am I the cracked one?", back: `Because it’s my favourite. Shut up. Here’s your mistake. You were nice, there, look, on the left.` }, { say: "I lost my nerve, I think", back: `No. You lost your temper. Your nerve’s fine, I’ve seen it, it’s disgusting. Breathe out next time.` }] },
        { line: `You lost at {game}. To {who}. I heard, and I went off and did two hundred cuts, and I don’t know why. It wasn’t even MY game.`, replies: [{ say: "That’s called sympathy", back: `Is it? Horrible. It’s all in the shoulders. How long does it go on for?` }, { say: "Did it help?", back: `It helped the firewood. *She pushes the biscuits at you, all of them.* There. I don’t know what else you do.` }] },
      ],
      won: [
        { line: `You beat {who} at {game}! I made the students cheer. One asked what {game} was. I said, “It’s war, but you keep your boots off the table.”`, replies: [{ say: "Do you, though?", back: `*She looks at her boots. They’re on the table.* This isn’t war. This is a visit.` }, { say: "I had a good teacher", back: `Me? I never taught you that! I only ever taught you to get up again. …Oh. HA. All right. I’ll take it.` }] },
        { line: `I heard about {game}. I heard {who} didn’t stand a chance. Good. Now you’re warm. I’ve been sitting here getting cold, waiting for somebody who’s just won something.`, replies: [{ say: "You want what I won?", back: `I want you COCKY. You drop your left when you’re cocky. I’ve been waiting all week for that left.` }, { say: "It was closer than they say", back: `Everything’s close. A hair’s close. You’re this side of the hair, so you eat. Pour.` }] },
      ],
    },
    views: {
      yanming: `I was fifteen. I walked in with a sword in four bits and I said, “Mend it.” She said, “Who’s hurt you?” I said nobody, and I put the bits down, and I stood there. She gave me a bun. Never asked again. She asks every day, though. It’s how she hands me things.`,
      tieshan: `Uncle Shan. I hit him for years. Every week. I never got past that door of a shield, and he never once hit back, and I thought he was slow. He’s not slow. He was letting me get it out. I worked that out in the bath. I went and sat on his foot.`,
      moqing: `He’s the only one I can’t surprise. Do you know how restful that is? I came through his roof once. He’d put a cushion down. He tells me terrible things about my star, and then he asks me if I’ve got a scarf. I’ve got four scarves now. They’re all from him.`,
      fengling: `She hugs you like she’s tackling a horse. First time, I nearly broke her arm. She said, “Ooh, good reflexes,” and did it AGAIN. She’s asked me to be her captain every spring since I was nineteen. If she ever stops asking, I’ll go up there and find out who’s hurt her.`,
      shenyi: `Best straight cut I ever saw. Like ruling a line. But she says “excuse me” first! I told her that’s a gift to the enemy. She said, “This one hopes they will use it.” She gives them a chance. With her sword already out. By the Tomb, that’s COLD. I love her.`,
      yanluo: `He sharpens, I sharpen. Same bench, first light. He told me once he says sorry to every one of them. Not out loud. I said what do you say it with? He showed me his hands. I’ve let him use my good stone since. Nobody uses my good stone.`,
      qinshuang: `She’s twenty-one and she’s never been scared of anything in her life except moths. She called me “sister” the day we met, halfway through trying to cut my head off. I had to go and stand behind the Arena. Then I came back out, and I let her win one. DON’T tell her.`,
      luchen: `You knock him down and he says, “Thank you!” I thought he was being funny. He MEANT it. I’ve knocked him down sixty times to find out where it stops. It doesn’t. I had him in to teach my first-years how to fall over. Now the whole yard’s full of polite children, lying down.`,
    },
  },
  pastime: {
    kind: "spar",
    title: "Guard Up",
    place: "Behind the Arena, straw down",
    start: [
      `Four blows. I come at you, you turn them. That’s all. No clever stuff. I’ve used the wooden one. It still hurts.`,
      `Stand there. I’m going to hit you four times, and you’re going to stop me. If you hit back I’ll be insulted. And pleased.`,
      `Up! Feet apart. I show my students this one. They’re nine. They’re better than you. Prove me wrong.`,
    ],
    mid: [
      `Not early! Let it come to you.`,
      `Watch my hip, not the sword. The sword tells lies.`,
      `HA! That rang. Did you hear that ring?`,
      `You blinked. I saw. Next one’s faster.`,
      `Now. Not before, not after. NOW.`,
    ],
    splendid: [
      `You turned them! Look at my hand, it’s buzzing! Nobody’s made my hand buzz since the thaw. I could eat a horse. Come on, there’s eggs.`,
      `By the Tomb. That last one, you weren’t even trying. You just weren’t where it hurt. *She sits down flat in the sand, beaming.* That took me nineteen years.`,
      `Clean, clean, clean. I’d put you on a gate. I’d put you on MY gate, and go to bed.`,
    ],
    fair: [
      `Good enough to live. That’s a real mark, that is. In my clan it was the only one.`,
      `You got the ones that mattered. The other’s going to be purple by supper. Let me see. Oh, that’s a beauty. Leave your collar open.`,
      `Not bad. You think too long on the slow ones. Fast, you’re fine. Stop being polite to a stick.`,
    ],
    poor: [
      `Oh, I got you EVERYWHERE. *She’s crouched beside you, poking your ribs one at a time.* That hurt? That? Good, nothing’s broken. Have half my apple.`,
      `Your head’s somewhere else this morning. Mine used to be. I got hit a lot, and nobody asked why. So. Why?`,
    ],
    talks: [
      {
        id: "duguxue_p_block",
        line: `There’s a girl in my class. Won’t hit. Nine weeks. She’ll block all day long, nothing gets past her, and then you say “now you”, and she puts her sword down very carefully and looks at her shoes. In the Tomb that’d be... well. I don’t know what to do with her.`,
        replies: [
          { say: "Let her block", back: `Just that? For good? *She turns the wooden sword over.* A whole school for not hitting people. …I did carve “nobody dies” over the first stone. I suppose this is what it looks like when somebody believes it.`, later: `That girl who won’t hit. A big lad went for a small one, and she was just THERE. Tock. Tock. Till he got tired and said sorry. Never touched him.` },
          { say: "Ask her why", back: `I did. I sat down on the floor to do it, like you do. She said, “You all look so surprised.” When we’re hit. That’s it. That’s her reason. I’ve been looking at people’s faces ever since. She’s RIGHT.` },
        ],
      },
      {
        id: "duguxue_p_plum",
        line: `I planted a tree. By the school wall. It’s a plum. One of those little idiots is going to climb up after one and come off it, I know they are, so I’ve put straw all round it. Then I looked at it. It’s a stick, Sovereign. It’ll be six years till there’s a plum.`,
        replies: [
          { say: "You’re planning six years on", back: `Yes. *It catches up with her.* …Yes. I am. I’ve never had six years. I’ve had “till dark”. Once I had “till the snow goes”. I bought a WATERING CAN.`, later: `My stick’s got a leaf. One. I’ve told the students nobody’s to breathe near it. They’ve given it a name. I’m not telling you. It’s your name.` },
          { say: "Change the straw each autumn", back: `You have to CHANGE it? *She takes out a scrap of paper and writes it down with her tongue between her teeth.* “Straw.” There. I’ve got a list now. It’s got one thing on it. It’s a start.` },
        ],
      },
      {
        id: "duguxue_p_bowls",
        line: `When I was fourteen I washed up at an inn in Red Sand, and I broke a lot of bowls. A lot. I’ve been putting money by. Last month I sent them ninety bowls on a cart. I didn’t say who from. I just put “Sorry about the noise”.`,
        replies: [
          { say: "Have they written back?", back: `Not a word. Maybe it’s all new people. Maybe she’s dead, the wife. *She scrubs at a mark on the wooden sword that isn’t there.* I packed them in hay. I did it properly. I didn’t break one.`, later: `I got a parcel from Red Sand. It’s a bowl. MY bowl, the first one, glued. There’s a note. “This makes ninety-one, dear.” Look at that glue!` },
          { say: "I’d have signed it", back: `I started to. Then I thought, what if they remember? Then I thought, what if they DON’T? I stood there with the brush till it dried. It’s easier fighting people.` },
        ],
      },
    ],
  },
};
