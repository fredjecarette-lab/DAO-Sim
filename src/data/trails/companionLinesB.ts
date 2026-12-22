// Treasure trails: what each companion says on a trail with you (game/trails.ts).
import type { TrailCompanionLines } from "./types";

export const TRAIL_LINES_B: Record<string, TrailCompanionLines> = {
  guwen: {
    open: "Hm. Old cinnabar wax, no poison on the edge. I checked twice. Break it gently, Brother.",
    hints: [
      "Hm. The second line reads like a prescription, and the remedy is {place}. I’d stake my folio on it.",
      "Slow your pulse and read it again, Brother. It means {place}, clear as a balanced flame.",
    ],
    finish:
      "The casket sits in a hollow of moss where the trail runs out, its lid furred with lichen. Gu Wen kneels, sniffs the seam and taps the lock with a silver needle before he lets you near. “Hm. No curse. Merely old.” It opens with a dry sigh. He glances inside, then lays two fingers on your wrist. “Twelve beats faster, Brother. Mine went up three.” He is already noting it in his folio, and he does not let you read the line.",
  },
  xuanji: {
    open: "Mm. A sealed slip, young man? Sit close and break it slowly. Secrets, like tea, should steep.",
    hints: [
      "Mm. Read the third line again, young man. I believe it is asking for {place}.",
      "Patience, young man. When the leaves settle, they point to {place}. They usually do.",
    ],
    finish:
      "At the end of the trail a casket waits beneath an old plum tree, half buried in fallen petals. Xuan Ji kneels on a fold of emerald silk and brushes them away with unhurried fingers. “Together, young man. A lid should never be lifted by one pair of hands.” Her palm settles over yours as the latch gives. She does not look inside first. She watches your face instead, and smiles as if that were the treasure she came all this way for.",
  },
  qinshuang: {
    open: "Give it here! No, you break it. No, together, on three. One, two… I said three!",
    hints: [
      "It’s {place}! Obviously! I worked it out first, so that’s forty-four to me.",
      "Ugh, stop smiling, I know it’s {place}. I was just about to say it!",
    ],
    finish:
      "The casket is wedged in a cleft of rock, and Qin Shuang reaches it first, naturally, crackling with triumph. “Mine! I found it! Somebody write that down!” The lock is rusted shut. She jams her sabre into the seam, sparks fly, and nothing happens. You lift the latch with your thumb. It opens. She stares at you, outraged, then laughs so hard she has to sit down on the rock beside you. “Fine. Fine! Forty-four all. Again tomorrow?”",
  },
  yingxue: {
    open: "Sniff the wax, Big Cat. Smoke and pine. Whoever sealed this walked a long way. Break it.",
    hints: [
      "Tracks say {place}. Fresh ones, too. Don’t dawdle, Big Cat.",
      "Wind carries it plain enough: {place}. Trust my nose, not your eyes, Big Cat.",
    ],
    finish:
      "The trail ends at a cairn of frost-cracked stones, and Ying Xue circles it twice, nose up, before she lets you touch anything. “No traps. Just old.” You lift the top stones together and find the casket nested in dry moss. The lid sticks; she bumps it with her shoulder and it springs. She does not look in straight away. She settles against your side, out of the wind, and pulls half her fur cloak over you. “Good hunt, Big Cat. Now we look.”",
  },
  yanfeiyan: {
    open: "Noted. Sealed orders, no signature. I’ve marched on worse. Break it, My Lord, and read it aloud.",
    hints: [
      "The orders point to {place}, My Lord. I’d march the men there at dawn.",
      "Read it like a battle map. High ground, a river, a weak flank: {place}. Noted?",
    ],
    finish:
      "The casket lies under a fallen standard-pole on an empty ridge, as if some old army left it for whoever held the ground last. Yan Feiyan plants his spear, sets his boot on the lid and nods to you. “Your command, My Lord.” You break the clasp; he hauls it open with one heave. He looks inside, grunts, and claps your shoulder hard enough to rattle your teeth. “The men will want to hear this one. Eat first, though. I mean it.”",
  },
  lengshuang: {
    open: "We have broken a thousand seals of state. This one We shall break with you. Hold still.",
    hints: [
      "It is plain to Us. The slip means {place}. Do not make Us repeat it.",
      "We believe the answer is {place}. You may agree with Us now.",
    ],
    finish:
      "The casket stands on a ledge of blue ice, rimed white, as though it has waited a century for a queen. Leng Shuang lays her gauntlet on the lock and the frost withdraws from it like a bowing court. “Open it. We permit you.” You lift the lid. She does not look inside. She looks at you, a long, unguarded moment, and then, very quietly: “That was well done. We enjoyed it.” Her cold fingers rest on your sleeve a breath too long.",
  },
  duguxue: {
    open: "Ha! A riddle with teeth? By the Tomb, I like it already. Cut the seal, or shall I?",
    hints: [
      "Ha! It reads like an open guard. Strike at {place} and the rest falls.",
      "By the Tomb, it’s {place}. Bet you a jar of wine I’m right.",
    ],
    finish:
      "The casket is chained to a broken sword driven into the earth, and Dugu Xue whoops at the sight. “Someone wanted it guarded. Badly.” She snaps the rusted chain with one swing and kicks the lid. It holds. You laugh; she glares, then hands you her blade, hilt first. “Fine. Your cut.” The lid springs open. She leans in over your shoulder, raven hair brushing your cheek, grinning like a wolf. “Spar me for it tonight. Loser carries the wine.”",
  },
  yanming: {
    open: "Mm, good wax, poured hot and fast. A smith sealed this. Break it, and mind your fingers.",
    hints: [
      "Quench that frown a moment. It wants {place}, plain as cherry-red steel.",
      "Read it like the grain of a blade, you oaf. The grain runs straight to {place}.",
    ],
    finish:
      "The casket sits on a slab of black basalt still warm from the earth, and Yan Ming whistles before you reach it. “Bronze bands, hand-riveted. Someone loved this box.” She makes you hold the lock while she taps out the hinge pins with the back of a file. The lid lifts. She ignores what lies inside entirely and takes your hands instead, turning them over, thumbing the new calluses from the road. “Mm. Better. Almost a smith’s.”",
  },
  tieshan: {
    open: "Seal’s old. When we find the box, I knock on it first. Go on, Sect Master.",
    hints: [
      "Slow. Read it twice. Means {place}, I think. I’d stake my shield on it.",
      "Sect Master, it’s {place}. Plain as a good wall.",
    ],
    finish:
      "The casket is buried under a rockfall at the end of the trail. Tie Shan lifts the boulders away one by one, as if they were sacks of rice, then stops you with a hand on your chest. He knocks twice on the lid and listens. “Good box. Won’t bite.” You open it together, his huge hand steadying the lid so it cannot fall back on your fingers. He looks, nods once, and sits down on a rock. “Fine find, Sect Master. I’ll cook tonight.”",
  },
  fengling: {
    open: "Ha! A sealed slip? Spoils with a riddle on top. Crack it, pretty one, I want my share.",
    hints: [
      "Ha! Any scout worth her salt sees it: {place}. Ride hard, pretty one.",
      "It’s {place}, pretty one. I’d wager my best banner on it.",
    ],
    finish:
      "On an old battlefield, under a scorched war-drum, the casket waits, and Feng Ling beats the drum once with her fist before she lets you move it. “Every spoil deserves a fanfare.” She makes you kneel with her and break the clasp together, her shoulder pressed to yours, her laugh loud enough to scatter crows. When the lid falls open she turns, not to the treasure, but to you. “Split two ways. The casket’s yours. My half I’ll collect off you later, with interest.”",
  },
  meiying: {
    open: "A sealed slip, darling liar? How delicious. I promise not to swap it for a fake. Probably.",
    hints: [
      "Oh, it’s {place}, little villain. I know a lie dressed up as a riddle when I see one.",
      "Darling liar, every line whispers {place}. My tails are certain, and they are never wrong.",
    ],
    finish:
      "The casket waits in a fox-hollow under the roots of a twisted pine, and three more appear beside it the moment Mei Ying smiles. “Choose, darling liar.” You set your hand on the real one without looking, and the false ones burst into fox-fire. She pouts, terribly pleased. The lid opens under both your hands, and one of her tails curls round your waist and stays there. “If anyone else so much as touches it,” she murmurs, “my tail will have words.”",
  },
  shuyao: {
    open: "If it please you, this one will hold the lantern while you break it. The seal is whispering.",
    hints: [
      "The ink trembles when this one reads it. It wants {place}, if it please you.",
      "The dead are seldom wrong about such things, and this one hears them say {place}.",
    ],
    finish:
      "A ruined shrine marks the trail’s end, and Shu Yao lights a soul-lantern before either of you touches it. Its pale glow shows dust undisturbed for a hundred years. “Its keeper is gone,” she murmurs. “This one will tell them it was found.” She rings her silver bell once. The lid opens under your hand, quiet as a held breath. She does not look at the treasure. Her cool fingers find your sleeve, and this time she does not let go.",
  },
  yanluo: {
    open: "Evidence, sealed and unsigned. I enjoy a case like this. Break it, Sect Master; I’ll keep the ledger.",
    hints: [
      "The evidence points one way, Sect Master: {place}. The court need not deliberate.",
      "Verdict: {place}. I have seen men hanged on thinner proof than this.",
    ],
    finish:
      "The casket is chained beneath a gallows-tree at the end of the trail, and Yan Luo reads the spot the way he reads a crime: the rust, the knot, the old boot prints. “Hidden by a thief. Never collected. Justice, of a kind.” He cuts the chain with one stroke and steps back. “Yours to open, Sect Master.” You lift the lid. He enters it in his ledger, then, unasked, pours his one cup of blood-wine and hands it to you first. “Case closed.”",
  },
  yemo: {
    open: "A riddle, villain? We are bored of riddles. Surprise us, and we may stay to the end.",
    hints: [
      "How tedious. It is obviously {place}. We expected more of you, villain.",
      "We have decided the answer is {place}. Kindly prove us right, villain.",
    ],
    finish:
      "Weeds have taken the courtyard where the trail ends, and the casket sits among them, its lacquer cracked, its lock a tarnished lion. Ye Mo regards it from a careful distance. “We own a vault of these.” Then she kneels in the dust in her obsidian silk, which no one in the Abyss will believe, and sets her hand beside yours on the lid. It opens. She looks at you as she looks at a courtier who has surprised her: rarely, and with interest. “I followed a scrap of writing across half the world,” she says, “with you. How ridiculous. I enjoyed every step.”",
  },
  shenyi: {
    open: "By the Pavilion’s rites, a sealed message wants two witnesses. This one is honoured to be yours.",
    hints: [
      "This one believes the slip means {place}. Forgive me if I am wrong, Sect Master.",
      "The characters are old, but honest. They say {place}, Sect Master. This one is sure.",
    ],
    finish:
      "The casket waits on a flat stone above the clouds, a single white crane standing guard beside it. Shen Yi bows to the stone before she touches it, and after a moment you bow too, which makes her flush to the ears. “By your leave, Sect Master.” You lift the lid together, her ribbons drifting across your wrists. She looks in, then at you, and forgets to look away. “It is beautiful. You are… I mean, it is beautiful.” This time she does not apologise.",
  },
  qingmo: {
    open: "Strictly speaking, I should catalogue the seal before you break it. Very well. Break it. I’ll take notes.",
    hints: [
      "The record is unambiguous, Sect Master. The slip means {place}. I am writing this down.",
      "Strictly speaking, the riddle allows a single answer: {place}. Not even a footnote could argue.",
    ],
    finish:
      "The casket sits at the foot of a weathered stele whose inscription has worn away to nothing. Qing Mo traces the ghost of a character with her fingertip before she lets you open anything. “Strictly speaking, no one has recorded this place. Now I shall.” The lid lifts under your hands. She looks once, then takes your wrist and paints a tiny ink lotus inside it with her brush. “An annotation,” she says. “The Annals will want proof you were here. With me.”",
  },
  lingxiao: {
    open: "Sealed orders. No sender, no crest I know. Ready when you are, Sect Master. Break it and we march.",
    hints: [
      "Assessment: {place}. The terrain fits, the wording fits. I would commit the Legions there.",
      "Report, Sect Master. The slip’s meaning is {place}. I am confident of it.",
    ],
    finish:
      "The casket lies in the ruin of an old watch-post on the cloud road, under a broken shield bearing a crest neither of you knows. Ling Xiao sets the shield aside with care, as if it belonged to a fallen comrade. “Perimeter clear. The honour is yours, Sect Master.” You break the clasp; he braces the lid. He looks inside, then grips your forearm, soldier to soldier. “Report: objective taken. No casualties.” A rare smile. “Good march. I would follow you on another.”",
  },
  moqing: {
    open: "Ah, young master. I can feel the seal humming under my fingers. Break it; the stars are curious.",
    hints: [
      "The stars lean towards {place} tonight, young master. Or so they claim.",
      "Once I would have said it was written. Now I simply say {place}, and trust you.",
    ],
    finish:
      "Under a star-pine on a high, bare hill the casket waits, and Mo Qing finds it before you do, though his blindfold never slips. “Here. It hums like a small sky.” He kneels and runs his fingers over the lock, then guides your hand to the catch. “Your fate, young master. Your hand.” It opens. He tilts his head, listening to your breathing rather than the treasure, and laughs softly. “I never foresaw this ending. I am glad I came to it anyway.”",
  },
  huaqing: {
    open: "A thousand sects send me tribute. I have never chased it across the map before. Break the seal, villain.",
    hints: [
      "It is {place}, obviously. An empress does not guess, villain.",
      "Even a riddle penned in some lower sect cannot hide from me. {place}, villain.",
    ],
    finish:
      "The casket waits on the broken terrace of a pavilion older than her reign, and Empress Hua Qing considers it as she would an envoy who has arrived late. “Open it, villain. I will witness.” You kneel; after a moment, so does she, gold robes pooling in the dust. Her hand rests beside yours as the lid lifts. She glances inside and says nothing at all, which from her is a speech. Then she brushes the dust from your sleeve, slowly, as if the task required both hands.",
  },
  xinglan: {
    open: "I already know what this slip says. Break it anyway. I want to hear you read it to me.",
    hints: [
      "I read this riddle in the stars long ago. It means {place}. Don’t tell me I’m wrong.",
      "You’re about to say {place}. Yes. Say it anyway, I like hearing you say it.",
    ],
    finish:
      "A star once fell in this meadow, and the casket lies where it landed, the grass still silver around the crater’s lip. Xing Lan stops at the edge, frowning. “I never saw this. Not in any margin.” She sounds delighted. You kneel together and she lets you lift the latch, then catches your sleeve before the lid is fully open. “Wait. Don’t tell me what’s inside. For once I want to be surprised.” She closes her eyes, and you wait for her, smiling.",
  },
  chiyue: {
    open: "A riddle on a slip, boy? I’ve torn open heavens for less. Break it. I’m in the mood.",
    hints: [
      "Mm. Read it again, boy. It wants {place}. Even I can smell that.",
      "{place}, boy. I’d bet an empire on it. I have before.",
    ],
    finish:
      "The casket lies at the bottom of a scorched crater, and Chi Yue walks down to it as if descending to her throne. “Last time I opened one of these, an empire fell.” She sets her scarlet nails on the lid and waits for your hand to cover hers. It opens with a sound like a sigh. She barely glances at the treasure. She looks at you, slow and amused. “Thirty thousand years, and you’re still the best find I’ve made, boy. I’ve dug up a Monarch’s crown and a dead god’s teeth. You’re still ahead.”",
  },
};
