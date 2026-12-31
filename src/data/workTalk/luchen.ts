import type { WorkWords } from "./types";

// Lu Chen at work beside you: he's delighted to be asked, and he has already thanked the tools.
export const WORK_TALK_LUCHEN: WorkWords = {
  id: "luchen",
  threads: [
    {
      id: "luchen_umbrella",
      title: "Somebody’s umbrella",
      parts: [
        {
          line: `It was pouring at the market, Big Brother, and a lady put an umbrella in my hand and walked off! A good one! I shouted, “Madam! Your umbrella!” And she shouted, “Bring it back when it’s dry!” And I don’t know where she LIVES!`,
          replies: [
            { say: "Ask at the market.", back: `Every stall! In order! I’ll start at the onions! *He’s holding the umbrella under his arm, buttoned up, like a hen that he’s promised to be careful with.* It’s dry already, Big Brother! I’m LATE!` },
            { say: "It might be a present.", back: `A present? From somebody who’s never MET me? *He opens it, looks up into the inside of it, and shuts it again very gently.* Then I’ve got to find her twice as fast! I didn’t say thank you!` },
            { say: "Is there a name on it?", back: `I didn’t like to look! It felt like reading her letters! *He looks, with one eye.* There IS! On the handle! “FU”! Big Brother, you’re a GENIUS! I’m going to find a Fu!` },
          ],
        },
        {
          line: { by: 0, say: [
            `The onion man knew it straight away! Only he said, “That’s not hers! That’s Old Fu’s, the barber! He lent it me in the autumn!” So I took it to Old Fu. And it’s not his either! He’d had it off a NUN!`,
            `I went to say thank you, and the onion man saw it, and he said, “Oh, is THAT where it’s got to? I had that all autumn! It’s Old Fu the barber’s!” So I took it to Old Fu. And he’d had it off a NUN!`,
            `I found him! Old Fu, the barber! He scratched it on there himself, so as not to lose it, and then he lost it! And it was never his! He’d had it off a NUN! In a hailstorm!`,
          ] },
          replies: [
            { say: "On to the nun, then.", back: `She’s up a mountain! I’m going on my day off! Old Fu’s cut my hair, for bringing it. He cut it while he was telling me about the hail, and he got excited. *He turns his head. One side’s a good deal shorter.* It was a very good story!` },
            { say: "How long’s it been going about?", back: `That’s what I said! And he counted on his fingers, and he used up both hands, and then he used mine! *He looks at his fingers with new respect.*` },
          ],
        },
        {
          line: `I’ve been to NINE people! The nun had it from a ferryman, and he’d had it from a bride! And they all go, “Oh, that old thing!” and sit me down, and tell me how wet they were! I’ve never drunk so much tea in my life!`,
          replies: [
            { say: "Who had it first?", back: `Nobody KNOWS! The bride’s granny says it’s had two new handles, and three new tops! So it’s not even the same umbrella! But it’s still never been returned! *He’s dizzy with it.* It’s older than the ferry, Big Brother!` },
            { say: "Perhaps it’s nobody’s.", back: `*He stops work altogether.* But then who do I give it back to? *You can nearly hear it.* I’ve got to go and sit with that. Could you hold my end?` },
            { say: "Has it rained at all?", back: `Not once! Three weeks! I’ve carried it over two mountains, and I’m as brown as a nut! People keep looking up!` },
          ],
        },
        {
          line: `I’ve given it back, Big Brother! I was at the ferry, and it came down like buckets, and there was a man with a baby in a basket! So I put it in his hand, and I RAN! And I shouted, “Bring it back when it’s dry!”`,
          replies: [
            { say: "What did he say?", back: `He shouted, “Where do you LIVE?” And I didn’t tell him! I just WAVED! *He’s glowing like a stove.* I know why she did it now! It’s the best feeling in the world! I had to run round the ferry house twice!` },
            { say: "You must have been soaked.", back: `To the bone! I was standing there, dripping, and a door opened, and an old gentleman put another one in my hand! ANOTHER one! There’s two of them, Big Brother! There might be HUNDREDS!` },
          ],
        },
      ],
    },
    {
      id: "luchen_name",
      title: "Something to call her",
      parts: [
        {
          line: `A farmer on the lower terraces has asked me to name his BABY! She’s nine days old! I only carried a gate for him! He said, “You’re good with names, lad. I’ve heard you talking to the hens.”`,
          replies: [
            { say: "What are the hens called?", back: `Duchess, Lady Peck, and Justice! *His face falls.* But that’s HENS! They don’t have to sign things! She’ll be a grandmother one day, with whatever I say!` },
            { say: "It’s a great honour.", back: `I know! I bowed so low that I put my head through the gate! I’ve got ten days! What if I get it wrong, Big Brother? You can’t call somebody by the wrong name for her whole LIFE!` },
          ],
        },
        {
          line: `I’ve got a hundred and forty! I’ve been trying them out from the top wall, to see how they’d carry across a valley at suppertime! It’s no good if you can’t shout it! I’ve had two girls and a goat come running!`,
          replies: [
            { say: "Which one did the goat like?", back: `“Precious Dawn”! She came straight up the cliff! So I had to cross it off, because what if they were both out in the field? *He sighs.* It was in my first three.` },
            { say: "What does Han Feng say?", back: `He said, “Call her Meng. Short. Won’t trip on it.” And then he came back an hour later and said, “Not Meng. I knew a Meng.” And then he came back AGAIN! He’s got a list as well, Big Brother! It’s in his boot!` },
          ],
        },
        {
          line: `I’ve met her! They let me hold her! She’s about as heavy as a scabbard! And I got my list out, and I read her the first one, and she sneezed, and I looked at her, Big Brother, and she was already SOMEBODY!`,
          replies: [
            { say: "And none of them would do?", back: `Not one! I read out all hundred and forty! They were like hats! *He’s holding his arms in the shape of her, and hasn’t noticed.* She was so polite about it. She went to sleep at sixty.` },
            { say: "What did your master go by?", back: `He said you don’t give it to them, you notice it. *He blinks.* He never said that! *I* said that! Just now! Big Brother, did you hear? Has anyone got a pencil?` },
            { say: "Were you frightened?", back: `I’ve fought a serpent! I’ve never been so frightened! She’s got a soft bit on the top of her HEAD! They just leave it like that! Who’s in CHARGE?` },
          ],
        },
        {
          line: `She’s got one! I asked her mother, “What have you been calling her up till now?” And she said, “Oh, only what he says when he picks her up.” It’s “Hup”! And I said it, and the baby LOOKED at me! That’s her NAME!`,
          replies: [
            { say: "Hup?", back: `Hup! It carries for MILES! I did it from the wall! She’s got a long one, too, for signing things, and they’ve put a “Lu” in the middle of it. *He rubs his nose very hard.* I told them that it means a road. They said they knew what it meant.` },
            { say: "So your list wasn’t needed.", back: `They kept it! They’ve pinned it up! They want nine more! *He considers.* And Han Feng’s given her mother his as well. There was only one on it. He’d crossed all the others out. It said, “Whatever she likes. Heh.”` },
          ],
        },
      ],
    },
  ],
  own: [
    `Sorry! Sorry, sir! *He pats the bark.* I always say sorry before. Then I say thank you after. It’s only the middle bit that’s hitting.`,
    `Listen! That’s him telling us which way he wants to go! You’ve got to let them choose, Big Brother! It’s only manners!`,
    `There’s a squirrel up there who’s very cross! I’ve left her a note! I drew it! It’s an acorn and an arrow!`,
    `I counted the rings! He’s a hundred and eleven! He was here before the WALL! I’ve taken my hat off, and I’m going to work without it!`,
    `Swing, and breathe out, and don’t think about the splinter! Now I’m thinking about the splinter!`,
  ],
  crafts: {
    mining: `HELLO! *Hello, hello, says the mountain.* It’s so friendly down here! I never know who’s supposed to stop first!`,
    foraging: `I’ve found eleven of them! No, they’re all the same one! I keep coming back round to it! Hello again!`,
    hunting: `He looked at me, Big Brother, right in the eyes, and I know that we’re meant to be hiding, but I’d already waved.`,
    fishing: `I’ve told them they can go if they don’t want to! They keep on going! I think I’m doing it wrong!`,
    farming: `They’ve grown! Since this morning! I’m so PROUD of them! Stand up straight, everybody, Big Brother’s looking!`,
    cooking: `I’m only allowed the pans that bounce! Watch this! *There’s a clang.* See? Good as new!`,
    alchemy: `It’s gone purple! Is it meant to go purple? It’s beautiful! I’m going to stand over here!`,
    forging: `Every time you hit it, it sings, Big Brother! It’s the only thing I’ve ever hit that LIKED it!`,
    scribing: `I’ve got my tongue out, and I’m sitting up straight, and I’ve only got ink on the one ear! What comes after the first line?`,
  },
  find: [
    `BIG BROTHER! Look! LOOK! No, there, by your foot! Don’t move! It’s been waiting for you!`,
    `We’ve got to tell somebody! We’ve got to tell EVERYBODY! *He salutes it.* I’ll go and get the juniors, they’ll want to see it before it’s put away!`,
    `I’d have walked straight past! I think I did! I think I said “excuse me” to it!`,
  ],
  level: [
    `You’ve got BETTER! It just happened! I was right here! *He drops everything, stands to attention, and claps.*`,
    `That was beautiful, Big Brother! Do it again! Slower! I’m going to teach it to the juniors, and I’m going to tell them who!`,
    `Hurrah! *It comes back off three mountains.* Sorry! No, I’m not! HURRAH!`,
  ],
  late: [
    `Everyone’s asleep, so I’m whispering! *It’s the sort of whisper that wakes owls.* Isn’t it a good dark, tonight?`,
    `I’m not tired! I’m only shutting them so they’ll be fresh! *He’s swaying, very slightly, like a flag.*`,
  ],
  early: [
    `Good MORNING! I’ve been round the wall three times, and there’s a fox who does it as well now! We don’t talk! We nod!`,
    `The sun’s only just got up, and we’re already here! I bet it wasn’t expecting that!`,
  ],
};
