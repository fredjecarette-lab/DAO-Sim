import type { WorkWords } from "./types";

// Demoness Chi Lian at work beside you: she came to supervise, and it got out of hand.
export const WORK_TALK_CHILIAN: WorkWords = {
  id: "chilian",
  threads: [
    {
      id: "chilian_thief",
      title: "The palace thief",
      parts: [
        {
          line: `Somebody’s stealing from me. Spoons. One a night, for nine nights, silver, off my own table. I haven’t told Hong, he’d have the floors up. I want to catch them MYSELF, boy. Who’d you suspect?`,
          replies: [
            { say: "A servant with debts.", back: `That’s what I’d think if I were sensible. Then why leave the gold one? Every night it’s lying there, right next to the gap. A thief with manners. I’m quite taken with him.` },
            { say: "One of your swans.", back: `*She stops dead.* They do like a shine. They ate a duke’s medals once. ...I’m going to have to follow a swan. Say nothing. If Hong asks, I’ve taken up nature.` },
            { say: "You. Sleepwalking.", back: `HA! *A long pause.* I tied a thread round my toe before bed, after you’d said that. No, I haven’t yet. I’m going to. Damn you.` },
          ],
        },
        {
          line: { by: 0, say: [`Not debts. I looked. The whole kitchen’s solvent, it’s disgusting. So I sat up in the dining hall last night, in the dark, behind a curtain, with a cushion. And the spoon went, boy! And I didn’t see a THING.`, `It isn’t the swan. I followed her for two hours. She went to the lower landing, she bit a fisherman, she came home. So I sat up in the dining hall behind a curtain, and the spoon went, boy! And I didn’t see a THING.`, `The thread held. It isn’t me. I was almost disappointed. So I sat up in the dining hall behind a curtain, and the spoon went, boy! And I didn’t see a THING.`] },
          replies: [
            { say: "You fell asleep.", back: `I rested my eyes! On a cushion! For a moment! *She chops at something viciously.* There was a blanket on me when I woke up. That’s what I can’t get over. He TUCKED ME IN.` },
            { say: "Someone who knows the room.", back: `Mm. And where the third floorboard squeaks. And that I kick my shoes off, because they’d been put side by side. *She’s frowning.* There’s only about four people alive who’d dare to touch my shoes.` },
            { say: "Leave him a note.", back: `A note! *Her eyes light up.* “Dear thief.” I’ve never had a pen-friend who robbed me. Well. I’ve had several, but they were dukes.` },
          ],
        },
        {
          line: `He wrote back. I’d put, “Why spoons?” I found it this morning under my plate, in awful spelling. “Becos they are for soop. Sorry. I will bring them bak.” What do I do with that, boy? I’ve gone and got fond of him.`,
          replies: [
            { say: "Follow the soup.", back: `The soup... *Slowly she puts everything down.* Soup. Nine spoons. Somebody’s got nine people somewhere and nothing for them to eat with. Oh, I AM stupid. I’ve been looking for a thief, and I should have been looking for a cook.` },
            { say: "Write “Keep them.”", back: `I did. This morning there was a tenth of a dumpling on the plate. Wrapped in a leaf. With my name on it, spelled wrong. I’ve had tribute from six sects, and I nearly couldn’t swallow it.` },
            { say: "Leave out ten bowls.", back: `Bowls! Yes! Ten bowls and a pot. *She’s halfway to the door, and comes back.* Good ones or bad ones? If they’re good ones he’ll be frightened. You’re right. The chipped ones. How did you know that?` },
          ],
        },
        {
          line: `It’s the lamp boy. Eight years old. There’s a landing down by the old kilns where the ore-boat orphans sleep, nine of them, and I didn’t know. I DIDN’T KNOW, boy. It’s MY Gorge. He’s been taking the leftovers down there in a hat.`,
          replies: [
            { say: "What have you done?", back: `Shouted. At the ceiling, mostly. Then I had the kiln-house roofed, and a cook put in who shouts louder than I do. I told them it was a punishment. The boy looked at me and said, “Is it?” and I had to go and look at a wall.` },
            { say: "He should have asked you.", back: `He did ask. He asked a guard and the guard laughed. That guard’s washing nine sets of clothes now. By hand. Every day. He’s got quite good at plaits.` },
            { say: "And the spoons?", back: `Back on the table, all of them, polished. And there was one extra. Wooden. He’d carved it. It’s got a wonky handle and it leaks. *She has it with her. It’s in her belt, like a dagger.* Nobody else is to use it.` },
          ],
        },
        {
          line: `He’s asked me what I do all day. The lamp boy. I said, “I rule.” He thought about it, and he said, “But what do you DO?” I haven’t got an answer, boy. I’ve been hitting this for an hour trying to think of one.`,
          replies: [
            { say: "You look after people.", back: `Badly! Nine children in a kiln! *She’s quiet for a few strokes.* I could get better at it. I got better at this. I was dreadful at this. ...That’s what I’ll tell him. “I practise.”` },
            { say: "You sit where they can find you.", back: `*Her hands stop.* My mother didn’t. That’s all it is, isn’t it? That’s the whole job. You sit there, looking bored, so that if anybody’s ever lost there’s something red to walk towards. *Rather hoarsely.* Pass me the big one. I want to hit something big.` },
            { say: "Bring him along tomorrow.", back: `Here? He’d touch everything. He’d ask you how old you are. *She’s already measuring something small against her own arm: a sleeve.* I’d have to find him some gloves. I mean someone would. I mean I’ve cut them out.` },
          ],
        },
      ],
    },
    {
      id: "chilian_letter",
      title: "The unanswered letter",
      parts: [
        {
          line: `I had a letter this morning from a man I ruined. Eighty years ago. He wants to thank me. I’ve been carrying it about since breakfast, and I can’t tell if it’s poisoned.`,
          replies: [
            { say: "What did you do to him?", back: `I took his house, his boats and his name, in one afternoon, over cards. He’d wagered his wife’s dowry. I didn’t think he’d the right to. She got it back. The dowry. I never told him that part.` },
            { say: "Read it to me.", back: `“Madam. I am ninety-six. I have been wanting to write to you.” That’s as far as I got. Then I had to come out here and dig a hole. I’ll do the next line when I’m braver.` },
            { say: "Burn it, if it bothers you.", back: `I’ve burned better. *It’s back up her sleeve already.* It’s his handwriting. He writes like somebody going carefully down a stair. You can’t burn that. It’d be like pushing him.` },
          ],
        },
        {
          line: `I’ve done another line of that letter. “After you had finished with me I was obliged to learn a trade.” He’s a baker, boy! The most elegant rake in the south, he used to wear a live peacock, and he’s been a BAKER for eighty years.`,
          replies: [
            { say: "He sounds happy.", back: `That’s what I’m afraid of. If he’s happy, I did him good, and I wasn’t trying to! I was furious! You can’t go through life improving people by ACCIDENT. Where would it end?` },
            { say: "What happened to the peacock?", back: `That’s the next line. I’ve seen the word “peacock”. I’m saving it. *She taps her sleeve and looks almost shy.* I haven’t looked forward to a sentence in a hundred years.` },
          ],
        },
        {
          line: `The peacock lived to be thirty, and slept on the flour. And his wife forgave him. It took her eleven years. “She has asked me to say that the dowry bought the oven.” She KNEW. She’s known all along it was me who sent it back.`,
          replies: [
            { say: "Then thank her.", back: `*She looks horrified.* What do you say? “You’re welcome”? I’ve never been welcome in my life. I arrive, and people hide the silver. ...How would YOU put it?` },
            { say: "She kept your secret for years.", back: `Eleven of them. While he worked. She let him find out what he was made of, and never said that the wicked woman had left the door open. *She shakes her head.* I should have played cards with HER.` },
            { say: "You see? You’re soft.", back: `I’m molten, boy, it’s different. It’s SOFT and then it takes your leg off. *She’s smiling down into the work.* An oven. All this time there’s been an oven.` },
          ],
        },
        {
          line: `I wrote back. It took nine sheets, and Hong’s had to order more red ink. I put, “Sir, what sort of bread?” That’s it. That’s the whole letter. Is it stupid? I’ve sent it now. It’s stupid.`,
          replies: [
            { say: "It’s perfect.", back: `It’s a question about BREAD. I’m the terror of the south. *Under her breath.* I couldn’t think how to say I was glad. There isn’t a word for it that doesn’t sound as if you want something.` },
            { say: "He’ll send you a loaf.", back: `Three days on a mule cart? It’d be a brick. *Then, slowly:* I’d eat it, though. I’d eat a brick. Don’t tell anyone. I’d have it with butter.` },
          ],
        },
        {
          line: `It came. He walked it here himself, ninety-six, with his wife holding his elbow, telling him to mind the step. It’s got sesame on it. I met them at the gate in my dressing-gown, boy. I had flour on my face when I got back. I’d been hugged.`,
          replies: [
            { say: "What did she say to you?", back: `She looked me up and down, and she said, “You’re thinner than I pictured.” And she gave me the heel of the loaf, because that’s the best bit. *She unwraps a bit of cloth, very carefully.* I saved you half. It’s a proper heel. Don’t you dare say you’re not hungry.` },
            { say: "And him?", back: `He asked for a game. For old times. I let him deal. He’s got NO memory, he’s ninety-six, he showed me every card he had. *Something’s in her eye.* And I lost, boy. By a hair. I never worked so hard in my life.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Not that one, boy. The pretty ones are hollow. Take the ugly one beside it. I’ve built a whole court on that principle.`,
    `If you talk to orchids, they lean. Watch. “Your roots are showing.” There! See? They’re just like duchesses.`,
    `I used to point from a warm rock. Now my knees are green. Nobody’s to know that I like it.`,
    `This gully smells the way I did at nineteen. Iron, honey and bad decisions.`,
    `There’s an old woman who picked this slope before me. I found her basket under a root. I’ve been leaving it something every time. It only seems fair.`,
  ],
  crafts: {
    mining: `Everything down here is red and hot and hard to get out. No wonder I feel at home. Hold the lamp up, I want it to see me coming.`,
    logging: `Shout when it falls. I like the shout. I’ve been wanting to shout “timber” at a man since the last treaty.`,
    fishing: `They won’t come near me. I sit down and the water goes warm and they all think it’s summer and leave. Give me the bucket. I’ll be in charge of the bucket.`,
    forging: `At last, something that’s hotter than me. Move over. You hit, and I’ll lean on it when it sulks.`,
    alchemy: `Don’t bother with the fire. Give me the pot, and tell me when to stop liking you.`,
    cooking: `I’m only allowed to stir. That’s Hong’s ruling. There was an incident with a goose.`,
    farming: `I breathed on the seedlings and they’ve come up. All of them. At once. *She steps back, alarmed.* Is it meant to be that easy? They’re looking at me like I’m their mother.`,
    hunting: `You set the snare, I’ll look tempting. It works on everything else that’s got teeth.`,
    scribing: `My spelling’s magnificent. It’s everybody else’s that’s wrong. Give me the good cinnabar and stand clear of the sleeves.`,
  },
  find: [
    `What’s THAT? Give it here. No. Give it here. Boy, do you know what that IS? *She has already bitten it.*`,
    `Ha! Luck like that, and you never told me! Tonight you’re coming to the dice with me, and you’re to stand very close.`,
    `Three hundred years I’ve paid people to find me one of those. You did it by accident with your elbow. I’m not speaking to you. Show me again.`,
  ],
  level: [
    `Your hands have stopped arguing with it. Did you feel that? I did. I was watching them. I’m always watching them.`,
    `Look at you! A tradesman! Oh, that’s done something to me. Roll your sleeves up again.`,
    `You’ve got better. I saw it happen. It’s like watching a man get undressed, only slower.`,
  ],
  late: [
    `Everyone’s asleep but us and the night shift. This is the good bit. This is when nobody’s anybody.`,
    `My feet are cold. Yes, I KNOW I’m a furnace, boy, it doesn’t reach my feet. Budge up. And don’t stop working, it’s soothing.`,
  ],
  early: [
    `Is this what morning looks like? I’d only ever seen it from the other side.`,
    `Don’t talk to me yet. *She holds out both hands for your cup.* ...Now you may talk to me.`,
  ],
};
