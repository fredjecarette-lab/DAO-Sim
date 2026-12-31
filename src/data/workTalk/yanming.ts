import type { WorkWords } from "./types";

// Yan Ming at work beside you: you can hear her coming, and then she is there, and it is louder.
export const WORK_TALK_YANMING: WorkWords = {
  id: "yanming",
  threads: [
    {
      id: "yanming_rematch",
      title: "The rematch",
      parts: [
        {
          line: `You know the fishmonger’s girl? The one who out-hammered me when I was ten? She sends me a dried carp every New Year to rub it in. Well, there’s a note with this one. “Coming on the tenth. Bring your arm. Bao.” She wants a REMATCH, love! After twenty-six years!`,
          replies: [
            { say: "You’ll flatten her.", back: `I’ll flatten her like a griddle cake! I’ll... *She lowers the hammer.* She’s got a shop of her own now. I taught her half of it. What if I taught her the good half?` },
            { say: "What’s the stake?", back: `Same as before. A bowl of carp-head soup, and the loser eats the EYES. *She has gone green.* I can still see them. They went on looking at me the whole way down.` },
            { say: "How did you lose?", back: `Dropped the hammer! Third stroke! It shot out of my hand like a wet frog, and went through the baker’s window. I’ve never dropped one since. I’ve never understood it. I’d a grip like a vice, at ten.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Four days till Bao. I’ve been up at dawn hitting things. The lads have started bringing me stuff to hit so I’ll leave the good stuff alone. I flattened a kettle today. I said, whose was that? It was mine! I’d been looking for that kettle!`,
            `Four days till Bao. I’ve had the kitchen boil me a carp’s head, love, so I can get used to it. It’s on the shelf over the bellows. I’ve been trying to look it in the eye. It’s winning.`,
            `Four days till Bao. I’ve been over it and over it. A dry day, a good haft, and I’d chalked my hands. And it went off like a wet FROG. Wet. Love, what’s wet? What’s a fishmonger’s girl got on her hands, all day long?`,
          ] },
          replies: [
            { say: "She greased the haft.", back: `*The noise she makes brings down soot.* The little MADAM! Twenty-six years! I taught that woman to pattern-weld! *And then she’s laughing so hard that she has to hold on to you.* Oh, she must have been dying to tell me. She must have nearly burst!` },
            { say: "Are you nervous?", back: `Me! *She’s put her apron on inside out.* I’ve faced down a dragon that wanted its scales back. It’s only that she knew me when I was ten, love. You can’t bluff somebody who saw you cry in a baker’s.` },
          ],
        },
        {
          line: `She’s come! She’s THIS big! She comes up to my elbow! She got down off the cart with a hammer over her shoulder and a face like thunder, and she took one look at me, and burst out crying. And I said, “You greased my haft.” And she said, “I’ve felt SICK about it.”`,
          replies: [
            { say: "All that time?", back: `It’s what the carp was for! It wasn’t rubbing it in, she was working up to saying sorry! Every New Year she’d write it out and lose her nerve and put “Love, Bao”. I’ve been swearing at those fish since before you were... for years!` },
            { say: "Did you still have the match?", back: `Did we! We’ve cracked an anvil. Nobody’s sure who by. Tomorrow we’re having best of three. The lads are taking bets, and that cow’s got a ribbon on, and I don’t know whose side she’s on.` },
          ],
        },
        {
          line: `Lost, love! Fair and square, by a whisker, no grease! She’s got a wrist on her like a trout! So there’s the bowl, and there’s the head in it, and everybody’s gone quiet, and I thought, well, Ming, down you go. And do you know what? *She leans in, appalled.* It’s DELICIOUS.`,
          replies: [
            { say: "Even the eyes?", back: `I had hers as well! *She’s holding her stomach.* Twenty-six years I’ve been telling people about that soup! I was only ten, and I was cross! I might have been eating it all this time! What else have I got wrong? What about TURNIPS?` },
            { say: "And Bao?", back: `Gone home. With one of my hammers, a cheese, and half my best tongs, I found out after, the thieving little beggar. She’s left me a jar. It says on it, “For your hands.” It’s grease. *She can hardly get it out.* It’s FISH grease!` },
          ],
        },
      ],
    },
    {
      id: "yanming_wen",
      title: "Big Wen’s dough",
      parts: [
        {
          line: `I’m worried about Big Wen. He’s the strongest lad I’ve got. He’s shoulders like a barn door. And he’s gone dreamy. I caught him yesterday with a bit of hot iron, and he was sort of PLEATING it. All round the edge. I said, what’s that when it’s at home? He said, “Sorry, ma’am. It’s a dumpling.”`,
          replies: [
            { say: "He’s hungry.", back: `He’s had four breakfasts! I watched him! He didn’t eat the last one, he just undid it. He laid out all the bits in a row, and he looked at the crimping, and he sighed. I’ve seen men look at swords like that.` },
            { say: "He’s in love.", back: `That’s what I thought! I said, who is she, lad? And he went red as a poker, and he said, “It’s not a she, ma’am, it’s puff.” What’s PUFF? Is he foreign? Is that a surname?` },
            { say: "Was it a good dumpling?", back: `*Crossly.* It was beautiful. Eighteen pleats. In IRON. I can’t do eighteen pleats in iron. I sent him to fetch some coal, and I had another look at it, and I’ve got it here in my pocket, if you want a go.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I followed Big Wen. You said he was hungry. Well, he goes out by the back at four in the morning, and he goes in at the kitchens, and I thought, I’ve got him, he’s pinching pies! I put my eye to the crack. He wasn’t eating it, love. He was MAKING it. He’d a little hat on.`,
            `I found out about Puff! It’s PASTRY! I followed him. He goes out by the back at four in the morning, and in at the kitchens, and I put my eye to the crack, and there’s my Big Wen, with a little hat on, folding butter into it. And he was talking to it, love. In a voice.`,
            `I followed Big Wen. I wanted to know where he’d learned those pleats. He goes to the kitchens at four in the morning. I put my eye to the crack. There’s my best striker with a little hat on, up to here in flour, and he’d the same face on him that I had at his age. With my first bell.`,
          ] },
          replies: [
            { say: "What did you do?", back: `Went home. Sat on the cow’s bucket. *She works on for a while without a word, and it’s dreadful, you hadn’t known how much of the noise was her.* He’s been getting up at four, and then coming to me and swinging a sledge all day. So as not to hurt my feelings.` },
            { say: "It’s folding, all the same.", back: `It’s... hang on. Butter, fold, turn it. Leave it in the cold. Fold, turn. *She has stopped dead.* That’s MY fold! That’s the nine-turn! He’s only gone and done it in BUTTER! Oh, that’s clever. Oh, I’m furious.` },
          ],
        },
        {
          line: `I had it out with him. I said, Wen, I’ve seen the hat. He went down on his knees! He said he’d burn it! He said his dad sold a field to send him to me. And I stood there, love, with all that I’d got ready to say about letting a person be what they are, and what came out was, “What’s wrong with SWORDS?”`,
          replies: [
            { say: "Oh, Ming.", back: `I know! I KNOW! I wanted him to have the shop! He’s the only one who can lift Auntie! *She gives the thing a wallop it hasn’t earned.* I went back in five minutes and I said it better. He’d already ironed the hat.` },
            { say: "What about the field?", back: `I’ve written to the dad. I said, your lad’s got the best hands I ever taught, and he’s taking them next door. I said, you’ll get your field back in cake. That’s not a joke, he’s worked it out. It’s eleven years of cake.` },
          ],
        },
        {
          line: `He’s sent something over. Big Wen. First thing he’s made with his own name on. Two lads carried it in on a door. It’s an anvil. It’s life-size, it’s black, it’s got the hammer lying on it, and it’s CAKE, love, all through. There’s even the chip out of the corner. I’ve been stood in front of it since noon.`,
          replies: [
            { say: "You’ll have to cut it.", back: `With what? With a SWORD, he says! He’s stuck one in his note! “It’s nine turns, ma’am, and it’ll want a good edge.” *She has wiped her eyes on both sleeves, and she’s got black sugar on her chin.* So I had a corner. The chipped one. Don’t tell him. I want to be seen being strong about it.` },
            { say: "Does it ring?", back: `HA! I tried! I gave it a tap! It went “fff”. *She’s gone, she’s holding on to the wall.* That’s the first anvil I ever hit that was pleased to see me! Come on. Bring a plate. Bring a big one.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Count of three in the fire, and out! One, two... oh, I do like two. Two’s when it goes the colour of apricots.`,
    `Don’t be shy of it, love! It’s iron! You can’t hurt its feelings! ...You can. But you’ve got to be really rude.`,
    `That’s Auntie you’ve got hold of. She pulls to the left, and she won’t be hurried. Say hello before you swing.`,
    `Stand on my right, will you? I like to hear you puffing. It keeps me in time.`,
    `If it goes wrong, we melt it and have another go. Name me one other thing you can say that about! That’s why I’m so cheerful!`,
  ],
  crafts: {
    mining: `Hello, handsome! *She’s talking to the wall.* Look at the streak on him! What are you doing down here all on your own, with looks like that?`,
    logging: `Ooh, mind, she’s going to... TIMBER! Ha! I’ve always wanted to shout that! Was that one ours?`,
    hunting: `I’m to be quiet? For how long? What, ALL of it? *It lasts until a squirrel does something funny.*`,
    foraging: `I’ve sat on it, haven’t I? Is it the rare one? It was the rare one. Look, it’s only flat. You can post it.`,
    fishing: `You do the fish. I’ll stand here with my back turned. Has it got a face? Don’t tell me. Is it LOOKING?`,
    farming: `Isn’t it small! You put all that work in, and up it comes, and it’s the size of a rivet. And it’s ever so pleased with itself. Good for you! GOOD FOR YOU!`,
    alchemy: `Give it a stir, she says. Nobody said gently. That spoon was rubbish, love, I’ll make you a proper one.`,
    cooking: `I can do stew, and I can do burnt stew. Burnt stew’s when I’ve got interested in the poker.`,
    scribing: `Look at your lovely little lines! Mine always come out like a fence somebody’s driven a cow through.`,
  },
  find: [
    `Oh! OH! Put it in the light! No, breathe on it! No, give it me! Oh, you clever, lucky, sooty man!`,
    `Stop everything! Down tools! *She’s calling people over. There isn’t anybody for a mile.* Come and look at THIS!`,
    `Well, I’ll go to sea in a bucket. Da looked thirty years for one of those. *She takes her cap off to it.*`,
  ],
  level: [
    `THERE! Did you feel that? It’s stopped fighting you! Oh, I could kiss you! Hold still!`,
    `That’s not a beginner’s stroke, that. That’s got a bit of swing in its hips. Do it again so I can be nosy.`,
    `Look at that! I’m going to have to stop giving you advice, and I don’t know what I’ll do with my mouth.`,
  ],
  late: [
    `Bank that up, and come and sit by me. Best heat of the day’s when you’ve finished with it.`,
    `I’m whispering, because it’s late! *Somewhere down the hill a dog starts up.* ...That’s not me. That’s a coincidence.`,
  ],
  early: [
    `Morning! MORNING! Oh, you’ve got a crease down your face like a folded map. Come here, I’ve got tea. It’s mostly tea.`,
    `I love it when it’s all cold, and there’s only the one little red eye open in the ash. “All right,” I say to it. “Shift over. It’s us.”`,
  ],
};
