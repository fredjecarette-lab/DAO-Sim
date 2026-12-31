import type { Standing } from "./types";

// What the Matron, the two shouters, the ranger, the Marshal, the Queen, the swordswoman, the smith, the shield, the wolf's captain and
// the fox made with you: where each stands, and who's found at it.
export const STANDING_C: Record<string, Standing> = {
  xuanji: {
    at: "realm",
    seen: [
      { who: ["xuanji"], line: `It’s bucketing down. Xuan Ji’s in the chair by the pole, under the {nick}, with a rug on her knees and forty people round her, and not one of them’s being wise at the others. She’s asleep with her mouth open.` },
      { who: ["tieshan", "xuanji"], line: `Nobody can lift the {nick} by himself. They’d mentioned it to Tie Shan. He’s got it a foot off the ground, and he’s blue. “Very good, dear,” says Xuan Ji. “Now put it back. There’s a family under there.”` },
      { who: ["mingyue"], line: `Ming Yue has come three days’ journey to lie down under it. She’s been told that it laughs in a north wind. “Shh,” she says. A gust gets in at the crown. “*There*, darling. He’s a baritone.”` },
      { who: ["yaoling"], by: ["2o", 0], line: `Yao Ling’s on her back on the wet grass, looking up. Somebody has painted a fine day on the inside, with two birds in it. She’s counted their legs. She’s counted them again. “They’re being so BRAVE about it!” she says.` },
      { who: ["lengshuang", "xuanji"], by: ["6c", 1], line: `The Queen of Frostveil’s being shown a scuff on the crown. “That,” says Xuan Ji, “is where I let go.” Leng Shuang puts up one bare finger, and touches it. “Did it hurt?” she asks. “Not a bit, my dear.”` },
      { who: ["xuanji"], by: ["6c", 2], line: `There’s mud all round the rim of the {nick}. Pupil Tang came out this morning with a bucket and a brush. The Matron of the Springs took them off him, and sat down on the bucket.` },
    ],
  },
  qinshuang: {
    at: "martial_arena",
    seen: [
      { who: ["qinshuang"], line: `A junior’s flat on his back. He’s lost so badly that somebody’s laughing. Qin Shuang marches off, and comes back with a burnt paper tube, and puts it in his hand. She bends down. “Phut,” she says. He begins to laugh too.` },
      { who: ["lingxiao"], line: `Ling Xiao has asked to see the armoury. There’s a sabre worth nine horses, and over it, on the better hook, a scorched brown firework on a cushion that says IT WILL DO. He comes to attention. He thinks that was the sabre.` },
      { who: ["duguxue", "qinshuang"], line: `“NINETEEN!” bawls the whole yard. Dugu Xue’s sitting on the sand, looking at where her sword went. Nobody’s knocked her down since the spring. Qin Shuang’s holding out the tube at arm’s length, scarlet with joy. “It’s your TURN!”` },
      { who: ["yanfeiyan", "qinshuang"], by: ["3o", 2], line: `Yan Feiyan has read right down her list of losses, the crossed-out ones as well. He asks for the pencil. He writes one of his own at the bottom, small. Qin Shuang looks at it. For once she doesn’t shout. “Up you get,” she says.` },
      { who: ["luchen"], by: ["3c", 1], line: `Lu Chen’s holding the Phut in both hands, like a bird. He’s lost to a girl of twelve. “I read what it says inside!” he’s telling everybody. “It says UP YOU GET! It’s talking to ME!”` },
      { who: ["yanming", "qinshuang"], line: `“I could make it go off, love,” says Yan Ming, turning the burnt tube over in her fingers. “Pinch of black, new fuse.” Qin Shuang has gone white. She takes it back. “It’s FINISHED,” she says. “It’s meant to be like that!”` },
    ],
  },
  yingxue: {
    at: "grand_gate",
    seen: [
      { who: ["yingxue"], line: `The Twelfth Door’s standing wide, with the snow blowing in. You look round it. Ying Xue’s asleep in there on the floor, with the pup on her neck, and one foot out over the step.` },
      { who: ["baizhan", "yingxue"], line: `Bai Zhan’s brought up her oil. The door’s open, but he stands on the step with his cap in his hand. “It’s open,” says Ying Xue, from inside. “I can see that,” he says. *Nod.* He waits until she says it again.` },
      { who: ["lengshuang", "yingxue"], line: `The Queen of Frostveil’s lifting the latch with one finger. In, and out. In, and out. “There is no bar,” she says. “No,” says Ying Xue. “How do you know who is coming?” “They come in,” says Ying Xue.` },
      { who: ["liuqing", "yingxue"], by: ["1c", 0], line: `There’s a place low down on the planks that’s been worn smooth by two backs. Liu Qing has found it. She arranges her skirts, and sits, and leans, and something in her shoulders comes undone. “Oh, patron,” she says. “Who thought of *this*?”` },
      { who: ["sutang"], by: ["3c", 2], line: `The bells are going on the red sledge. Su Tang’s got it as far as the arch with a sack of turnips on it, and then she’s got on as well. The door flies open behind her. It’s the pup. He wants a go.` },
      { who: ["yingxue"], by: ["1c", 1], line: `There’s a dent on the outside, at knuckle height. Everybody who calls puts his hand up to it, and knocks there, and it’s got a shade deeper. Ying Xue’s been asked if she’ll have it planed. She showed a tooth.` },
    ],
  },
  yanfeiyan: {
    at: "grand_gate",
    seen: [
      { who: ["yanfeiyan"], line: `It’s Friday. Yan Feiyan’s going through {nick}’s pockets: two buns, a sock, a note that says *sorry about the drain*, and a proposal of marriage. He reads that again. He straightens the wooden collar.` },
      { who: ["tieshan"], line: `Tie Shan goes by on the wall with his shield on his back. He knocks on {nick} as he passes, twice, on the chest. He says that one gets a better answer out of him than out of most officers.` },
      { who: ["meiying"], line: `There’s snow on the wall, and somebody in a plume, looking north. Mei Ying’s been making eyes at him for a quarter of an hour. She’s let her sleeve slip. She goes up, and raps on him. “Darling,” she says bitterly, “you might have SAID.”` },
      { who: ["qinshuang", "hanfeng"], by: ["1c", 0], line: `The new lads are saluting {nick}. “He’s made of WOOD!” Qin Shuang tells them. Han Feng walks down the line behind her, very slowly. “And has he dropped his pike?” he says. “Has he sneezed? Heh. Salute him again.”` },
      { who: ["yanfeiyan"], by: ["2c", 0], line: `First frost. The bugler’s standing in the yard with the bugle under his arm. On the wall there’s a wooden glove held up, and Order 412 on it. There are eight hundred men asleep behind that. So’s Yan Feiyan.` },
      { who: ["yingxue"], by: ["2c", 2], line: `Every night somebody puts a cup of salt tea by {nick}’s boot, and by morning it’s empty. The legion’s very moved. Ying Xue has had a sniff at the cup. She looks along the wall at the goat. She hasn’t said a word.` },
    ],
  },
  lengshuang: {
    at: "realm",
    seen: [
      { who: ["lengshuang"], line: `The yaks have sat down across the north road. It’s going to blow. Overhead the Cow plays her five notes, and stops, and waits. Leng Shuang’s stopped too, with one foot in the stirrup. She gives it back the sixth, under her breath.` },
      { who: ["mingyue", "lengshuang"], line: `Ming Yue rode nine days in furs to tell them that the fourth wire’s flat. She’s been standing under it for an hour, with her hood down. “Don’t touch it,” she says. “It isn’t flat, darling. It’s *worried*.”` },
      { who: ["yingxue"], line: `Ying Xue has come in over the pass, blind, in the white, with her hand held out in front of her. She’d heard it from the ford. She stands beneath the wires till she’s stopped shaking. “Good cow,” she says.` },
      { who: ["yaoling", "lengshuang"], by: ["3o", 1], line: `The harp’s got to “Sleep, My Little Avalanche”. Yao Ling’s sitting on a yak, bundled up to the eyes, and she’s joined in. She doesn’t know the words. The Queen of Frostveil’s telling them to her, one line ahead, without moving her lips.` },
      { who: ["qinshuang"], by: ["2o", 1], line: `They’ve got the gate wedged with the block that says *Adequate*. Qin Shuang’s tried to shift it. She’s tried with a run. She sits down next to it in the snow. “What’s it take to be GOOD?” she asks the yaks.` },
      { who: ["guwen"], by: ["6c", 2], line: `Dr Gu went up to look at a frostbitten toe. The wind got up; somebody shouted “Boots!” and he found that he was lying on his face in a line of sixty people, with hold of a minister’s ankles. “Hm,” he says. “Sound pulse.”` },
    ],
  },
  duguxue: {
    at: "martial_arena",
    seen: [
      { who: ["duguxue"], line: `Dugu Xue’s stopped at the tack room door, with six pupils stacked up behind her and a stick horse under her arm. She holds him out in front. He goes in. “All clear,” she says, and then the rest of them may.` },
      { who: ["yanming", "duguxue"], line: `Yan Ming’s come over to see about a loose shoe. It’s silver, and it’s as big as a plum, and it’s on the end of a stick. She’s got her glasses on for it. “You’ve been galloping him on the cobbles, love,” she says sternly. Dugu Xue looks at the floor.` },
      { who: ["lingxiao"], line: `There are ten horses on parade today, and none of them has legs. Ling Xiao’s taking the salute. He stops in front of the one with a brass eye and a blue eye, and a bit out of his ear. “And where did you serve?” he asks him.` },
      { who: ["huaqian"], by: ["1c", 2], line: `Sir sleeps down by the gate, in case. Hua Qian came in over it at three this morning. She’s the quietest person alive. She was across the yard before she turned round, and went back, and nodded to him.` },
      { who: ["tieshan"], by: ["2c", 0], line: `A cloth dog with one ear is riding on Sir’s neck. He’s come loose. Tie Shan’s got the needle, and his tongue out. There’s one place on the dog where you’re to hold him, he’s been told. It’s exactly the size of a thumb. His isn’t.` },
      { who: ["duguxue", "sutang"], line: `“He’s had his tea,” says Su Tang. She’s been put in charge of him for an hour, and she’s got red feathers on her apron. Dugu Xue looks at the carrot. It’s been bitten. She looks at Su Tang, who’s chewing.` },
    ],
  },
  yanming: {
    at: "artifact_forge",
    seen: [
      { who: ["yanming"], line: `There’s steam up to the rafters, and a pair of boots on the big anvil. “I’m QUENCHING!” yells Yan Ming, out of the copper. It’s for anchors, that trough, it’s in the ledger. She has been quenching since four. There’s a duck.` },
      { who: ["qinshuang", "yanming"], line: `Tongs is on his stool. He dips a new blade in the bath, and taps it, and puts his ear down. “T,” he says. Yan Ming nods. She’s got her bad ear to it, and she’s watching the boy’s face. “It’s MINE!” whispers Qin Shuang. “It’s a T!”` },
      { who: ["liuqing"], line: `Liu Qing has been in every bath-house from here to the sea. She walks right round the copper one with a hand on its lip. It’s warm. “I’m told that you do *anchors*, my dear,” she says. She has brought a towel. “I feel exactly like an anchor.”` },
      { who: ["guwen", "yanming"], by: ["1o", 1], line: `Dr Gu has prescribed it for his own knees, and he’s sitting bolt upright at one end in his spectacles. They’ve steamed over. There’s a splash from the other. “Budge up, love!” says Yan Ming. “It’s made for two!”` },
      { who: ["luchen"], by: ["2c", 1], line: `The tin duck belongs to Tongs. Lu Chen has asked him if he may have a turn. He’s been very good with it; he’s said thank you; and now he’s in the big copper bath up to his chin, sailing it round the island of his own knees.` },
      { who: ["yanming"], by: ["2c", 2], line: `There’s a line scratched on the inside of the lip. The water’s not to go over that. It’s over that. Yan Ming’s got one arm hanging out, asleep, and a sword in it, and there’s a small tide going away under the door.` },
    ],
  },
  tieshan: {
    at: "martial_arena",
    seen: [
      { who: ["tieshan"], line: `Tie Shan’s in the chair. He’s got a small girl on each arm of it, three boys along the back, and the goat they call the sergeant in his lap. He’d like to get up. He’s been thinking how to put it.` },
      { who: ["meiying", "tieshan"], line: `Mei Ying sits in everything. She’s sat in the Sovereign’s seat, and an emperor’s. She walks round the black chair with her tails twitching; there’s a dent in the cushion. “It’s *taken*, darling,” she says, and goes and sits on the step.` },
      { who: ["lengshuang", "tieshan"], line: `The Queen of Frostveil’s looking at a square black chair as wide as a cart. “In that,” she says, “I should look like a pea.” “It’d take two,” says Tie Shan. She considers him. She has decided that it was arithmetic.` },
      { who: ["sutang"], by: ["2c", 0], line: `It’s the seventy-first day. Su Tang’s come across the sand with three turnip dumplings under a cloth. She puts them on the arm of the chair. She’s never asked him why it’s three. She puts out a fork, and goes and looks at the wall.` },
      { who: ["yanfeiyan", "tieshan"], by: ["2c", 2], line: `Yan Feiyan has read what it says on the list by the chair. *Gate:* and then a name. He’s an old gate man himself. He takes his hat off to it. “That’s the right one,” he says. “Mm,” says Tie Shan.` },
      { who: ["duguxue"], by: ["1c", 1], line: `There’s a place behind the chair where the wood’s gone smooth. It’s where one stands and leans. Dugu Xue was only passing. She’s got both elbows there, and her chin on them, and she’s told him everything as far as last Tuesday.` },
    ],
  },
  fengling: {
    at: "realm",
    seen: [
      { who: ["fengling"], line: `Feng Ling’s walking down the middle of {nick} in her socks, all hundred and twenty paces, with a kettle, and there’s a banner’s worth of people on either side who are leaning out of the way. “WHO HASN’T GOT ANY?” she’s asking.` },
      { who: ["yanfeiyan"], line: `He’s got a bowl, and there’s soup in it, and he’s sitting at a hundred and twenty paces of table with the lamps going away on both sides of him. Yan Feiyan has tried to count the spoons. He got to two hundred, and had to go outside.` },
      { who: ["baizhan"], line: `Bai Zhan’s crouched down with a lantern, going along the legs. There are forty-eight of them. He gives each one a shove. “Ferry deck, that bit,” he says, with his hand on a plank. “I’ve been on her.” He pats it. It’s what he’d do to a horse.` },
      { who: ["fengling", "lengshuang"], by: ["3c", 0], line: `Nobody sits at the ends. It’s so that there’s no head to it. The Queen of Frostveil had walked all the way along to one, from habit. “SHOVE UP!” says Feng Ling. Six riders do. Leng Shuang looks at the gap. She gets a leg over the bench.` },
      { who: ["mingyue", "fengling"], by: ["eve", 2], line: `Ming Yue has dropped a chopstick. She’s been gone some time. “Darlings,” she says, from beneath {nick}, “it’s *lovely* down here. There’s a cushion. There’s a lamp.” Feng Ling has gone the colour of her own banner. “THAT’S PRIVATE,” she says.` },
      { who: ["tieshan"], by: ["3c", 2], line: `Whoever washes up sits at the head. Tie Shan did three hundred and sixty bowls last night, by himself, before anyone could stop him. He’s up there now, at the far end, very small and clean, with his hands folded. He doesn’t know what one does next.` },
    ],
  },
  meiying: {
    at: "jade_pavilion",
    seen: [
      { who: ["meiying"], line: `The belt’s off, and it’s hanging on the back of her door with eight empty hooks. Mei Ying’s sitting on the boards in her shift with her own one tail round her feet, eating toast. She sees you looking. She doesn’t put it out.` },
      { who: ["yingxue", "meiying"], line: `“One,” says Ying Xue. She’s looking at Mei Ying’s back. “I’ve eight more on a hook,” says Mei Ying, very high. “Mm.” The wolf girl sniffs. “That one’s warm.” It’s only when she’s been gone for an hour that Mei Ying turns to you. “Was that NICE?”` },
      { who: ["sutang", "meiying"], line: `Su Tang came up to do the grate, and she’s stopped at the door. She’s got the belt round her over the apron. She gives it a bit of a swing. It goes *clink*, eight times. “Darling,” says Mei Ying, from the bed, “from the HIP.”` },
      { who: ["yaoling"], by: ["2c", 2], line: `There are two voles on the pillow, with a note. Yao Ling’s reading it, holding it the wrong way up. “It’s from the kits!” she says. “They’ve grown so BIG! Hook’s got a wife!” It’s only a footprint. She’s quite sure, though.` },
      { who: ["hanfeng"], by: ["3c", 0], line: `Elder Fang’s wig was a tail for a time, and it has now come home. He’s wearing it. Han Feng’s behind him on the Pavilion stair. “Suits you, sir,” says Han Feng. “It’s got a bit of a wag to it. Heh.”` },
      { who: ["meiying", "mingyue"], by: ["3c", 2], line: `There’s a noise like a goose going down a flight of stairs. The dog in the yard doesn’t lift his head. Next door Ming Yue puts down her cup. She’s got perfect pitch, and she’s been waiting for it since breakfast. “*There* she is,” she says.` },
    ],
  },
};
