import type { SeasonWriting } from "./types";

/** Yan Luo’s seasons. */
export const SEASONS_YANLUO: SeasonWriting = {
  id: "yanluo",
  turn: {
    winter: `*He is at the whetstone when the first snow comes, and does not lose the count.* “Winter, Sect Master. Honest weather. Nothing grows that ought not to, and the guilty stay indoors where one can find them.” *Stroke.* “I have sharpened every knife in the Spirit Kitchen against the cold. The cook objected. Overruled.” *Stroke.* “Wear something heavier than your reputation.”`,
    spring: `“Spring.” *He watches the thaw run off the eaves as if it owed him money.* “Everything comes back, Sect Master. Grass, swallows, grievances. Half the petitions of my province arrived with the swallows; men remember their wrongs when the roads dry.” *He squares his ledger with the edge of the desk.* “I have opened a fresh page. Try to give it something worth recording.”`,
    summer: `*He has taken off his outer robe, which for Yan Luo is very nearly a festival.* “Summer. Long light, short tempers. Every brawl in the outer court this week began over shade.” *He pours one cup of blood-wine, exactly one, and sets a second cup by it for you.* “I have ruled that the willow belongs to whoever arrives first. I arrived first. Sit, Sect Master.”`,
    autumn: `“Autumn.” *He turns a red leaf over in his fingers, front and back, as he turns a page of evidence.* “The harvest is in and the debts fall due. In my province this was the season of verdicts; magistrates liked to clear the cells before winter.” *He lets the leaf go.* “I prefer it for the light now. Clear, low, and no flattery in it. Rather like you, Sect Master.”`,
  },
  outfits: {
    winter2:
      "A long quilted coat of charcoal grey with headsman’s red showing at the cuffs, a broad rain hat crusted with snow, ledger under one arm, crossing a frozen ford.",
    spring:
      "Plain grey travelling robes, sleeves tied back with cord, seated at a letter-writer’s stall under a faded blue awning in a spring market, brush raised.",
    spring2:
      "A straw rain cape over black robes, the red blade wrapped in oiled cloth across his back, standing under a ruined shrine’s eaves while spring rain pours.",
    summer2:
      "A sleeveless black under-robe, scarred forearms bare, sitting on a flat rock by a shaded stream and drawing the long red blade across a whetstone.",
    autumn:
      "A charcoal scholar’s robe belted with red cord, the iron-bound ledger open on a stone table, maple leaves falling on its pages in low autumn light.",
    autumn2:
      "Formal black robes of the Velvet Abyss with ledger lines stitched in red thread along the hem, standing on obsidian steps beneath a large autumn moon.",
  },
  festival: {
    title: "Lanterns at Cost",
    painting:
      "A river market town on the Lanshui at Lantern night: Yan Luo in grey at a tiny letter-writer’s table beneath a hand-lettered sign, brushing characters onto a paper lantern, the Sovereign on the second stool, villagers queuing, lanterns drifting on the dark river.",
    pages: [
      `*He does not take you to the Abyss. He takes you south, three days down the Lanshui, to a market town of tiled roofs and wet stone that has never heard of him.* *On the corner by the ferry steps he unfolds a table no wider than a ledger, two stools, an inkstone and a board on a pole, and lettered on the board in his precise hand: Lanterns at Cost.* “Nine years I kept a stall like this on the roads,” *he says, setting out paper.* “Lantern night was the busiest of the year. Half this town cannot write, and every one of them has a wish.” *He nods at the second stool.* “You will fold. I will write. One copper a lantern. Procedure.”`,
      `*They come as the light goes. A girl of eight wants her goat to come home; he writes it, then adds in small characters underneath, ‘or another goat, as good’.* “Precision,” *he tells you.* “Heaven is a poor reader.” *A ferryman wants a son to write to him from the capital. A young farmhand stammers that he wishes for a good harvest, and Yan Luo looks at him once, levelly, then writes the name of a girl at the dye stall instead.* *The farmhand goes scarlet and pays two coppers.* “I write what the client means,” *he says, without looking up,* “never what he says. It is the only kind of judgement I have never had to regret.”`,
      `*Near midnight the queue thins to nothing and the river is a road of small lights, drifting south towards the sea.* *Yan Luo takes one more sheet, plain, and writes on it with no client waiting: Gao Ren, salt-seller, age thirty-one.* *He folds it himself, every crease exact, lights it, and sets it on the water from the bottom of the ferry steps.* “The town above the bend has a pigsty with my old badge nailed over the door,” *he says, watching it go.* “The pigs sleep sound. I have always thought that the most honest thing that badge ever guarded.” *He straightens, and turns, and holds out his brush to you, handle first.*`,
    ],
    ask: "“One copper, Sect Master. I keep the same rate for everyone. What shall I write?”",
    wishes: [
      {
        label: "That Cloudpeak prospers, and honestly",
        reply: `*He writes it, then pauses with the brush lifted.* “‘And honestly.’ Most men leave that part off. Most sects that prosper have a cellar full of reasons they never wrote down.” *He adds a second line beneath, in smaller characters: ‘witnessed’.* “There. If Cloudpeak grows rich and stays clean, I shall have been here when it was asked for, and I shall hold you to it.” *He hands you the lantern.* “Rich and honest. Heaven will think it a misprint.”`,
      },
      {
        label: "To read the whole Script, and judge it",
        reply: `*The brush stops above the paper, and a bead of ink gathers at its tip.* “Read it whole.” *He writes, slowly, every stroke weighted.* “Most men who see a corner of that book want to rewrite their own page and leave the rest. You want to read the charges in full before you pass sentence.” *He blows on the ink.* “Correct procedure, Sect Master. I have waited three hundred years to hear a man ask for it.” *He hands it over.* “When you reach the last page, I should like to hold the lamp.”`,
      },
      {
        label: "That his ledger stays light, and long",
        reply: `*He reads the wish back to himself twice, as if there might be a clerical error.* “Light and long.” *Something moves at the corner of his mouth.* “Nine years of strangers paid me to write their wishes on the roads. Not one of them thought I might have a wish of my own, and I never charged myself the copper.” *He writes it carefully, then, under it, the date and both your names, like a contract.* “I accept the terms. Light is beyond my power, Sect Master. Long I can manage, provided you keep being worth the trouble.”`,
      },
    ],
    close: `*You set them on the river together, at the foot of the ferry steps, and watch them follow Gao Ren’s south.* *Then he folds one more, small and square, from a ruled page of his own road ledger, and copies your wish onto it in his exact hand.* “A copy,” *he says, handing it over.* “Every transaction needs one. Keep it dry.”`,
    keepsake: {
      name: "Yan Luo’s Ledger Lantern",
      desc: "A small square lantern folded from a ruled page of Yan Luo’s road ledger, your festival wish copied on its side in his exact hand, with the date and a single word beneath: witnessed.",
      icon: "A small square paper lantern folded from a ruled ledger page, neat black characters on one side, a red cord handle.",
    },
  },
};
