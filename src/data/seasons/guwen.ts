import type { SeasonWriting } from "./types";

/** Gu Wen’s seasons. */
export const SEASONS_GUWEN: SeasonWriting = {
  id: "guwen",
  turn: {
    winter: `*He takes your wrist before you can stop him.* “Hm. Cold hands, warm pulse. Acceptable.” *He lets go and turns up his collar.* “Winter. Chilblains, coughs, and every elder on the mountain trying to cultivate through a fever. My folio says rest. Nobody reads my folio.” *A dry look.* “You might. Novelty. Drink the ginger tea.”`,
    spring: `“Spring.” *He is kneeling on the Herb Terrace with soil to the elbows and an air of deep contentment.* “The roots wake, and so do the sneezes. Half the outer disciples will weep through the month and call it a cold.” *He sits back on his heels.* “Hm. You look well. Suspiciously well. Wrist, please. Indulge an old physician.”`,
    summer: `“Heatstroke season.” *He is laying out cooling salves in neat rows, every jar labelled.* “Disciples train at noon because their masters did. Their masters were also idiots.” *He hands you a cup.* “Mung bean and mint. Drink it. Don’t argue: your face is red and your pulse is smug.”`,
    autumn: `*He is threading herbs onto drying strings in the clinic doorway while ginkgo leaves blow past.* “Autumn. The season of the lungs, the old books say. Dry air, long thoughts.” *A pause.* “I like it. A whole year harvested, labelled and put in jars.” *He glances up.* “Hm. You’re sleeping badly. Come by tonight. My folio will bore you to sleep.”`,
  },
  outfits: {
    winter2:
      "A quilted dark-green physician’s coat with a sheepskin-lined hood, medicine chest strapped to his back, lantern in hand, trudging through deep snow towards a village below the mountain.",
    spring:
      "A light jade-green scholar’s robe with sleeves tied back by cords, a basket of fresh roots on his hip, kneeling among the spring beds of the Herb Terrace.",
    spring2:
      "A waxed oilcloth rain cape over grey-green robes, a wide bamboo hat streaming rain, crouched by a swollen stream sorting wet roots into a cloth bundle.",
    summer2:
      "An undyed linen work tunic and rolled trousers under a leather apron, forearms bare and sooty, tending a roaring alchemy furnace with long tongs, sweat on his brow.",
    autumn:
      "A russet-brown scholar’s robe over a green under-robe, a hand-annotated folio under one arm, walking a path of golden ginkgo leaves with his medicine chest.",
    autumn2:
      "Formal deep-green physician’s court robes with a white collar and a jade medical seal at the sash, standing composed at the clinic door at dusk.",
  },
  festival: {
    title: "Cinnabar Valley Lanterns",
    painting:
      "Night at Cinnabar Pill Valley: Gu Wen in green physician’s robes stands beside the Sovereign on a terrace above furnace-lit alchemy workshops, releasing a red pill-paper lantern, the whole valley full of rising red lights.",
    pages: [
      `*Cinnabar Pill Valley smells of sulphur, cassia and furnace smoke, and tonight every workshop door stands open with its fire roaring.* *Gu Wen walks the night market beside you with his hands behind his back, diagnosing.* “That man is selling Foundation pills cut with chalk.” *A few stalls on.* “Hm. And he has gout.” *A few more.* “That woman’s pills are honest. Her husband’s liver is not.” *He stops at a paper-seller and buys a sheet of red pill paper, the kind alchemists wrap their best work in, and folds it as he walks.* “I trained here. Eleven years. I came down this street with nothing but a mortar and a bad temper.” *He tucks the paper under his arm.* “I still have the mortar.”`,
      `*He takes you up a stair to a terrace above a small, old workshop, where a squat bronze furnace still burns.* “Master Lou’s. He died nine years ago. The valley keeps it lit for his students.” *He kneels by it, unfolds the red paper into a lantern and smooths it flat on his knee.* “The custom. Every healer in the valley writes on a lantern the names of the patients they lost this year. You light it from your master’s fire, and you let it go, so the furnace doesn’t have to keep them.” *He takes out a brush and writes. His hand is very steady. The list is not long.* “Shorter than last year,” *he says.* “A good clinic helps. So does a sect master who pays for the villagers’ medicine.”`,
      `*He pauses at the bottom of the list. Then he writes one more line, as he plainly has every year: ‘The children of the Jade Court.’* *He looks at it a while.* “An emperor once wanted longevity elixirs. The recipe needed the blood of children.” *Flat, precise, a case history.* “I refused. I went back to the Sanctuary and felt very clean.” *He sets the brush down.* “Someone else said yes. I never learned their names. I never learned the children’s names either.” *He holds the lantern over the furnace mouth until the wick catches.* “A physician can refuse. He can’t stop the next physician from agreeing.” *The red paper swells and glows. All across the valley, from every open workshop, red lanterns are beginning to rise.* “Hm. There they go.”`,
    ],
    ask: "“The valley says a healer gets one wish a year, for a patient. Tonight you are the patient. What do you wish for?”",
    wishes: [
      {
        label: "That Cloudpeak’s clinic and treasury never run dry",
        reply: `“Sensible.” *He sounds faintly surprised.* “Most patients wish for long life. Long life is mostly a matter of eating vegetables and not fighting Sons of Destiny before breakfast.” *He watches his lantern climb.* “Medicine costs. A full treasury is a full pharmacy. I’ll cut the wasted elixirs; the outer hall throws away a fifth of every batch.” *A dry look.* “Wasted elixirs are my second least favourite thing. After people who say ‘I’m fine’ with that pulse.”`,
      },
      {
        label: "To know the sickness from the cure",
        reply: `*He is quiet for a moment, hands behind his back.* “Hm. That’s a physician’s wish, not a sovereign’s.” *He considers you.* “Though perhaps they’re the same. A good doctor knows that sometimes the cure for a fever is to let it run. Sometimes the poison is in the remedy. Sometimes the villain in the ledger is the only honest man in the room.” *The corner of his mouth moves.* “You know most of that already. I’ve watched you. I’ll lend you my folio for the rest.”`,
      },
      {
        label: "That he lets someone else take his pulse",
        reply: `*He laughs. It surprises him; it comes out short and helpless, the way it does when Shen Lian insults him.* “Someone else.” *He looks at the red lights going up over the valley.* “Twenty years I’ve taken everyone’s pulse. No one has taken mine since Master Lou.” *Then, deliberately, he pushes back his sleeve and holds out his wrist to you.* “Go on, then. Two fingers. There.” *A pause.* “Hm. What does it say?” *He doesn’t wait for an answer.* “I know what it says. Steady. For once.”`,
      },
    ],
    close: `*The last red lanterns drift east over the ridges and the furnaces bank down for the night.* *At the foot of the stair he presses a small red lantern into your hand, folded from the same pill paper. Inside, in his cramped hand: ‘For the Sovereign. Sleep. Repeat nightly. Do not argue with your physician.’* “Hm. Compliance would be a novelty.”`,
    keepsake: {
      name: "Gu Wen’s Cinnabar Lantern",
      desc: "A small lantern folded from red alchemist’s pill paper, smelling of cassia and furnace smoke. Inside, in a cramped physician’s hand, a prescription: sleep, repeat nightly, do not argue.",
      icon: "A small folded lantern of deep red pill paper, a tiny handwritten prescription slip tucked inside, warm glow.",
    },
  },
};
