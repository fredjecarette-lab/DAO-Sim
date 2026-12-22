import type { SeasonWriting } from "./types";

/** Lu Chen’s seasons. */
export const SEASONS_LUCHEN: SeasonWriting = {
  id: "luchen",
  turn: {
    winter: `“Big Brother! First snow! Master always said winter is when you find out who shares their fire!” *He stamps the snow off his boots, beaming.* “I’ve had the juniors chop wood for every hut on the mountain. Han Feng says I’m a tyrant.” *He salutes, deeply pleased.* “I said that was very kind of him, and gave him an axe.”`,
    spring: `“Spring, Big Brother! The juniors want to train outside again, and there are swallows nesting in the gate lions’ mouths!” *He salutes the sky, for no reason anyone can see.* “Master always said spring is the season to start a new form. I’ve started three. None of them work yet.” *He grins.* “That’s what spring is for!”`,
    summer: `“Summer, Big Brother! Too hot for armour, perfect for footwork!” *He is already barefoot.* “Master and I slept in the open every summer on the road. He used to point at the stars and tell me their names.” *He laughs.* “I found out at sixteen he’d made up every single one. I still use his names. They’re better.”`,
    autumn: `“Autumn, Big Brother. The season Master liked best.” *For once he isn’t shouting.* “He said autumn is when the road’s kindest: full orchards, dry nights, and farmers who’ll trade a meal for an afternoon’s wood.” *Then he brightens all at once.* “I’m taking the juniors apple picking! For footwork! On ladders! What could go wrong?”`,
  },
  outfits: {
    winter2: "A padded blue cotton jacket with white trim over training trousers, sleeves rolled, a white headband, carrying a bundle of firewood across a snowy training ground.",
    spring: "A crisp white and sky-blue sword robe with cloud embroidery, a blue headband, a bamboo practice sword in hand, teaching juniors under peach blossom in the Martial Arena.",
    spring2: "A worn straw rain cape over a patched blue travelling robe, a wide bamboo hat, his sword wrapped in oilcloth on his back, striding a muddy spring road.",
    summer2: "A sleeveless blue training vest and loose white trousers rolled to the calf, barefoot, a towel round his neck, practising footwork on stepping stones in a summer stream.",
    autumn: "A layered navy and white robe with a grey travelling cloak, a basket of apples on his hip and an apple in his teeth, in an autumn orchard.",
    autumn2: "A formal deep-blue robe with silver cloud trim and a white headband, a willow-frame lantern in hand, standing by his master’s grave on a hill of red leaves.",
  },
  festival: {
    title: "Willow Ford River Lights",
    painting:
      "The river at Willow Ford market town on festival night: Lu Chen in blue festival robes wades knee-deep and nervous, holding a willow-frame lantern high, while the Sovereign watches from the jetty; hundreds of lanterns float downstream under a stone bridge.",
    pages: [
      `*Lu Chen takes you down to Willow Ford, the river market where he picked his first pocket, and he is so excited that he walks into two lantern stalls before you reach the water.* “Big Brother! This is it! That’s the square, and that’s the bun seller, he’s the son of the one Master bought me a bun from, and that’s the river!” *The river is wide and slow and already carrying a few early lights on its back.* “Every festival, Willow Ford floats a lantern for someone it’s lost. Master always bought one and let me choose who it was for.” *He grins.* “I chose a stray dog the first year. Master said that was correct.”`,
      `*He does not buy his lanterns. He sits on the jetty with a bundle of willow withies and makes them, bending each frame with his big careful hands while you hold the paper.* “Master taught me. A willow frame floats better than bamboo, he said, and costs nothing but patience.” *The first comes out lopsided. The second is worse. He laughs at them both.* “Master’s were worse, I swear it! His always looked like a hat someone had sat on.” *The third comes out square, and he holds it up to you, beaming.* *Then he goes quiet, turning it in his hands.* “Since he died I make two. One for Master. One for whoever nobody lit one for.” *He glances up.* “This year I’m making three.”`,
      `*There is one difficulty with floating a lantern at Willow Ford: the current only takes it a little way out, and Lu Chen cannot swim.* *He takes off his boots anyway, rolls his trousers to the knee, and wades in with the lanterns held high, very slowly, as if the river might take offence.* “Master threw me in this river three summers running, Big Brother! Three times he had to jump in after me!” *He stops, knee-deep and white about the mouth, and laughs.* “I think it still remembers me.” *He sets the first lantern on the water. It turns, wobbles, and is taken.* “That’s for Master.” *The second.* “That’s for anyone.” *He holds the third out to you, solemnly.* “And that one’s yours to choose. Master’s rule.”`,
    ],
    ask: "“The old folk say you make your wish as your lantern passes under the bridge, Big Brother! What are you wishing for?”",
    wishes: [
      {
        label: "That every junior on the mountain sleeps safe",
        reply: `*He stops grinning and stands up very straight in the water.* “That’s the best wish, Big Brother! That’s Master’s wish!” *He sets his hand on his heart.* “Judge a man by who sleeps safely because of him, Master always said. And everyone on our mountain sleeps safe. I check! I walk the huts at the third watch!” *His face is fierce and glad.* “I’ll keep checking. You keep wishing. Between us, nobody gets through.”`,
      },
      {
        label: "A Dao that never forgets the road it came by",
        reply: `*He thinks about it seriously, frowning at the bridge.* “Master always said the road teaches more than any sect. The farmers, the dogs, the bandits, the geese.” *He looks round at you.* “You’ve walked a long road, haven’t you, Big Brother? Longer than anyone thinks. I can tell. You bow to the old shrines.” *He nods, decided.* “Then I wish it too. Never forget the road. And if you ever do, I’ll remind you. Loudly.”`,
      },
      {
        label: "That his master can see the man he became",
        reply: `*His mouth opens, and nothing comes out.* *He looks down at the river round his knees for twenty heavy breaths, and when he looks up his eyes are wet and his grin is enormous.* “Big Brother, you can’t just say things like that in a river!” *He scrubs his face with his sleeve, which is soaked.* “He’d say I’m still too loud. He’d say my footwork’s a liar.” *A breath.* “And he’d say I picked a good brother. I know he would.”`,
      },
    ],
    close: `*He wades back with his trousers soaked to the hip, and on the jetty he presses a fourth willow lantern into your hands, a little crooked, unlit.* “I made a spare, Big Brother. Master always made a spare, for whoever turned up late.” *He salutes the river, then you.* “Keep it till next year. Then we’ll float it together, and I’ll go in up to my waist!”`,
    keepsake: {
      name: "Lu Chen’s Willow Lantern",
      desc: "A river lantern bent from willow withies at Willow Ford, a little crooked, made the way Lu Chen’s master taught him. It is the spare, kept for whoever turns up late.",
      icon: "A small square river lantern framed in bent willow withies with pale paper sides, slightly crooked, a sword-tassel knot on its handle.",
    },
  },
};
