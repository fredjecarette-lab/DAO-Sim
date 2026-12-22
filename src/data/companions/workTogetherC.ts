// Working side by side (game/workTogether.ts): favoured crafts, scenes and keepsakes for Gu Wen, Xuan Ji, Qin Shuang,
// Ying Xue, Yan Feiyan, Leng Shuang, Dugu Xue, Yan Ming, Tie Shan and Feng Ling.
import type { WorkTogetherDef } from "./workTogetherTypes";

export const WORK_TOGETHER_C: Record<string, WorkTogetherDef> = {
  guwen: {
    craft: "alchemy",
    join: "Hm. Your flame runs hot, Brother. Move over; I’ll mind the cauldron and your pulse.",
    scenes: [
      {
        title: "Haste Is a Toxin",
        text: "The Alchemy Hall smells of scorched ginseng and wet stone. You feed the fire under the cauldron; Gu Wen stands at your elbow with his sleeves tied back, watching the steam the way other men watch weather. When the hiss sharpens he reaches over, without a word, and lays two fingers on your wrist. “Hm. You stir faster when you’re impatient. The pill can feel it.” He takes the ladle, gives the mixture three slow turns, and hands it back. “Folio, page nine: ‘Haste is a toxin with no antidote.’ I wrote that at twenty and I still ignore it.” The bead forms, amber and clean. He holds it up to the lamp, then sets it in your palm instead of in his own case. “The first of yours I’d give to a patient. Well done, Brother.”",
      },
      {
        title: "Your Hand, Not Mine",
        text: "It is past midnight and the cauldron has been murmuring for an hour. Gu Wen sits on an upturned crate grinding frost-root, the pestle keeping time with the bubbling. Neither of you has spoken in a long while, and it is the comfortable kind of quiet. “I used to brew like this with a boy,” he says at last. “He had clever hands. He never once asked me how I was.” He slides his folio across the bench and taps a blank page. “Write up tonight’s batch. Your hand, not mine.” While you write, you reach over and set two fingers on his wrist. He goes very still. “Hm,” you say. He laughs, a short, surprised sound. “Steady,” he admits. “Steadier than it has been all year. Don’t let it go to your head, Brother.”",
      },
    ],
    keepsake: {
      name: "Brothers’ Calm-Heart Pill",
      line: "A single pill you brewed together and never prescribed; Gu Wen logged it in his folio as ‘medicine for neither of us’.",
    },
  },

  xuanji: {
    craft: "farming",
    join: "Mm. Hand me the trowel, young man. Herbs, like tea, should never be hurried.",
    scenes: [
      {
        title: "Roots Before Leaves",
        text: "Mist lies on the Herb Terraces like milk in tea. Xuan Ji kneels between the rows with her emerald sleeves knotted at the shoulder and her painted nails black with soil, which she does not seem to mind at all. You are pressing earth around a spirit-ginseng seedling when her hand settles over yours. “Gently, young man. You’re tucking in a child, not burying a rival.” She guides your fingers until the soil sits loose and dark around the stem, then pours water from a clay jug in a thin, patient thread. “Roots first. Leaves come when they’re ready. Mm. Most of the young forget that.” Later she produces a flask of tea from somewhere in her sleeve, and you drink it sitting on the terrace wall, her shoulder an inch from yours, watching nothing grow.",
      },
      {
        title: "The Lotus Bed at Dusk",
        text: "Dusk turns the flooded lotus bed to copper. Xuan Ji has kilted her robe and waded in barefoot, and she laughs when you hesitate at the edge. “Come, young man. The mud won’t tell anyone your age.” You wade in beside her, and together you set the lotus tubers one by one, pressing each into the cool silt with your thumbs. Her hands find yours under the water more often than the work needs. “For two centuries I have planted gardens for other people to harvest,” she says quietly. “This bed I mean to watch myself.” When the last tuber is in, she reaches up and wipes a streak of mud from your cheek, and her painted fingertips stay there, warm, a heartbeat longer than any excuse would cover. “Mm,” she murmurs. “We’ll see.”",
      },
    ],
    keepsake: {
      name: "First-Harvest Lotus Tea",
      line: "Lotus hearts from the bed you planted together, dried on her windowsill; she brews them only when you visit.",
    },
  },

  qinshuang: {
    craft: "mining",
    join: "Mining? Fine! Race you to the bottom of the vein. Loser carries the ore!",
    scenes: [
      {
        title: "Forty-Three Baskets",
        text: "The Spirit Vein rings like a struck bell every time Qin Shuang swings. She has turned the work into a duel, naturally: one basket of ore for you, one for her, and a tally scratched into the tunnel wall with the tip of her sabre. “Forty-two! Forty-three! You’re slowing down!” You are not slowing down. She is cheating, sparking lightning down the haft of her pick to crack the seams, and the tunnel fills with blue light and stone dust. When a chunk of raw spirit crystal finally tumbles free, she whoops so loudly that grit sifts from the ceiling onto you both. You reach out and brush it from her cheek. She freezes, turns the colour of a forge coal, and shoves a pick into your hands. “That doesn’t count. Again!”",
      },
      {
        title: "The Seam That Sings",
        text: "Deep in the Vein, where the lamplight barely reaches, the stone grows warm and begins to hum. Qin Shuang presses her ear to it, then grins at you, sweat streaking the dust on her face. “Hear that? Thunder-iron. It sings like I do before a fight.” You work the seam together, her strikes and yours falling into one rhythm until neither of you is keeping score. The tally on the wall stops at seventy-one. When the lump of ore comes loose, crackling faintly in your joined hands, she does not pull hers away. “I counted every duel I lost for fourteen years,” she says, very low. “I don’t want to count with you.” Then, so quietly you almost miss it: “{name}.” She drops her gaze at once. “That doesn’t mean I’m not winning.”",
      },
    ],
    keepsake: {
      name: "Thunder-Iron Tally Stone",
      line: "A fist of singing ore you dug out together, scratched with her tally; she swears the count ended in a draw.",
    },
  },

  yingxue: {
    craft: "hunting",
    join: "Wind’s right for it. Keep quiet, Big Cat, and set your snares where I point.",
    scenes: [
      {
        title: "Spoor in the Frost",
        text: "Frost crunches under your knees as you bend a sapling down and loop the snare-wire around it. Ying Xue crouches beside you, sniffs the air, and nudges your noose two fingers lower without a word. “Hare runs with its head down, Big Cat. You set that for a deer.” She brushes snow over your tracks with a pine bough, and the two of you crawl into a drift downwind to wait. The cold seeps in. She shifts until her fur cloak covers you both and her shoulder presses warm against yours. “For the warmth,” she says flatly. “I’m practical.” An hour later the sapling snaps upright and a white spirit hare kicks in the wire. She dispatches it cleanly, then drops it in your lap. It is, you understand, the closest she will ever come to saying thank you.",
      },
      {
        title: "Her Brother’s Knot",
        text: "The night is clear enough to count every star over the ridge. You have spent the evening building a deadfall for a frost-lynx, notching the trigger stick while Ying Xue lashed the log with a knot you have never seen before. “My brother’s knot,” she says, when she catches you staring. “He tied it badly. I tie it well.” She says nothing else about him, and you don’t ask. You sit back to back in the snow to watch two trails at once. After a long while her head tips back against your shoulder. “Wind’s turned,” she murmurs, though it hasn’t. “Most people I hunt with, I leave behind sooner or later. Faster that way.” Her gloved hand finds yours in the dark and stays there. “Not you, Big Cat. You’re slow, and I’m keeping you.”",
      },
    ],
    keepsake: {
      name: "Lynx-Fang Snare Charm",
      line: "A fang from the lynx you trapped together, strung with her brother’s knot and hung on your belt without a word.",
    },
  },

  yanfeiyan: {
    craft: "logging",
    join: "Noted. Hand me an axe, Brother. Timber’s like a battle line: you find the weak point.",
    scenes: [
      {
        title: "Felling Orders",
        text: "The spirit grove smells of sap and cold resin. Yan Feiyan circles a tall ironwood like a general surveying a wall, slaps the bark twice, and points. “Notch there. She’ll fall downhill, clear of the saplings.” You take turns at the face cut, his axe and yours biting in alternate strokes, chips flying pale and sweet-smelling. He counts every stroke aloud in his ruined parade-ground voice. At sixty-four the tree groans, leans, and comes down exactly where he said, shaking snow from every bough around it. He leans on his axe, breathing hard, and fishes two squashed buns from inside his coat. “Have you eaten?” You tell him you have. He gives you one anyway. “Noted, carry on. Eat it. Nobody on my line goes hungry while I’ve a crust.”",
      },
      {
        title: "Splitting Rounds at Dusk",
        text: "By dusk the woodpile behind the barracks is taller than both of you. Yan Feiyan sets each round on the block and you split it, the axe sinking into the pale heart of the wood with a clean crack, the halves leaping apart. He stacks them in tight ranks, bark up, like men in formation. “At the Iron Gate we burned the wagon wheels,” he says, not looking up. “Then the wagons. Then we stopped burning anything.” He straightens one log that doesn’t need straightening. “Eight hundred men will sleep warm this winter. Half this pile is yours.” When the last round falls he takes your forearm in a soldier’s grip and holds it. “Never had a lord who carried timber, Brother. Don’t tell the men. They’ll start expecting it of me.”",
      },
    ],
    keepsake: {
      name: "Ironwood Ration Bowl",
      line: "Carved from the first tree you felled together; he fills it for others first, then, grudgingly, for himself.",
    },
  },

  lengshuang: {
    craft: "fishing",
    join: "We will fish. Sit quietly beside Us. Silence is the only bait worth using.",
    scenes: [
      {
        title: "An Arm’s Length of Ice",
        text: "Leng Shuang does not cut a hole in the ice; she looks at it, and it opens, a perfect black circle steaming in the cold. You bait two lines and sit on a bench of packed snow, an arm’s length apart, exactly. She says nothing for an hour. You find, to your surprise, that the silence is not cold at all. It is the kind that listens. When your line twitches she speaks for the first time. “Not yet.” Then: “Now.” You strike, and a frost-scaled spirit carp comes up thrashing silver into the grey light. She inspects it, unsmiling. “Adequate.” But when you look again, the arm’s length between you has become a hand’s width, and she does not move back. “That is all,” she says, and goes on fishing.",
      },
      {
        title: "The Ungloved Hand",
        text: "Snow falls on the lake without a sound. You have been fishing since noon, and the lantern between you hisses softly against the dark. Leng Shuang’s line has gone stiff with ice; she frees it, and when she draws her hand back you see her gauntlet is frosted white to the wrist. Wordlessly, she unbuckles it and lays it on the snow. Her bare fingers are colder than the lake. She holds them out to you, not quite looking at you, and you fold them between your palms and breathe on them until colour returns. In Frostveil, you both know, that gesture is very nearly a vow. “We have not done this before,” she says. A long silence. “I have not done this before.” Her fingers curl around yours. “Do not let go. The fish can wait. That is all.”",
      },
    ],
    keepsake: {
      name: "Silver Carp-Scale Comb",
      line: "Scales from the first carp you landed together, set in silver; she wears it beneath her crown, where no one sees.",
    },
  },

  duguxue: {
    craft: "forging",
    join: "Ha! Forge with me? Fine. You work the bellows, I hit things. Fair division.",
    scenes: [
      {
        title: "Steel With a Weak Guard",
        text: "Sparks fly every time Dugu Xue brings the hammer down, and most of them land on you. She forges the way she fights: all edge and no patience, laughing whenever the billet jumps on the anvil. “It’s got a weak guard,” she says, jabbing at the glowing steel with her tongs. “There. Hit it there.” You work the bellows until the coals roar white, then take up the second hammer and fall in opposite her, your strikes answering hers, ring after ring, until the steel stops fighting and starts to stretch. She watches the blade lengthen with real wonder. “By the Tomb. It listens to you.” She wipes soot across her forehead with the back of her wrist and grins, biting her lip. “Tonight you spar me. I want to see if I listen too.”",
      },
      {
        title: "Into the Quench",
        text: "The blade comes out of the fire the colour of a sunset, and Dugu Xue goes quiet. You have folded it together thirteen times over long hours, her hammer and yours, and now she holds the tongs as if they might break. “I came out of the Tomb with my brother’s sword,” she says. “Mine had snapped. Every blade since was someone else’s idea.” She plunges it into the quench. The water screams and boils, and steam rolls over you both. When it clears, she is looking at you, not at the steel. “This one’s ours.” Then she grabs your collar and pulls you close, near enough to taste the smoke and iron on her breath, and does not let go for a long moment. She pulls back and considers you, head tilted. “Sloppy guard,” she says, breathless and grinning. “Again.”",
      },
    ],
    keepsake: {
      name: "The Blade Called Ours",
      line: "A sword you folded together thirteen times; the first blade she has ever carried that nobody died for.",
    },
  },

  yanming: {
    craft: "forging",
    join: "Finally, a Sovereign who wants soot on his hands. Apron on. Show me those arms.",
    scenes: [
      {
        title: "Cherry-Red Sings",
        text: "The Artifact Forge is hotter than a summer noon, and Yan Ming is in her element: sleeves gone, hair knotted up with a spare file, soot to the elbows. She takes your hands before you touch a hammer and turns them over, thumbing each callus as if she were grading steel. “Mm. Decent. Soft in the palm. We’ll fix that.” She sets you on the striker’s hammer while she guides the work with her own, tapping where she wants your blow. You strike. Again. Again. “Hear that? Cherry-red sings. Straw-yellow whispers. If it goes quiet, you’ve overworked it, same as people.” When you land a clean blow she laughs, big and warm, and leans her bare forearm on your chest to inspect the edge. “Not bad, Sovereign. Not bad at all.”",
      },
      {
        title: "A Bell Without a Crack",
        text: "Late at night, with the forge banked low, Yan Ming brings out a mould no bigger than your fist. “A hand-bell,” she says lightly. “Practice. Nothing to do with anything.” You both know it has everything to do with her father’s bell, the one that cracks every time she casts it. You pour the bronze together, her hands over yours on the crucible’s long handles, the metal sliding into the mould like liquid sunlight. Then you wait, side by side on the anvil bench, her head on your shoulder. When the bronze has cooled she breaks the mould, holds the little bell up, and rings it. It sings, clear and whole. She cocks her head like she is waiting for the bell to finish humming. Then she says your name, just {name}, very softly, and rests her forehead against yours while the note still hangs in the air.",
      },
    ],
    keepsake: {
      name: "Uncracked Bronze Hand-Bell",
      line: "Small enough to fit in a palm, cast together on a quiet night; it rings true every time, and she checks.",
    },
  },

  tieshan: {
    craft: "mining",
    join: "Good. Stone’s honest work, little brother. I knock first, then you swing.",
    scenes: [
      {
        title: "Knock Twice",
        text: "Tie Shan knocks twice on the tunnel wall, listens, and nods. “Good rock. Won’t fall on us.” He knocks again a few paces on and frowns. “That one would.” He sets a timber prop there with one hand, as if it weighed nothing, and only then lets you swing. The two of you work the seam in long, even strokes, your pick loosening the ore and his enormous hands clearing the rubble faster than you can make it. He says almost nothing all afternoon. At some point a pot of stew appears on a brazier at the tunnel mouth; you never see him put it there. When the light outside turns orange, he fills a bowl to the brim and hands it to you before taking his own. “Eat, little brother. Rock’s patient. Stew isn’t.”",
      },
      {
        title: "Holding the Roof",
        text: "The groan comes from above you both. Dust trickles, then a crack runs along the ceiling, and before you have finished turning Tie Shan has set his shoulder under the cross-beam. It bows; he does not. “Prop,” he says calmly. You wedge a fresh timber beside him and hammer it tight, and only then does he step out from under, rolling his shoulder as if he had been carrying a sack of rice. You sit together in the lamplight while the dust settles. “Thirty years I’ve held one wall or another,” he says after a long time. “Always alone at the worst part.” He knocks twice on the new prop, listens, and nods. Then he knocks twice on your shoulder, the same way. “Good wall,” he says. “Good brother. We hold it together now.”",
      },
    ],
    keepsake: {
      name: "The Brothers’ Cornerstone",
      line: "A block from the seam you cut together, set into Cloudpeak’s wall; he knocks on it twice whenever he passes.",
    },
  },

  fengling: {
    craft: "cooking",
    join: "Cook? Ha! I fed twelve banners from one pot. Fetch the knives, pretty one.",
    scenes: [
      {
        title: "Baggage-Train Stew",
        text: "Feng Ling takes the Spirit Kitchen like a captured fortress. She has a cleaver in one hand, a string of dried chillies in the other, and no patience whatsoever for the cook’s neat little knives. “Baggage-train stew,” she announces. “Whatever’s left, all in one pot, and enough fire to frighten it.” She arm-wrestles you for the right to stir, cheats outrageously by pinching your wrist, and wins. You chop radish and spirit boar while she roars instructions; the pot spits red oil and the whole kitchen smells of pepper and smoke. When it is ready she blows on a spoonful and holds it to your lips. You choke. She laughs from the belly. “Too much? That’s how the banners like it. You’ll learn, pretty one.”",
      },
      {
        title: "Twelve Pleats",
        text: "Long after the kitchen has emptied, Feng Ling is still at the board with flour to her elbows, showing you how to pleat a dumpling. Her calloused fingers fold over yours, pinching the dough shut. “My mother made these in the baggage train,” she says, not loudly for once. “Twelve pleats, one for each month we stayed alive.” She watches your clumsy pleats and doesn’t mock them. You set the dumplings into the steamer together, and while they cook she leans on the table beside you, close enough that her war-silks brush your arm. She taps a floured finger on your nose. “There. Marked as war tribute.” When the steam lifts she feeds you the first one with her fingers, then takes you by the collar. “Good, my warlord,” she murmurs. “Now come and collect your share.”",
      },
    ],
    keepsake: {
      name: "Banner-Red Chilli Oil",
      line: "A crock of chilli oil you brewed together, fierce enough to make a general weep; she seals it with her banner wax.",
    },
  },
};
