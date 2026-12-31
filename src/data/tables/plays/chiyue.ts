import type { MaidenPlays } from "./types";

/** Chi Yue: older than the rules, cheats for joy, and feeds you while she robs you. */
export const PLAYS_CHIYUE: MaidenPlays = {
  id: "chiyue",
  plays: {
    four: {
      three: ["Three, boy? Standing nicely in a line, like hens. I’ll be having one of those.", "I see what you’re building. I’ve knocked down heavens with better foundations."],
      threeHers: ["Three of mine, all standing up straight. I feel ill. Stop them before they join something.", "That’s three. I’m telling you because you’ve got sauce on your chin and I felt sorry for you."],
      block: ["Get your elbow out of my victory!", "Ha! You bite back. Good. I don’t like them limp."],
      blockHers: ["Squash. Next.", "I’ve sat on mountains to stop them. You thought that I’d not sit on that?"],
      slip: ["You had me by the throat, boy, and you let go to scratch your nose!", "Look at the board. No, look properly. There. That’s where you won. Now eat your pear and cry."],
      plan: ["Get in the middle and be fat there. It’s how I hold a doorway.", "I’m threatening you twice. Once on the board, and once under the table.", "Stack them high, boy. Every one of yours is a nice little stair for one of mine."],
    },
    draughts: {
      take: ["Spit him out!", "You ate one! That’s my trick! I invented eating people!"],
      takeHers: ["Crunch.", "Down he goes. Could’ve done with salt."],
      chain: ["Two mouthfuls! Who raised you? I’m so proud, I could bite something.", "Oh, you greedy, gorgeous boy."],
      chainHers: ["Starter. Main. Is there a pudding?", "That’s me, all the way through your army, with my mouth full."],
      crown: ["He’s got a crown. I ate the last fellow who came to me with one of those.", "Look at that! He’s up on his hind legs! Somebody fetch him a chair."],
      crownHers: ["There’s my girl! Horns on her and everything!", "Crowned! I’ve been thrown out of better places than your back row."],
      plan: ["You’ve got to eat what I put down. It’s the only game with proper table manners.", "I’ll feed you one, and one more, and then I’ll eat your whole family.", "Leave your back door open, boy, and I’ll be in the kitchen before you’ve turned round."],
    },
    shogi: {
      check: ["Oi! He’s in his bath!", "Check, is it? Hold him still and let him have a look at you. There. Now he’s run away."],
      checkHers: ["Come out, little king. Granny’s got a biscuit.", "Check, boy. I can hear his little knees."],
      take: ["Go on, take him. He bites. I taught him.", "You’ve nicked my boy! He’ll be back. They miss my cooking."],
      takeHers: ["You’re mine now. Sit down, eat something, and then we’ll go and frighten your old boss.", "Another mouth to feed! Good! Plenty of room on the bench!"],
      plan: ["Whatever I catch goes in my fist, and comes down anywhere I like. I used to do that with moons.", "Don’t swing at the king. Eat his chairs, and then his friends, and then he’ll come to you for company.", "I’ll give you something big in a minute. Ask yourself why. Then take it anyway, I love that bit."],
    },
    tiles: {
      rare: ["You found the two of us and you sold us! That’s my boy.", "Three! For my face! Heaven only ever offered two hundred thousand spears for it."],
      rareHers: ["That’s us, boy, cheek to cheek. Down my front with it. Three points.", "Heard that one click. It’s got a dent in it, where I bit it."],
      stir: ["Nothing matches! Tip the whole lot in the soup and stir!", "Stuck. I’ve not got a single one up my sleeve. I’ve got four."],
      plan: ["Listen when you lift one. You can hear what’s under it. No, you can’t, I made that up, but look at you listening.", "The little cicada’s worth two. I’m saving it. That’s a lie. Now you don’t know, do you?"],
    },
    crane: {
      past: ["Past my mark, and straight at the sky with its little fists up! I love her! I’m adopting her!", "Go on, girl! Break something!"],
      near: ["Ohh, she nearly had it! I’ve crushed a pear.", "One more flap and I’d have cried. Don’t tell the wolves."],
      low: ["Heaven one, chicken nil.", "She fell on her face. We all do, the first ten thousand times. Up!"],
    },
    pitch: {
      in: ["In the pot! Now do it with me breathing on your neck.", "Two! He’s got an arm on him! Turn round, boy, and let me see the rest."],
      inHers: ["Down the hatch!", "In! And I was chewing!"],
      ear: ["Through its EAR! That’s how I like my gods: surprised!", "Three! Come here, I’ll kiss that hand. I’ll give most of it back."],
      earHers: ["Ear! Did you see it go in? It never knew what hit it!", "Three! I’ve still got it! I don’t know what it is, but I’ve got it!"],
      miss: ["You’ve hit my foot, boy. It’s all right. It’s had worse from better.", "That’s in the ham. We’ll eat round it."],
      missHers: ["The pot’s a coward.", "It’s gone clean out of the window. If somebody screams, we were asleep."],
      plan: ["Never go for the middle when there’s an ear going. That’s not strategy, it’s just who I am.", "The pot’s been shuffling about again. I respect that. I’d run, too."],
    },
  },
  claims: {
    day: [
      { line: "I win, I get fed, and you do the feeding. From your fingers. I’ll be careful. *She shows you all of her teeth.* I’ll be fairly careful.", pay: ["Count my fingers after", "Here, a pear"], back: "Ten! You’ve still got ten! *She licks the juice off the last one herself.* You taste of ink, boy, and worry. Have some of the pear." },
      { line: "The loser gets his hair brushed. I had two hundred cubs in this lap, and not one of them got away. Sit down. Stop squirming. You’ve got half a hedge in here.", pay: ["Ow, gently", "This is a punishment?"], back: "It’s a punishment if you tell anyone. *The brush goes on, long after the last knot’s gone, and somebody very large is humming.*" },
      { line: "A button. That’s the price. I’ve a jar of them, from everybody I ever beat. There’s a Monarch’s in there. Hold still, I’ll bite it off.", pay: ["Which one do you want?", "I’ve scissors, you know"], back: "Scissors! What would be the fun of that? *She spits it into her palm and holds it to the light.* That one’s not going in the jar. That one’s going on a string." },
    ],
    night: [
      { line: "Mine! And I’m not having a button. *She shrugs her coat off on to the floor, and turns up the lamp so you’ll get the good of it.* That’s to look at when I let you up for air. Now come here and be won.", pay: ["Won how thoroughly?", "Gently, Chi Yue"], back: "Gently, he says. *And, as it happens, it is.* There. Four heavens have been scared of these hands, boy, and look where you’ve put your face." },
      { line: "I cheated, you saw me cheat, and I still won. So here’s what I put on for you, and here’s my knee. Sit on it and tell me how angry you are.", pay: ["Furious. Livid", "It was the sleeve, eh?"], back: "So angry! Look at him! He’s shaking with it! *She has her chin on your head.* It was both sleeves. And the boot. Kiss me, and I’ll show you the trick with the boot." },
      { line: "You know what I used to take when I won? Moons. They’re cold, boy, and they roll off the bed. Tonight I’ll have you. You can hold the end of this sash, if you want something to do with your hands.", pay: ["My hands have ideas", "Better than a moon?"], back: "Warmer. You make better noises, too. *The lamp’s gone out, and there’s a chuckle in the dark, somewhere close to your ear.* And you don’t roll off. I’ll see to that." },
    ],
  },
};
