import type { SeasonWriting } from "./types";

/** Xie Wuyou’s seasons. */
export const SEASONS_XIEWUYOU: SeasonWriting = {
  id: "xiewuyou",
  turn: {
    winter: `“The Annals of Ash say: in winter the board is bare, and every stone shows.” *He offers you a cup of bitter oolong, steaming.* “Our neighbours are cold, my lord, and cold men write letters. I have read three already this morning. One is from an elder who believes his seal is a secret.” *The fan taps the rim of the cup.* “I shall reply in his hand.”`,
    spring: `“Spring, my lord. The season when young heroes leave their villages to seek their fortunes, and Heaven sends half of them our way.” *The fan opens with a whisper.* “I have taken the liberty of moving a few stones. Nothing that need trouble you before breakfast.” *He smiles.* “The plum trees are out on the east slope. I find I should like to walk there, if you will.”`,
    summer: `“Heat makes men careless, my lord. Doors left open, letters left on desks, tempers left anywhere at all.” *He fans you rather than himself, with perfect gravity.* “I adore summer. Sit in the shade, drink something cold, and allow me to tell you which of our neighbours has been careless this week.” *A pause.* “It is a long list.”`,
    autumn: `“Harvest, my lord. Every sect in the Nine Provinces counts its granaries and its grudges.” *He sets a single black stone on the board between you.* “I have counted theirs. Ours are fuller, on both counts.” *Leaves come down past the window.* “Shall we play while they fall? I promise to lose gracefully. To you, I always do.”`,
  },
  outfits: {
    winter2:
      "A slate-grey padded scholar’s robe with a high collar and silver cloud embroidery, a brass hand-warmer in one sleeve, the closed fan in the other, in a snowy pavilion.",
    spring:
      "A pale lilac-grey scholar’s robe with a black sash and the obsidian fan half open, a scroll case at his hip, strolling a blossoming plum orchard path.",
    spring2:
      "A black oiled-silk rain cloak over his ministerial black, a wide bamboo hat dripping, the fan kept dry in his sleeve, crossing a rainy stone bridge.",
    summer2:
      "An unlined black gauze outer robe over a white inner robe, sleeves bound back, playing weiqi barefoot in a bamboo pavilion during a summer downpour, cold oolong beside the board.",
    autumn:
      "A deep plum-purple robe embroidered with silver ginkgo leaves and a black brocade sash, fan open, among falling gold ginkgo in a quiet archive courtyard.",
    autumn2:
      "His old Grand Secretary’s court robes of black and violet with a silver crane square, official cap in hand, at a lamplit desk of ledgers by an autumn window.",
  },
  festival: {
    title: "Riddles at Jinshui Ferry",
    painting:
      "Night at a river ferry landing strung with square riddle lanterns: Xie Wuyou in black and violet, fan in hand, reads a lantern’s riddle beside the Sovereign while ferrymen ladle noodles and children crowd round.",
    pages: [
      `*Jinshui ferry lies half a day down the Crimson river from the Gorge: a stone landing, a noodle stall, a dozen flat-bottomed boats, and tonight a hundred square paper lanterns strung on ropes from mast to mast, each with a riddle brushed on its side.* *Xie Wuyou walks the line of them with his hands clasped behind his back, reading as he goes.* “A ferryman’s custom, my lord. Solve a riddle, take its token to the stall, and you are given a bowl of noodles.” *He stops before one, smiles, and walks on.* “Rice.” *The next.* “A shadow.” *The next.* “The ferryman’s mother-in-law, rather unkindly.” *He keeps none of the tokens. He hands every one to the children trailing behind him.*`,
      `*At the end of the landing an old stone step is scored with a faint grid, nineteen lines by nineteen, worn almost smooth.* *He stands looking down at it for three moves of a weiqi game, and the fan stays shut.* “The blind monk who taught me weiqi sat here, my lord. Pebbles against pine cones. He played for noodles and never once paid.” *He touches the grid with the toe of his shoe.* “Every festival he hung one riddle on the last rope, and no one in Jinshui ever solved it.” *A faint smile.* “I asked him the answer once. He said a riddle anyone can answer is only a question.” *A pause.* “He has been dead many years. Since I came to the Gorge, I have hung his lantern for him.”`,
      `*He produces two square lanterns of black paper from his sleeve, unfolds them with a snap, and hands you one with a brush already inked in silver.* “There is a second custom, my lord, rather older. The scholars of the old court kept it, and laughed at themselves for keeping it.” *He lowers his voice, though no one is listening.* “A wish written plainly is a wish Heaven can read over your shoulder. And what Heaven reads, it edits.” *The fan opens at last.* “So one writes the wish as a riddle. Heaven, being Heaven, has never once had the patience to solve one.” *His eyes are very bright.* “The Annals of Ash say: hide your best move in plain sight.”`,
    ],
    ask: "“Write it slant, my lord. What shall we hide from Heaven tonight?”",
    wishes: [
      {
        label: "That Cloudpeak’s granaries and treasury overflow",
        reply: `*He reads your riddle, holds it up to the lamplight, and laughs aloud.* “Ten thousand mouths and not one hungry. Very good, my lord. Heaven will think it is about a well.” *He hangs it on the last rope himself.* “For my part, I shall solve it the vulgar way. Three merchant houses owe us more than they know, and a fourth is about to find out.” *The fan snaps shut.* “The treasury will overflow by spring. Consider it a scholar’s answer.”`,
      },
      {
        label: "To see the whole board, every stone",
        reply: `“The whole board.” *He studies your characters for the time it takes oolong to go bitter, and does not smile.* “You already see more of it than any man living, my lord. I have watched you read a man’s whole life from the way he bows.” *He hangs the lantern beside his monk’s.* “But I understand the wish. There is always one corner in shadow, and Heaven keeps its best stones there.” *Quietly:* “Then let me be the lamp in that corner. It is what I was made for, before I knew it.”`,
      },
      {
        label: "Peace for Xie Wuyou, his back to a door",
        reply: `*He reads it, and for a moment the smile is gone entirely.* “A man at peace with an open door behind him.” *He turns the black lantern slowly in his fingers.* “That is a cruel riddle, my lord. It is the only one tonight I cannot answer.” *He hangs it carefully beside the monk’s.* “Since I was twenty-one I have faced every door I sat near.” *The fan opens, and the smile returns, not quite as it was.* “Ask me again next festival. I may have an answer by then.”`,
      },
    ],
    close: `*The last noodles are ladled, the children go home with full bellies and his tokens, and the ferrymen begin taking down the ropes.* *He unhooks one small black lantern, the riddle he wrote tonight, and presents it to you with a bow exactly as deep as a Grand Secretary bows to an Emperor.* “The answer is inside, my lord. Do try first. I shall know if you peeked.”`,
    keepsake: {
      name: "Xie Wuyou’s Riddle Lantern",
      desc: "A square lantern of black paper from the Jinshui ferry, a riddle brushed on its sides in silver ink and the answer hidden inside, where only lamplight shows it.",
      icon: "A small square black paper lantern with silver calligraphy on its sides and a black silk tassel.",
    },
  },
};
