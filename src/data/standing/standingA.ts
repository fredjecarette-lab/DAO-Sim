// Who is at the finished things today, part A: the sugar cabinet, Lady Comb, Auntie, the Widow's Whiskers, the Big Goose,
// the Wicker Widow, the Climbing Cupboard, the Sign, the Cloudpeak Lion and the Listening Bench.
import type { Standing } from "./types";

export const STANDING_A: Record<string, Standing> = {
  linyue: {
    at: "alchemy_hall",
    seen: [
      { who: ["guwen"], line: `Gu Wen has written up the Sugar Cabinet for a learned journal. He’s measuring the {nick}. “It hasn’t a sound leg on it,” he murmurs, and he puts that down, with evident approval, under Method.` },
      { who: ["ruoxi"], line: `Bai Ruoxi has drunk something black, all of it, standing to attention. She’s allowed to choose. She’s been in front of the cabinet for a quarter of an hour now, with her hands behind her, as if it were a parade.` },
      { who: ["yunxi"], line: `Fairy Yun Xi has come over from Azure Mist to see how the ward’s getting on. She reads the slate on the cabinet door, one name after another. At the chalk flower she puts out a fingertip, and doesn’t quite touch.` },
      { who: ["linyue"], by: ["3c", 1], line: `There’s one gap in the cabinet. Lin Yue’s on the step outside with a sugar pig, trying to break it in half. It won’t. She has it in her teeth and she’s looking about for somebody to pull.` },
      { who: ["sutang"], line: `Su Tang has a cough. It’s a very good cough. The boy with the slate listens to it all the way through, writes something down, and turns it round to show her. *7*, it says. She’s outraged.` },
    ],
  },
  waner: {
    at: "jade_pavilion",
    seen: [
      { who: ["huaqian"], line: `Hua Qian’s sitting on the floor opposite Lady Comb, with her chin on her fist. They’ve been staring at each other since noon. “She’s good,” says Hua Qian at last, and goes, by the window.` },
      { who: ["qingxue"], line: `Su Qingxue has found the dressing room empty but for the puppet. She looks behind her. “One: it was the wrist,” she tells Lady Comb, low and fast. “Two: I have brought my own spoon.”` },
      { who: ["meiying"], line: `Mei Ying’s doing Lady Comb’s eyes, the small one and the big one, with a brush of three hairs. “Nine hundred years of glamour, darling,” she says to the puppet, “and I’ve never once got them to look at me like *that*.”` },
      { who: [], by: ["3c", 1], line: `Somebody’s given Lady Comb a boiled sweet. She’s got it in her open hand, with a theatre ticket, a tooth, and a summons for unpaid tolls. She doesn’t look surprised by any of it.` },
      { who: ["xiewuyou"], line: `Xie Wuyou was told to wait. He’s waiting, in the good chair, across from a wooden villainess with her knees crossed. By and by he crosses his own. He seems to feel that he’s come out of it second.` },
    ],
  },
  qingxue: {
    at: "spirit_kitchen",
    seen: [
      { who: ["sutang"], line: `There’s a cake on the long table, and Auntie’s lying at the head of it on her cloth. Su Tang’s sitting on her own hands. “I’m only LOOKING,” she tells the knife.` },
      { who: ["tieshan"], line: `Tie Shan’s been asked to cut the cake. He picks Auntie up in two fingers, as you’d pick up a wren. He does it extremely slowly. Every slice is the same, and he’s sweating, and there’s none left over for him till somebody notices.` },
      { who: ["yanming"], line: `Yan Ming’s had Auntie’s grip unwound, to see about the edge, and she’s got no further than the names. “Bao’er,” she reads out, and starts to laugh, and then she sits down on the coal box and goes through all thirteen.` },
      { who: ["qingxue"], by: ["3c", 0], line: `There’s one piece of cake left, with a plum in it. Four people have remarked on this. Su Qingxue studies the ceiling. “It would be wasteful,” she says, to nobody, and her hand’s already on the plate.` },
      { who: ["luchen"], line: `It isn’t anybody’s birthday. Lu Chen’s been all through the hall to make certain; and he’s come back with a mule. “She’s SEVEN!” he says. The whole table shoves up, and somebody goes for Auntie.` },
    ],
  },
  shenlian: {
    at: "alchemy_hall",
    seen: [
      { who: ["yaoling"], line: `Yao Ling’s on a stool, dusting the whiskers with a feather, a little to the left. “Good morning, Widow,” she says to them politely. She’s been told that it isn’t anyone. She thinks it’s as well to be on the safe side.` },
      { who: ["guwen"], line: `Gu Wen never looks up at the frame. He’s very careful about it. He’s put his good spectacles on not to look at it; and there’s a page open under his elbow, from Volume Two, with the corner turned down.` },
      { who: ["liuqing"], line: `Liu Qing has brought four friends from the river to pay their respects. They stand before the whiskers in a row, in silk, with their heads bent. “Chapter six,” one of them says, and all four of them sigh.` },
      { who: [], by: ["3c", 2], line: `The glass has been left open. The whiskers are back in their frame, but they’ve been put in upside down, and there’s gravy on two of them. The apprentices have agreed not to ask whose.` },
      { who: ["yanluo"], line: `Yan Luo’s been standing in front of the whiskers with his hat off. He knows an exhibit when he sees one. “Acquitted?” he says to an apprentice in due course; and on being told, he nods, and puts it on again.` },
    ],
  },
  ruoxi: {
    at: "grand_gate",
    seen: [
      { who: ["tieshan"], line: `Tie Shan has the gate watch. He’s set his great shield down against the wall, and he’s got one shoulder up against the Big Goose, only resting. The ropes creak. He begs her pardon.` },
      { who: ["qinshuang"], line: `Qin Shuang isn’t afraid of anything, and she’d like that understood. She’s only leaning on the goose to see if it WORKS. She’s been seeing for ten minutes, and she’s gone to sleep.` },
      { who: ["lengshuang"], line: `Queen Leng Shuang’s here upon a visit of state. The bands are waiting. She’s stopped under the Big Goose with her head back, and is asking, in quite another voice, who did the face.` },
      { who: ["ruoxi"], by: ["3c", 0], line: `The gate’s open by about the width of a goose. It’s letting in the snow. A new recruit goes to shut it, and finds Bai Ruoxi’s hand on the back of his collar. “Spring,” she tells him. “You never know.”` },
      { who: ["linyue"], line: `Lin Yue sent up a small boy with a fear of ladders, and she’s come to see how he’s doing. He’s got his ear against the wooden ribs. “She’s got no heart in there, Miss,” he reports. “She’s got a *sandwich*.”` },
    ],
  },
  qingcheng: {
    at: "abode",
    seen: [
      { who: ["mingyue"], line: `Ming Yue’s dozing on the window seat with her head in the Wicker Widow’s lap. “She’s got such a restful heartbeat, darling,” she says without opening her eyes. “There isn’t one.”` },
      { who: ["fengzhi"], line: `Princess Feng Zhi was shown up to the wrong room. She made her bow, and remarked upon the weather, and had got as far as the price of silk before it struck her that the lady at the window was a chair with a shawl on. She’s finishing the conversation. One does.` },
      { who: ["sutang"], line: `Su Tang’s brought up two teas. She puts one down in front of the Wicker Widow, plumps the shawl, and tells her everything that’s happened since breakfast. It’s the only person on the mountain she’s sure won’t pass it on.` },
      { who: ["qingcheng"], by: ["3c", 0], line: `The bowl on the sill’s still got a lid of steam on it. There’s a card against the spoon, in Gu Qingcheng’s hand. It says, *You’re late.* It’s been there so often that it has rings on it.` },
      { who: ["huaqian"], line: `Hua Qian’s on the roof across the yard, and she’s been watching the figure in the window for an hour. It hasn’t stirred. “Best I’ve ever seen,” she says, and she lifts one hand. The wicker one goes up. That’ll be the string.` },
    ],
  },
  sutang: {
    at: "spirit_kitchen",
    seen: [
      { who: ["ruoxi"], line: `Bai Ruoxi’s testing the rope of the Climbing Cupboard, hand over hand, with a sack of rice in it, and then two sacks. “It will take a person,” she says. The bell goes. “I KNOW it will!” says the wall.` },
      { who: ["xuanji"], line: `Matron Xuan Ji’s rung down for a little hot water, whenever it’s convenient. Eleven maids have combed their hair to send it. She has rung again, to say thank you, by name, to each of them, and it’s taking half the morning.` },
      { who: ["linyue"], line: `The bell goes, ever so softly. In the cupboard there’s a single biscuit, bandaged. “It’s from Lin Yue,” Cook says. “It’ll be for Tang.” No one’s laughing, exactly. Someone’s gone to find a very small splint.` },
      { who: ["sutang"], by: ["3c", 2], line: `A new boy’s been told to put his head in the hatch and call. He does. “Where’s Tang?” “In the bath!” shouts the first floor. “Up a TREE!” shouts the second. “Who wants to know?” says the flour bin.` },
      { who: ["baizhan"], line: `Bai Zhan’s waiting for his escort’s dinner, and he’s been left by himself with the cupboard. The bell rings. He looks round. He opens the lid. “Hello,” says Bai Zhan. “No. She’s out.” He listens. “Bad knees? Mm. Goose fat.” It lasts until the soup’s cold.` },
    ],
  },
  luchen: {
    at: "grand_gate",
    seen: [
      { who: ["hanfeng"], line: `Han Feng comes in at the gate, past the little copy of the Sign. He’s gone by before he stops, sighs, and comes back, and takes off his hat to it. “Evening, {nick},” he says. “Don’t tell the pup.”` },
      { who: ["yingxue"], line: `Ying Xue’s never needed a signpost in her life. She’s going over this one with her nose nearly on it. She licks a finger and holds it up. “The kitchen arm’s right too,” she says slowly. “It’s only right by way of the roof.”` },
      { who: ["xiuyin"], line: `Xiu Yin’s been standing at the sign for some time with a plumb line in her pocket. It’s four degrees out. She looks at the red letters going uphill. She puts the plumb line away again, and she straightens {nick}’s nail instead.` },
      { who: ["luchen"], by: ["3c", 1], line: `Lu Chen’s come home over the wall, without a boot. He goes straight to the sign with his brush, and under *He Is Not*, he puts, very neatly, *But He’s Got My Boot, So Say Hello*.` },
      { who: ["shuyao"], line: `It’s dusk, and Shu Yao has drifted up to the sign with her lantern. She reads each arm by it. “How kind,” she says in that voice like a draught. “It’s been four hundred years since anyone told me where the kitchen was.”` },
    ],
  },
  hanfeng: {
    at: "abode",
    seen: [
      { who: ["yaoling"], line: `Yao Ling has put a saucer of rain water down in front of the Cloudpeak Lion. She sat with him all morning, in case he was shy. The cat’s had it. “He’s letting her go first,” Yao Ling explains.` },
      { who: ["luchen"], line: `Lu Chen’s giving the lion’s back end a respectful brushing. He asks each person who goes past to walk up and down for him. “I’ll know those knees when I see them!” he says. You find that you’ve business in the other direction.` },
      { who: ["yanfeiyan"], line: `Yan Feiyan has counted the lion: one head, four boots, sixty-one scales, a hole by the ear. He writes that down. Then he takes out a needle and sees to the hole, and he crosses it off again.` },
      { who: ["hanfeng"], by: ["3c", 1], line: `Three recruits have got their heads up inside the lion’s hindquarters, with a candle. “A friend,” reads one of them, muffled. “With two good WHAT?” Han Feng walks by, whistling, looking at the sky.` },
      { who: ["fengling"], line: `War-Queen Feng Ling stands nose to nose with the lion. She doesn’t care for his expression. “He’s too friendly,” she says. “You couldn’t hold a pass with that.” She’s scratching him behind the ear as she says it.` },
    ],
  },
  mingyue: {
    at: "jade_pavilion",
    seen: [
      { who: ["duguxue"], line: `Dugu Xue’s on the roof, at the far end of the Listening Bench, with her fingers in her ears and her sword across her knees. Somebody’s playing a lullaby at the other end. She’s scowling like thunder. She’s been there for two hours.` },
      { who: ["liuqing"], line: `Liu Qing has sat down on the Listening Bench in the good silk, eel and all. Ming Yue’s playing something wicked, very low. You can’t hear it from here; but you can see Liu Qing’s shoulders going.` },
      { who: ["qingxue"], line: `Su Qingxue lays her palm on the long board, as instructed. “One: it hums,” she says. “Two: I do not see...” She stops. She doesn’t get to three. When the piece is over she puts her hand back, and waits.` },
      { who: ["mingyue"], by: ["3c", 1], line: `From one end of the bench to the other Ming Yue’s talking to the cook’s boy, with her hands. It’s about a duck, as far as you can tell. She sees you across the roof; and her hands do something else, only little, and go back to the duck.` },
      { who: ["moqing"], line: `Mo Qing comes up on clear nights, with his blindfold on, and sits at the end of the board. Tonight nobody’s playing. He’s put his hand on it all the same. “Rain by Thursday,” says Mo Qing. “And somebody downstairs is making eels.”` },
    ],
  },
};
