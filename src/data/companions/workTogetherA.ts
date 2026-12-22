// Working side by side (game/workTogether.ts): favoured crafts, scenes and keepsakes for Lin Yue, Ye Wan'er,
// Su Qingxue, Shen Lian, Bai Ruoxi, Gu Qingcheng, Su Tang, Lu Chen, Han Feng and Fairy Yun Xi.
import type { WorkTogetherDef } from "./workTogetherTypes";

export const WORK_TOGETHER_A: Record<string, WorkTogetherDef> = {
  linyue: {
    craft: "foraging",
    join: "Me? Oh… yes. I know where the dew grass grows thickest, Senior Brother. Follow me.",
    scenes: [
      {
        title: "Dew on Her Sleeves",
        text: "Lin Yue moves up the wet slope ahead of you, skirts knotted at the knee, crouching every few steps to part the ferns with two fingers. “Not that one, Senior Brother… the leaf is too dark. It would give you a fever.” She takes the stalk from your hand and gives you one that smells of rain and green pepper instead. Her basket fills twice as fast as yours. When you find a ring of cloud mushrooms under a fallen pine, she laughs, then covers her mouth. “Su Tang calls me Little Mushroom. Please don’t tell her you found my family.” You promise. At noon she binds a thorn scratch on your wrist with a strip torn from her own hem, and keeps hold of your hand a moment after the knot is tied, pretending to count your pulse.",
      },
      {
        title: "Thunder on the Ridge",
        text: "The storm catches you both on the high ridge. When the first thunder rolls, Lin Yue’s fingers close on the hem of your robe and do not let go, even after you have pulled her under a ledge of dry stone. Rain hammers the slope. To steady herself she sorts the basket in her lap, naming each herb aloud: dew grass for fevers, spirit ginseng for blood loss, this small bitter one for a broken heart, though she has never tested it. “I used to gather only for my brother’s wounds,” she says. “Every root I picked was for someone who might die.” The thunder comes again. She doesn’t flinch this time. She leans her head on your shoulder instead. “Now I pick them hoping you’ll never need them.” A pause, very brave. “Stay like this a little, {name}.”",
      },
    ],
    keepsake: {
      name: "Storm-Ridge Herb Sachet",
      line: "Dew grass and spirit ginseng from the stormy ridge, stitched shut by Lin Yue; it smells of the day she stopped flinching.",
    },
  },

  waner: {
    craft: "alchemy",
    join: "Brewing, my saint? How domestic~ I’ll bring the poisons. You bring the audience.",
    scenes: [
      {
        title: "A Little Stage Poison",
        text: "Wan’er does not so much help at the cauldron as perform beside it. She drops each herb from a height with a flick of the wrist, as if tossing roses to a stage, and the Blood Orchid hisses and blooms violet in the steam. “Every pill is a play, darling. The herbs are the cast. The fire is the director. And the toxicity,” she taps the rim with her fan, “is the twist nobody sees coming~” When your batch threatens to scorch, she steadies the flame with two fingers before you can, then pretends she did nothing at all. You catch her studying how you bank the coals, quietly, the way she watches a scheme unfold. “You brew the way you lie,” she murmurs. “Patiently. Not one wasted motion. It’s obscene, my saint.”",
      },
      {
        title: "The Antidote Act",
        text: "Late, the hall empties and the furnace sinks to a red murmur. Wan’er sits on the bench with one sleeve slipped from her shoulder, grinding a pestle slower than the recipe asks. Tonight she isn’t brewing poison. You recognise the formula only halfway through: an antidote, and a fussy one, every measure weighed twice. “Stop staring,” she says, and for once she doesn’t purr. “I’ve poisoned two suitors. I never once made anyone the cure.” She tips the finished pill into your palm and closes your fingers over it, her hand staying on yours. “If anyone ever writes you a tragic last act, {name}, you swallow this and walk off the stage. Promise me. I refuse to sit through that ending.” Then she leans in, lets her breath brush your jaw, and smiles. “Encore later~”",
      },
    ],
    keepsake: {
      name: "Crimson Antidote Vial",
      line: "One antidote pill in a crimson vial, brewed by both of you, for any ending Heaven tries to write.",
    },
  },

  qingxue: {
    craft: "forging",
    join: "One: I do not need help. Two: hold the tongs. Three: stand closer.",
    scenes: [
      {
        title: "Steel and Frost",
        text: "The Artifact Forge roars, and Su Qingxue faces it like a duelling opponent. She works the bellows to the rhythm of her sword forms, three breaths in, one out, and watches the cold iron pass from cherry to straw. “One: you strike too early. Two: you strike too hard. Three…” She takes the hammer from you without asking and brings it down, clean and exact, a note like a struck bell. “Three: like that.” When the blade comes out for quenching she lays her palm along the trough, and frost blooms across the water, so the steam rises white and hissing around you both. You tell her it is the finest quench you have ever seen. She does not answer. Her ears, you notice, have turned scarlet.",
      },
      {
        title: "The Angle of a Grip",
        text: "By now she has stopped pretending you are only her assistant. Tonight she wants to learn your grip on the hammer, the loose wrist that lets the weight do the work, and she says so very coldly, as if requesting a report. You stand behind her and set her fingers on the haft. She goes completely still. “Again,” she says when you let go. “So that I can memorise the angle.” You show her again. Her strikes soften, then sharpen, then ring true; the steel beneath them folds and folds. Sparks catch in her hair and you brush them out without thinking. She turns her head, and for a breath your faces are very close above the anvil. “Sect Master {surname},” she says quietly, without stepping away. “The iron is cooling.” Neither of you moves to save it.",
      },
    ],
    keepsake: {
      name: "Frost-Quenched Hairpin",
      line: "A slim steel hairpin you hammered together and she quenched in her own frost; she wears it on duelling days.",
    },
  },

  shenlian: {
    craft: "alchemy",
    join: "Into my hall, little Sovereign? Mind the furnace. And your hands. I’ll be watching both.",
    scenes: [
      {
        title: "A Lesson in Heat",
        text: "Shen Lian runs her hall the way an old general runs a camp: herbs ranked by potency, coals banked to the exact shade of orange she wants, and no wasted motion, least of all yours. “Too much Jade Lotus, child. You’ll have the poor patient sweating through the floorboards.” She takes your wrist to correct the pour and keeps it, thumb resting on your pulse. “Mm. Elevated. The furnace, I’m sure.” She teaches the way she flirts, fast and unashamed, and you learn more in an hour than most disciples learn in a season: how a cauldron sings a half-tone higher just before it cracks, how Spirit Grass smells when it is ready to give up its essence. When the pill comes out round and warm, she rolls it between her fingers, pleased. “Good work is never shameful, little Sovereign. Whatever the elders say.”",
      },
      {
        title: "Breath to Breath",
        text: "Tonight she brings out notes rewritten from memory, the ink still fresh where the elders burned the originals. A dual-qi elixir, she explains, without her usual teasing: two cultivators, one furnace, their qi circulated through the same flame. You sit facing each other across the cauldron, palms on its bronze flanks, and she guides your qi into hers until the fire answers both of you at once. It is harder than any battle. It is also very quiet. Her breathing slows to match yours; the steam carries the scent of lotus and warm, clean skin. When the pill forms, gold-veined and perfect, she does not reach for it. She is looking at you. “Not since my master has anyone kept pace with my flame,” she says softly. “Don’t you dare tell me that was medically uninteresting.”",
      },
    ],
    keepsake: {
      name: "Pair of Twin-Breath Pills",
      line: "Two gold-veined pills from one furnace and two breaths, sealed in a jade box she keeps unopened beside her bed.",
    },
  },

  ruoxi: {
    craft: "fishing",
    join: "Fishing. Fine. Patience is a duel too. Sit. Don’t talk.",
    scenes: [
      {
        title: "The Fish Fights Back",
        text: "Bai Ruoxi fishes the way she fights: feet planted, line held between two fingers, eyes on the water as if it might strike first. She does not talk. Neither do you. The river slides past, cold and green; a heron lands upstream and leaves again. Then her line snaps taut and she is on her feet in one motion, wrist turning, giving line, taking it back. The jade carp breaks the surface, thrashing silver. “Nine runs,” she says through her teeth. “Ten.” She lands it, kneels, and to your surprise slips the hook free and lets it go. “It fought well.” She glances at your empty basket. “You flinch when it bites. You strike before it commits. Same mistake as your left guard.” A pause. “Fixable.”",
      },
      {
        title: "Ice in Frostveil",
        text: "Mist lies on the water at dawn. Ruoxi has brought two cups and a flask of wine, which she pours without comment and hands you without looking. Your floats bob side by side. After a long while she speaks, low. “In Frostveil we cut holes in the lake ice. My grandmother took me every winter. She said a fish teaches what a sword cannot. Waiting.” It is more than she has ever said about home. Your line jerks; you do not flinch. You wait for the fish to commit, then strike clean, and land a frostfin as long as your forearm. Ruoxi looks at it. Then at you. “Good,” she says, and it lands like a blow. She shifts along the bank until your shoulders touch, and leaves them touching. “Don’t mention it. Ever.” You don’t. You don’t move away either.",
      },
    ],
    keepsake: {
      name: "Frostfin-Bone Fishhook",
      line: "Carved from the first frostfin you landed without flinching; she counts it as one win to you, and says nothing more.",
    },
  },

  qingcheng: {
    craft: "scribing",
    join: "Ink and paper, my lord? My oldest trade. Let us see whose hand is steadier.",
    scenes: [
      {
        title: "A Copyist’s Hand",
        text: "Gu Qingcheng grinds the ink herself, slowly, sleeves pinned back, until the stick has given up exactly as much black as she wants. Then she watches you brush your first talisman and says nothing, which is worse than criticism. “Your strokes are honest,” she offers at last. “Honest strokes are easy to forge. Here.” She draws the same sigil beside yours, and her line is so fine and so certain that the paper seems to warm beneath it. “Nine years I copied the Patriarch’s ledgers by lamplight. He never once looked at my face. Only my handwriting.” She blots the talisman with a fingertip and smiles at the worst possible moment. “You keep looking at mine, my lord. I’m entering that in the ledger. Interest accrues.”",
      },
      {
        title: "Terms in Vermilion",
        text: "Tonight the talisman is one she designed herself: a warding seal in two halves, each brushed by a different hand, so that it holds only while both are present. “A contract,” she says, “in the oldest sense.” She sits close enough that her sleeve lies across your wrist. You brush the first half in vermilion; she brushes the second, and where your strokes meet she lets her line follow yours a hair too long, deliberate as a signature. The ink flares faintly gold and settles. “There. Terms agreed.” She does not move her hand. “You realise I usually set the terms, my lord. I find I don’t mind that you wrote half of these.” Her voice drops. “Don’t tell Wan’er. She would never let me hear the end of it.”",
      },
    ],
    keepsake: {
      name: "Two-Hand Warding Seal",
      line: "A warding talisman brushed half by each of you; Qingcheng calls it the only contract she has ever signed gladly.",
    },
  },

  sutang: {
    craft: "cooking",
    join: "Cooking with the Sect Master? Between you and me, the kitchen will talk for weeks!",
    scenes: [
      {
        title: "Gossip in the Steam",
        text: "Su Tang commands the sect kitchen like a general with a ladle, chattering the whole time. “They say the east cook waters the wine. Between you and me, both gate guards are courting the same laundress. You didn’t hear it from me.” Meanwhile her hands never stop: rice rinsed until the water runs clear, spirit minnows split and boned in three flicks each, scallions sliced so thin you could read through them. “Not like that, you’ll bruise it! That minnow’s worth four cups of tea, at least.” She slaps your hand away from the pot, then guides it back with hers on top, showing you how to stir without breaking the grain. The porridge comes out silky. She tastes it off your spoon and beams. “Ten cups. Maybe twelve. Don’t tell anyone you’re good at this.”",
      },
      {
        title: "Flour on Her Nose",
        text: "Past midnight the kitchen is empty but for the two of you and a tray of osmanthus cakes cooling by the stove. Su Tang has flour on her nose and has not stopped talking in an hour. Then, mid-sentence, she stops. “I was left on the steps of a tea house,” she says, flat and quiet. “Nobody ever cooked for me. I cooked for everyone. That was the job.” She pushes a cake towards you. “This one’s yours. Nobody else gets it. Not even Little Mushroom.” You brush the flour from her nose with your thumb. She goes very still, then very pink, and the chatter comes back all at once, too fast, about honey prices and the moon. But she leans into your side while she talks, and she doesn’t lean away.",
      },
    ],
    keepsake: {
      name: "Crock of Osmanthus Honey",
      line: "Honey cooked down together from terrace blossoms, sealed with both your thumbprints; the one thing Su Tang refuses to price in cups of tea.",
    },
  },

  luchen: {
    craft: "logging",
    join: "Woodcutting with you, Big Brother {surname}? Yes! Master always said honest work tempers the heart!",
    scenes: [
      {
        title: "Every Swing Counted",
        text: "Lu Chen attacks the grove as if it had insulted his master. Bark flies, chips fly, and he shouts the count of every swing until a pheasant bolts in protest. You show him how to read the grain of the spirit bamboo, where it wants to split, and to let the axe fall there instead of everywhere at once. He stares as the stalk parts clean in one stroke. “Big Brother! It’s like sword work! You don’t fight the wood, you find its opening!” He tries it, misses, tries again, and gets it, and the grin on his face could light the whole mountain. Before he takes the next tree he bows to it, solemnly. You raise an eyebrow. “Master always said thank what feeds you,” he explains, red to the ears. You bow to the next one too.",
      },
      {
        title: "Two Practice Swords",
        text: "These days you swing in rhythm, his axe and yours ringing on the ironwood in turn, steady as a heartbeat. At rest he sits on the felled trunk with a whittling knife and an offcut, and works at it longer than you have ever seen him sit still. “Master carved my first practice sword from a fence post,” he says. “He said every swordsman should know the weight of wood before steel.” He looks at the offcut, then at you, suddenly shy. “I thought we could carve two. One each. From the same tree.” So you do, side by side until the light goes, shaving the grain down until the blades balance in your palms. He raises his. You raise yours. They knock together with a hollow, cheerful sound. “Brothers,” he says, and his voice cracks only a little.",
      },
    ],
    keepsake: {
      name: "Twin Ironwood Practice Swords",
      line: "Carved side by side from one ironwood trunk; Lu Chen salutes his every morning before dawn practice.",
    },
  },

  hanfeng: {
    craft: "mining",
    join: "Down the hole, kid? Heh. Bring a lamp. I’ll bring the gourd.",
    scenes: [
      {
        title: "Lamp and Pick",
        text: "The shaft is cold and smells of wet stone and old iron. Han Feng swings his pick one-handed, wine gourd bumping at his hip, and the copper ore comes away in fist-sized chunks as if the mountain owed him money. “Not with your arms, kid. Back and legs. Arms are for drinking.” He corrects your stance with a shove that nearly drops you on your seat, then laughs until the lamp flame shakes. You find the rhythm: strike, pry, breathe the dust out through your nose. Near the end of the second hour he sits on an upturned bucket, taps the gourd twice, and passes it over. The sorghum burns all the way down. “Good. You don’t complain. A man who doesn’t complain in a hole is a man you can stand a watch with. Heh.”",
      },
      {
        title: "Thirty-One Strikes",
        text: "Deep in the vein the lamp makes a small gold room in the dark. Han Feng is quiet tonight. When he strikes the cold iron he counts under his breath, and after a while you realise he stops each time at thirty-one. “Black Reed Pass,” he says at last, not looking at you. “Thirty-one men held it. I came back. They didn’t.” He swings again. Thirty-one. Then he holds out the pick. “Thirty-two’s yours, Sect Master. Somebody ought to strike one for the living.” You take it and strike, and the rock rings and splits, and a seam of clean grey metal shows in the lamplight. He grunts, taps the gourd twice, pours a splash on the stone for the dead and passes you the rest. “They’d have liked you,” he says roughly. “Heh. That’s all you’re getting.”",
      },
    ],
    keepsake: {
      name: "Cold-Iron Gourd Stopper",
      line: "Cut from the seam you split with the thirty-second strike; Han Feng swears his wine tastes better for it.",
    },
  },

  yunxi: {
    craft: "farming",
    join: "Tend the terraces with you, Young Master {surname}? How unexpected. I would like that.",
    scenes: [
      {
        title: "Mist Over the Terraces",
        text: "Fairy Yun Xi works the herb terraces barefoot, hems tucked up, with a patience that makes the soil itself seem to slow. She lets her mist settle over the rows like a held breath, and the Jade Lotus seedlings lift their heads in it. “You plant too deep, Young Master {surname}. A seed is like a child: it wants to be covered, not buried.” Her fingers press the soil beside yours, light and exact, and she smiles faintly at her own comparison. “I raised two in my valley. One grew towards the sun, and one towards a voice in a ring.” She does not explain, and you do not ask. You only work beside her until the row is finished and her mist has drifted, quite deliberately, close enough to cling to your sleeves.",
      },
      {
        title: "What She Wants",
        text: "Harvest morning. The Jade Lotus you planted together has come up in pale green rows, and Yun Xi walks them slowly, touching each bud as if greeting old friends. You ask her, simply, what she would like to plant next season. She stops, one hand still on a bud. “The valley asks me what it should plant,” she says. “Every spring, for a century. I tell them by the colour of the mist.” She kneels in the wet soil and thinks about it as carefully as she once thought about her own vows, long enough for the dew to dry on the nearest leaves. Then she takes your hand and presses a lotus seed into the palm. “This. Here. Beside you.” Her mist has drawn in until the two of you stand inside a small white room of it, the rest of the mountain gone. She does not let go of your hand. “Forgive me, Sect Master. I have lived too long to pretend I meant only the lotus.”",
      },
    ],
    keepsake: {
      name: "Strand of Lotus Seeds",
      line: "Seeds from the first Jade Lotus you grew together, strung on mist-silk thread; Yun Xi wears it where her sleeve hides it.",
    },
  },
};
