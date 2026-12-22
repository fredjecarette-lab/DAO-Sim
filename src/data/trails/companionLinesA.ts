// Treasure trails: what each companion says on a trail with you (game/trails.ts).
import type { TrailCompanionLines } from "./types";

export const TRAIL_LINES_A: Record<string, TrailCompanionLines> = {
  linyue: {
    open: "A sealed slip? Oh… Senior Brother, my hands are cold. Will you break it? I’ll read it with you.",
    hints: [
      "Senior Brother, please don’t laugh, but I think it points to {place}.",
      "It sounds like {place}, doesn’t it? I’m almost sure. Almost.",
    ],
    finish:
      "The last riddle leads you to an old shrine above the Azure Mist, where moss has swallowed the steps. The casket lies beneath the altar stone. Lin Yue holds the lantern while you prise the lid, and when the lock gives with a soft click she gasps louder than it deserves. Then she laughs, embarrassed, and tucks a strand of hair behind her ear. “We found it together,” she whispers, and slips her hand into your sleeve as if it belongs there.",
  },

  waner: {
    open: "A sealed slip, my saint? A treasure hunt~ How deliciously theatrical. Break the seal; I’ll hold the lantern and your secrets.",
    hints: [
      "Oh, darling, it’s obvious~ {place}. The playwright was lazy with this line.",
      "Mm, read it again, my saint. {place}, or I’ll eat my fan~",
    ],
    finish:
      "Moths have eaten the curtains of the ruined opera house on the Crimson river where the riddles stop, and its stage sags. The casket waits at centre stage, as if it knew its cue. Wan’er makes you kneel beside her before you open it. “Slowly, darling. Let the audience lean in.” The lid lifts with a sigh of old hinges, and she applauds, three soft claps against her fan. Then she rests her chin on your shoulder. “Take a bow, my saint. You earned your curtain call~”",
  },

  qingxue: {
    open: "One: the seal is genuine. Two: the riddles are crude. Three: I will solve them before you.",
    hints: [
      "One: read the second line. Two: it means {place}. Three: obviously.",
      "{place}. One: I checked twice. Two: I am rarely wrong. Three: go.",
    ],
    finish:
      "The last riddle brings you to a frozen waterfall on Azure Peak, where a casket sits sealed in the ice behind the falling curtain. Su Qingxue draws her sword, cuts once, and the ice parts like silk. You lift the lid together. “One: the trail was poorly written,” she says. “Two: you solved the last riddle first. Three…” She pauses, frost gathering on her lashes. “Three: I did not mind.” She lets her shoulder rest against yours, and does not move it away.",
  },

  shenlian: {
    open: "A sealed slip, little Sovereign? Mm. Old alchemists hid recipes like this. Break it gently, child, the way I taught you.",
    hints: [
      "Use your head, child. {place}. I’d wager my best furnace on it.",
      "Mm, the ink smells of old cinnabar. It wants {place}, little Sovereign, mark me.",
    ],
    finish:
      "Beneath an abandoned pill valley the last riddle opens on a collapsed herb cellar, thick with the smell of mould and ancient ginseng. The casket sits on a shelf among cracked jars. Shen Lian sniffs the lock, declares it unpoisoned, and lets you open it. The hinges give with a sour creak. She laughs, low and pleased. “Twenty years in exile, and Heaven still hides its treasures where I’d look for them.” She brushes cellar dust from your collar and lets her fingers linger. “Well hunted, child.”",
  },

  ruoxi: {
    open: "A slip. Riddles. Fine. A puzzle is a duel too. Break it.",
    hints: [
      "{place}. Read it plainly. Every riddle is only a feint.",
      "It points at {place}. I am sure. Don’t argue. Move.",
    ],
    finish:
      "The trail ends on a wind-scoured ridge, at a ring of old duelling stones half buried in snow. The casket lies beneath the centre stone. Bai Ruoxi bows to the ring first, as she always does, then sets her shoulder against the stone beside yours and heaves. The lid opens with a crack of ice. She looks at the casket, then at you, the way she looks at a stance she means to keep. “Good trail,” she says. “Acceptable partner.” Then, quieter, almost lost to the wind: “Better than acceptable.”",
  },

  qingcheng: {
    open: "A sealed slip, my lord? Someone has hidden an asset. Let us find out who, and take it.",
    hints: [
      "If I read the cipher right, my lord, the ledger points to {place}.",
      "{place}, my lord. I have broken codes far subtler than this one.",
    ],
    finish:
      "In a forgotten counting house in the Jade Metropolis, dust lies thick on the abacus beads and the ledgers have rotted to lace. The casket sits behind a false panel, exactly where Gu Qingcheng said it would be. She lets you turn the key. When the lid lifts, she writes a single line in her little book and shows it to you: ‘Entered jointly.’ “Some assets,” she says, closing the book against your chest, “are only worth having in partnership, my lord.”",
  },

  sutang: {
    open: "A sealed slip! Oh, oh, between you and me, the kitchen girls say these lead to buried treasure. Open it!",
    hints: [
      "Psst, I heard a riddle like this once, and the answer was {place}. Probably!",
      "Between you and me? {place}. Don’t tell anyone I guessed first!",
    ],
    finish:
      "Behind the old tea terraces, the riddles point under the roots of a camphor tree the gossip says is haunted. Su Tang digs with a borrowed trowel, chattering the whole time, until the trowel clinks on wood. The casket comes up muddy and heavy, and she makes you open it while she hides behind your arm. When the lid springs, she squeals, then claps both hands over her mouth. “Between you and me,” she whispers, eyes shining, “this is the best day of my whole life. Don’t tell Lin Yue.”",
  },

  luchen: {
    open: "A treasure slip, Big Brother {surname}? Like the old tales Master told! Let’s break the seal together!",
    hints: [
      "Big Brother, I think it means {place}! Master always said the answer hides in plain sight!",
      "It must be {place}! I’m nearly sure. Well, half sure. Let’s try!",
    ],
    finish:
      "The last slip sends you up to a crumbling sword shrine on a hill above the Azure Mist, where rusted blades lean against the walls like tired old soldiers. The casket lies at the foot of the altar. Lu Chen bows to it, very solemnly, before he lets you touch it. When the lid swings open he whoops, then claps you on the back so hard you stagger. “We did it, Big Brother!” He sits down on the shrine step beside you, grinning. “When I’m old, I’m telling everyone about today.”",
  },

  hanfeng: {
    open: "A sealed slip, kid? Heh. Saw a few in the guard. Usually ended in a ditch. Let’s see this one.",
    hints: [
      "Heh. Old soldier’s guess, kid: {place}. Never steered you wrong yet, have I?",
      "Reads like a patrol order. {place}. Take a swig and march, kid.",
    ],
    finish:
      "The trail ends at a burnt-out watchtower on the old frontier road, its stones black with soot. The casket is buried under the hearth, where some guardsman hid it before a battle he never came back from. Han Feng digs with his hands and lets you lift the lid. He looks for a long moment, then uncorks his gourd. “One for you, kid. One for me. One for whoever left this.” He pours the last on the hearthstones, and you stand there together while the wind takes it.",
  },

  yunxi: {
    open: "How curious. A sealed slip, Sect Master. The mist has whispered of these for a century. Shall we read it?",
    hints: [
      "I believe the slip means {place}. The mist leans that way when I ask it.",
      "{place}, I think. In all my years, riddles like this have always meant the plainest thing.",
    ],
    finish:
      "Deep in the Azure Mist Spirit Valley the riddles lead to a hidden glade, where the fog lies so thick you can only see each other. The casket rests among the roots of a spirit willow. Fairy Yun Xi kneels beside you, and the mist draws back from the lid as if to watch. When it opens, she smiles, slow and luminous. “A hundred and twenty years in this valley,” she murmurs, “and I never found this place alone.” She does not hurry to stand.",
  },

  mingyue: {
    open: "Mm, listen, darling. Even the seal hums. A little minor key, full of secrets. Let’s break it.",
    hints: [
      "The riddle has a rhythm, darling, and it lands right on {place}. Hear it?",
      "Sing it back to me. {place}. It rhymes in my heart, at least.",
    ],
    finish:
      "Reeds have choked the old boathouse on the Crimson river where the trail runs out, and the water slaps softly against rotten pilings. The casket hangs from a chain beneath the floorboards. Ming Yue plucks a single string while you haul it up, and the note rings over the water like a herald. When the lid opens she laughs, a bright little arpeggio of a laugh. “Darling, that was a whole song,” she says, and leans against you, humming the melody again, softer, as if it were only meant for you.",
  },

  huaqian: {
    open: "Slip. Sealed. Someone wanted it hidden. Good. Open it. Quietly.",
    hints: [
      "Obvious. {place}. Keep up, or I go on alone.",
      "Read it twice. {place}. Trust me. I know hiding places.",
    ],
    finish:
      "Midnight, and a rooftop in the Jade Metropolis, among cracked tiles and drying laundry. The casket is wedged beneath a stone lion’s chin. Hua Qian finds the trap on the lock before you see it, springs it with a hairpin, and steps back. “Yours.” When you open it, she watches your face, not the casket. “Pretty,” she says. You are not sure which she means. She sits on the ridge tile beside you, close enough to touch. “Attempt thirty. Still haven’t killed you. Good.”",
  },

  xiewuyou: {
    open: "A sealed slip, my lord. The Annals of Ash say every hidden treasure was once a stratagem. Let us read the hand.",
    hints: [
      "A child’s cipher, my lord. The answer is {place}, unless the author is cleverer than his brushwork.",
      "{place}, my lord. I would stake my fan on it, and I am very fond of my fan.",
    ],
    finish:
      "The burned ruins of a provincial academy are the riddle’s last answer: scorched shelves still hold the ghosts of books. The casket lies beneath a broken go board in the master’s study. Xie Wuyou studies the lock for a long moment, smiles, and taps it with his fan; it opens at once. “The author placed this stone eighty years ago, my lord, and never lived to see who would answer it.” He bows, then laughs and claps your shoulder. “A fine game, my friend. Let us play another.”",
  },

  chilian: {
    open: "A sealed slip, boy? Hm. I buried a few of these myself, centuries ago. Break it. Impress me.",
    hints: [
      "Hm. Even a boy could see it. {place}. Go before I change my mind and take it myself.",
      "{place}, boy. I’ve hidden treasure there myself. Or somewhere much like it.",
    ],
    finish:
      "Deep in the Crimson Lotus Gorge the last riddle opens on a hot-spring cave; steam curls off black water and the walls glisten red. The casket sits on a ledge just above the waterline. Chi Lian wades in without a thought for her robes and makes you follow. You open it together, knee-deep and sweating. She watches you rather than the lid. “Hm. Not bad, boy,” she says, flicking warm water at your face. “Three hundred years in this gorge, and you’re the best thing I’ve dug out of it.”",
  },

  zhaolinyu: {
    open: "A sealed slip? Noted. Let’s appraise it properly. Break the seal; I’ll read the fine print.",
    hints: [
      "Noted. Every clue in this riddle is priced towards {place}. Let’s call it a safe investment.",
      "I’ve appraised trickier lots than this. {place}, and I never overbid.",
    ],
    finish:
      "The last riddle takes you down into the cellar of a bankrupt auction house in the Jade Metropolis, beneath a dusty rostrum where no gavel has fallen in years. Zhao Linyu holds up her lantern and an imaginary paddle. “Do I hear a bid?” You open the casket, and she brings her palm down on the rostrum. “Sold, to the Sovereign.” She laughs, the quick laugh she never uses at business, and tucks her arm through yours. “Let’s call it the best acquisition of the season.”",
  },

  liuqing: {
    open: "A sealed slip, patron? Shall we say someone wanted a secret kept? Then let us break it, my dear.",
    hints: [
      "Shall we say {place}, my dear? I’ve sold secrets far easier to guess.",
      "A broker’s instinct, patron: {place}. Every whisper I’ve ever bought points there.",
    ],
    finish:
      "The trail ends in a private room above an old teahouse in the Jade Metropolis, where the paper screens have yellowed and the brazier has been cold for years. The casket sits behind a painted screen of plum blossom. Liu Qing lets you open it, and leans in the doorway to watch. “Shall we say we keep this between us, patron?” She crosses the room, straightens your collar, and smooths it flat with both hands. “I’ve bought a great many secrets. This is the first I’d rather share.”",
  },

  baizhan: {
    open: "Sealed slip. Seen a few on caravan roads. Most led nowhere. Open it, Captain.",
    hints: [
      "Road sign, Captain. Points to {place}. I’d stake my spear on it.",
      "{place}. Same as the old caravan maps. Trust the road.",
    ],
    finish:
      "The trail ends at a waystation on an old caravan road, its roof fallen in, its well long dry. The casket is lashed beneath the well’s winch, wrapped in rotten oilcloth. Bai Zhan hauls it up hand over hand and sets it at your feet. You open it. He looks, nods once, and sits on the rim of the well. After a while he says, “Bai Ke would have talked the whole way here.” He offers you the water skin. “Good road, Captain. Good company.”",
  },

  fengzhi: {
    open: "A sealed slip. We are intrigued. Break the seal, and let Us see who dared to hide something from Us.",
    hints: [
      "It is decreed that the answer is {place}. We have read worse ciphers at court.",
      "{place}. An obvious ambush, if one reads it as a game of stones. We approve.",
    ],
    finish:
      "The trail ends in a sealed pavilion in the old imperial gardens of the Jade Metropolis, where weeds crack the paving and the koi pond has gone to mud. The casket sits under the pavilion floor, stamped with a seal Feng Zhi knows. She traces it with one finger. “My grandfather’s,” she says quietly. You open it together. Just this once, she forgets to say ‘We’. “Thank you for walking it with me.” Then she straightens and slips her hand into yours. “We are pleased.”",
  },

  yaoling: {
    open: "Mm-hm! A sealed slip! Sunlight, it smells like old roots and secrets. Let’s open it, quick!",
    hints: [
      "Oh! Oh! I know! {place}! The little roots whispered it, Sunlight.",
      "Mm-hm, I’d bet a whole lingzhi cap on {place}. Well, not mine.",
    ],
    finish:
      "The trail ends beneath a lightning-split cypress on the Bamboo Sanctuary slopes, where the moss lies thick and springy. Yao Ling presses her ear to the ground, giggles, and points. The casket lies a hand’s depth down, wrapped in roots that loosen at her touch. When you open it, she gasps so hard she topples into the moss and pulls you down with her. “Sunlight!” She laughs up at the leaves, holding your sleeve. “Three hundred years, and the forest still has surprises. Mm-hm!”",
  },

  xiuyin: {
    open: "A sealed slip… mm. The seal is an array, a small one. I could… we could read it together.",
    hints: [
      "The lines converge on {place}, I think… mm. The geometry is almost elegant.",
      "If the riddle is an array, its centre is {place}. I am fairly… quite sure.",
    ],
    finish:
      "The trail ends in a ruined formation hall in the Bamboo Sanctuary, its floor carved with a great faded array. The casket sits at the exact centre, and the old lines flicker faintly as you approach. Xiu Yin kneels, traces three strokes with a fingertip, and the seal dissolves. You open it together. She stares, then looks at you, then quickly at the floor. “It was… a lovely trail,” she murmurs. “I’d like to… mm. Walk another with you.” She plays three soft notes on her flute, just for you.",
  },
};
