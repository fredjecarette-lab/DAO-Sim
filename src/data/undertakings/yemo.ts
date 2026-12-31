// Empress Ye Mo's undertaking: a carousel without one thread of illusion in it. Kept from her own files: Minister Gao's
// eighty years of gutters, Yan Luo and his ledger, the Rain Shaft (rain once a century, next in nine years), the bronze
// chains of the tribute cages, that she always leaves before the end, and three notes somebody hummed over her hair.
import type { Undertaking } from "./types";

const TREASURY = { art: "realmhall/velvet_abyss_citadel_treasury", name: "Her Private Treasury" };
const CAVERNS = { art: "realmplaces/velvet_abyss_citadel_caverns", name: "The Lamp-Cap Caverns" };
const HALL = { art: "realmhall/velvet_abyss_citadel_hall", name: "The Hall of Audience" };
const SHAFT = { art: "realmplaces/velvet_abyss_citadel_shaft", name: "The Foot of the Rain Shaft" };
const LEDGER = { art: "realmplaces/velvet_abyss_citadel_ledger", name: "The Headsman’s Ledger-Hall" };
const LANTERNS = { art: "realmplaces/velvet_abyss_citadel_lanterns", name: "The Hall of Soul-Lanterns" };

export const UNDERTAKING_YEMO: Undertaking = {
  id: "yemo",
  title: "The Carousel That Stays",
  hook: "The Empress can show anyone anything, and somebody has brought it a carrot",
  place: SHAFT,
  nick: { by: "1c", say: ["Honesty", "Ambition", "Gutters"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Grey One",
      open: {
        place: TREASURY,
        pages: [
          `The Empress of the Velvet Abyss has a carrot. It lies on a black silk cushion in the middle of her private treasury, between a conquered crown and a jar of somebody’s tears, and it has begun to bend.\n\n“Don’t touch it,” says Ye Mo. “It’s evidence.” She walks round it, trailing nine yards of obsidian train. “We’re told that it will go soft. We’ve had three ministers in to look at it. One of them proposed a smaller cushion.”`,
          `You have to get it out of her slowly, as you’d get a cat out from under a dresser. Every ninth night she gives the children of the lower lanes what she calls a Small Evening. (“Out of boredom. You may write that down.”) They sit at the foot of the Rain Shaft with their feet in the dust, and she opens her fan, and there are horses. Grey ones, made of lamp-smoke, warm to the touch. You can ride them. They go up the walls.\n\nThen it’s last-lamp, and she shuts the fan, and there’s bare stone, and the children go home to bed. She has been doing it for three hundred years. It’s the best illusion in nine provinces, and she’s never given it a thought once it was over.`,
          `“Ten days ago I couldn’t sleep,” she says. “So I went down there early to inspect a pillar. And there was a child, with that.” She can’t look at the carrot. “She was about seven. She had yellow clogs on. She went all round the place where the grey one had been. She looked behind the chains. And then she put it down on the stone, just where his nose would come, and turned round, and there I was, behind my pillar, in a nightgown.”\n\nShe opens the fan, and closes it.\n\n“She said, ‘It’s all right. They always go.’ She said it to be NICE, villain. She patted me. And then she asked if I could do one that stays, and I said, ‘Certainly.’ I’ve taken duchies on less thought. I haven’t slept since.”`,
        ],
        ask: "“No magic in it,” she says. “Not a hair. It would have to be there when nobody was looking.” She contemplates this, as one might the bottom of the sea. “What does one USE?”",
        answers: [
          { label: "“Wood. And a great many mistakes.”", tone: "neutral", reply: `“I don’t make mistakes. I have people moved.” But she has pulled a gold hairpin out and is trying the point of it on the arm of a throne somebody’s grandfather died for. A small pale shaving comes up. She puts it on her palm and breathes on it, and it’s still there.\n\n“How many, would you say?” says the Empress. “Roughly. I’d like to have a room cleared for them.”` },
          { label: "“You could command a carpenter.”", tone: "demon", reply: `“I could. It would be exquisite, and here by Friday, and he’d have put a little crown on it.” Her lip curls. “I thought of that at once. I had the pen in my hand.”\n\nShe wanders off among the treasure. You hear her knock against something, and swear.\n\n“She didn’t ask for a carpenter,” says her voice from behind a gilded elephant, peevishly. “She asked ME. Nobody’s asked me if I could do a thing since I was in the cage. They ask if I WILL.”` },
          { label: "“Let’s eat first. You’ve not been.”", tone: "righteous", reply: `“How do you know that?”\n\n“You’ve been looking at that carrot,” you say, “the way my disciples look at the kitchen door.”\n\nShe draws herself up, all twelve hundred years. Her stomach makes a remark. It’s quite a long one, and it echoes. “That,” says Ye Mo, “was the elephant.” But she takes your arm. She’s a good deal lighter on it than she should be, and she’s already asking whether one starts with the legs.` },
        ],
      },
      needs: [
        { kind: "resource", key: "camphor_wood", effort: 2, use: "moths won’t touch it" },
        { kind: "resource", key: "heron_plume", effort: 1, use: "fine brushes, and a sort of tail" },
        { kind: "dish", key: "millet_congee", qty: 4, use: "for an empress who forgets supper" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "yemo_u1a",
          line: `They drop the plumes by themselves, if one waits. I’ve waited out dynasties. I’ve never done it in a bog. Something has come into my shoe, darling, and I believe that it’s bringing its family.`,
          replies: [
            { say: "You could send a servant.", back: `I could send four hundred. They’d bring me the heron. *She lifts her skirts another inch and stalks on, very like one.* I want to be able to say, “I got that.” I’ve never said it. Does it sound well?` },
            { say: "Keep still. It’s looking at you.", back: `I know that look. That’s a dowager. *She inclines her head to the bird, by about the width of a coin. The bird, after some thought, does it back.* There. We’ve been introduced. It’ll be unbearable now if we take the wrong feather.` },
          ],
        },
        {
          id: "yemo_u1b",
          line: `I tried it on a turnip first. Carving. It’s what one does, I’ve read about it. I gave it a noble brow and flared nostrils. My cook came in and thanked me, and put it in the soup.`,
          replies: [
            { say: "How was the soup?", back: `Watchful. *She turns a feather against her cheek to see how soft it is.* I ate the brow. I thought it was the least I could do.` },
            { say: "Did you tell him?", back: `And have it get about that the Empress plays with vegetables? I said that the shape was a warning. He’s been peeling them round ever since. They’re all terrified down there. It’s really very good soup.` },
            { say: "Carve me next.", back: `I couldn’t. I’d keep stopping. *She says it lightly, and goes ahead of you through the reeds, and it’s some way before she adds:* I’d want to get the ear right. I’ve looked at that ear a good deal.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "The First Beast",
        start: `You hold his middle, and I’ll put on the legs. There are four. I’ve been out and counted them on a real one. It tried to eat my sleeve.`,
        mid: [`That’s glue? It’s REVOLTING. Is there more?`, `He’s leaning. Why’s he leaning? I didn’t tell him to lean.`, `I’ve a splinter. An actual splinter. Look! It’s in there!`, `Hush, he’s nearly standing. Don’t breathe on him.`],
        splendid: `He’s up. He’s UP, on all four! I took my hand away and he stayed! Did you see that? He simply went on standing there, without being told!`,
        fair: `Three of the legs are friends, and the fourth is thinking it over. I’ve known governments like that. He’ll stand if nobody shouts.`,
        poor: `He has sat down. Well, I’d have sat down. We’ll wedge him with something for now, a law book. I’ve plenty of those.`,
      },
      close: {
        place: CAVERNS,
        pages: [
          `She has hidden her bench in the Lamp-Cap Caverns, behind the deadliest bed, since nobody goes there who wants to live. The fungus burns violet and gold. The camphor smell gets into everything. And in the middle of a floor ankle-deep in shavings stands the thing you’ve made.\n\nIt has a body. It’s got a leg at every corner. Its head is much too large, and is turned a little to one side, as though somebody had spoken to it at a party. Ye Mo has been polishing it with her sleeve. There’s sawdust on her crown.`,
          `“Majesty,” says a very deep voice, and she steps in front of the beast with her arms out.\n\nIt’s only Yan Luo. The headsman of the Velvet Abyss has to stoop to get under the arch. “My good stone is missing,” he says, “and the small file, and two chisels that were my father’s. I followed the smell.” Then he sees what she’s standing in front of. Being an exact man, he goes round it once, with his hands behind him.\n\n“Who made this joint?”\n\n“We did,” says Ye Mo, looking at the ceiling.\n\nHe bends and puts his thumb on it. “I would not hang a man from it,” says Yan Luo. He considers further. “But it does not pretend to be a better joint than it is. I see very few of those.” He leaves the small file on the bench, by her hand.`,
          `She waits until his boots have gone right up the stairs. Then she lets out her breath. “He LIKED it. Did you hear him? He was practically singing.” She goes round to look at its face. The large head looks back at her past one ear, eager and rather simple. You see a doubt arrive.\n\n“I’ve been so close to it,” says the Empress. “I may have lost the... Villain. Be truthful. If you met it in a field.”`,
        ],
        ask: "She folds her hands, like someone about to hear a verdict. “What is it?”",
        answers: [
          { label: "“It’s a horse. An honest one.”", tone: "righteous", reply: `“An honest horse.” She tries it over. “I’ve owned nine hundred, and I don’t think I had one of those.” She strokes the long crooked nose. “They were all matched. They looked as if they’d been folded.”\n\nSo he’s Honesty. She scratches it under his belly with the hairpin, in the fine spiky hand that has signed the ends of dynasties, and then she blows on it and rubs in a bit of dirt, so that he won’t feel labelled.` },
          { label: "“It’s a cow with ambitions.”", tone: "demon", reply: `There’s a dreadful silence. Then it begins, somewhere down among the silver clasps, and she claps both hands over it, and it gets out at the sides: that laugh, the real one, like an owl being boiled. It goes hooting off through the caverns, and things in the poison beds shut their petals.\n\n“She HAS,” says Ye Mo, when she can. “Look at her! She’s seen a tapestry with a horse in it!” She wipes her eyes on the beast’s neck. Ambition it is. She calls it “he” all the same, and dares you to mention the matter.` },
          { label: "“It’s the image of Minister Gao.”", tone: "neutral", reply: `She looks. She puts her head on one side, and then the beast and the Empress are both looking at you from the same angle.\n\n“It’s the EXPRESSION,” she whispers. “He’s waiting for one to ask him something.” Eighty years, she’s had that face at the foot of her dais. She’d never have said that she had noticed it. And there it is, come out of the end of her own chisel.\n\n“We can’t call him Gao. The Minister would want to thank me,” says Ye Mo. “Gutters.” The beast seems pleased. It’s how his mouth’s cut.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Downward Tendency of Water",
      open: {
        place: HALL,
        pages: [
          `“What,” says Minister Gao, “is a gutter?”\n\nHe’s a small brown man with a large scroll. He has given this speech on the first audience of every month for eighty years. Two hundred courtiers settle into their collars, and a marquis arranges himself behind a pillar for a nap. On the obsidian throne the Empress has her cheek on her hand and her eyes half shut. “It is a humility in stone,” says Gao. “It asks only to be lower at one end. In considering the downward tendency of water, we may observe...”\n\n“Stop,” says Ye Mo.`,
          `The marquis falls off his pillar. In eighty years nobody has ever said “stop”. They’ve never needed to; one just waits.\n\n“Go back,” says the Empress. She’s sitting up. “The tendency. It goes down by itself? All the time? With nobody holding it?” “Y-yes, Majesty.” “At night?” “Particularly at night, Majesty,” says Gao, very faintly, “there’s less in the way.” “And if one were to put something in front of it. A wheel, let’s say. Would it push?”\n\nThe scroll has begun to shake. He’s never got beyond the seventh page. There are ninety. He’s got a page on wheels.`,
          `She empties the hall. She has a footstool brought, and she makes him sit on it, and she reads page forty-one with a gilded nail under the line, while he holds the other end and doesn’t seem to be breathing. What she wants with it she won’t tell him. “A private matter. Of state.” You know: beasts that go round for as long as she stands there with her fan are only a Small Evening with splinters. It has to go round when she’s asleep. It has to go round when she’s cross, or bored, or a hundred leagues away with you.\n\n“There’s the difficulty of the Great Gutter,” Gao ventures. It’s the only one with a drop to turn a wheel. It comes down behind the Rain Shaft, and it hasn’t run properly since before the last rain. “I refer Your Majesty to the section on leaves.”`,
        ],
        ask: "She goes to find her boots. The Minister plucks at your sleeve. His eyes are swimming. “My lord,” he breathes, “is she quite well?”",
        answers: [
          { label: "“She’s asking because she wants to know.”", tone: "righteous", reply: `He thinks this over. It’s plainly the most extraordinary thing he’s ever been told.\n\n“I’d a wife who used to ask,” says Minister Gao presently. “About the gradients. She had a very good head for a gradient.” He rolls up page forty-one with great care, and then unrolls it to look at the place where the Empress’s nail has left a small dent in the margin. “I’ll fetch the rakes,” he says. “I have eleven. I’ve always hoped for company.”` },
          { label: "“She’s in love. With a gutter.”", tone: "demon", reply: `“Ah,” says the Minister, and his whole face clears. “Yes. It takes one like that. I was nineteen. It was the overflow at Lower Lamp Street.” He dries his eyes on the scroll. “People suppose it’s the water, my lord, but it’s the bend.”\n\nHe tells you about the bend. You’re still being told when Ye Mo comes back in a pair of enormous boots that belonged to an executed general. “What have you said to him?” she murmurs. “He’s GLOWING.”` },
          { label: "“How many rakes have you got?”", tone: "neutral", reply: `“Eleven,” says Gao instantly. “Long, short, hooked, the gentleman’s, the lady’s, and six that I made. One doesn’t like to boast.”\n\nBy the time she’s back, in a dead general’s boots, he has them laid out along the steps of the throne in order of size, and he’s explaining the lady’s to you. Ye Mo looks along the row. She holds out her hand, palm up, as she’d hold it out for a sceptre, and he puts the lady’s rake into it. “No,” she says. “I want a hooked one.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 2, use: "wheel paddles that like the wet" },
        { kind: "resource", key: "galena", effort: 1, use: "lead to line the channel" },
        { kind: "resource", key: "glowcap", effort: 1, use: "for looking up drains" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "yemo_u2a",
          line: `It’s a very odd thing to be up to one’s elbows in one’s own empire. I’ve signed for these drains. I’d thought they’d be smaller. There’s a whole street down here, villain, and somebody’s got curtains.`,
          replies: [
            { say: "Who lives there?", back: `A man called Lu, who catches eels. He gave me a cup of tea. He said that the management had let the place go. *She holds up her glowcap to look at the roof.* I told him that I’d have a word with her.` },
            { say: "You’ve got a leaf on your nose.", back: `Leave it. It’s an oak. *She goes cross-eyed to look at it.* There isn’t a tree in the Abyss, and there are twelve hundred years of leaves in my gutter. They all came down the Shaft. I never thought to look at the floor for what fell in.` },
          ],
        },
        {
          id: "yemo_u2b",
          line: `Gao sings. In the culverts. He thinks the water covers it. It’s about a frog who loved a well. I’ve had him in my hall for eighty years, and I couldn’t have told you if he’d a voice at all. It’s a tenor.`,
          replies: [
            { say: "Did you let on?", back: `I sang the frog’s part. From round the corner. *She’s looking hard at a mushroom.* There was a very long silence. And then he did the well. We’ve neither of us said a word about it.` },
            { say: "What else did you miss?", back: `He’s got a glass eye! I asked him when he’d lost it. “At your coronation, Majesty. The fireworks.” He’d thought I knew. He’s been turning his good side to me, so that I shouldn’t be reminded.` },
          ],
        },
      ],
      make: {
        kind: "forage",
        title: "The Section on Leaves",
        start: `The Minister says one starts at the bottom and works up, or one drowns. Take that side. If you find anything with a face on, it’s probably a duke. Put it back.`,
        mid: [`Beech. Beech. Somebody’s hat. Beech.`, `There’s something breathing in this one. No. It’s Gao.`, `I’ve found a love letter! It’s four hundred years old. He never came, the swine.`, `Listen! Hush. There. Did you hear it drip?`, `More on your left. No, the left with the frog.`],
        splendid: `Get back, get BACK! Here it comes! Oh, listen to it! It’s like applause! Minister, come out of there! It’s running! You’re standing in it!`,
        fair: `It’s coming. It’s brown, it’s got opinions, and it’s bringing a good deal down with it. But that’s water, darling, and it’s going the right way.`,
        poor: `A trickle. The Minister’s in tears. He says that it’s a very correct trickle. We’ll go in again at the top end with the big rake.`,
      },
      close: {
        place: SHAFT,
        pages: [
          `There’s a black silk tent at the foot of the Rain Shaft, ninety feet across. The court’s been told that it’s for mourning. Inside it is a round floor on a post, and under the floor a wheel, and on the floor, bolted down and gazing off to one side, {nick}, all alone, like the first guest at a ball.\n\nMinister Gao lifts the sluice. He has put on his medal. You hear the water come along behind the rock and drop, and the wheel take it, and the great post gives a shudder and starts to go round.\n\n*Eeeeeeeeek,* says the carousel.`,
          `It’s a noise like a pig being told bad news. It happens once in every turn, and it goes up the Rain Shaft as if up a trumpet. And that isn’t all, because there’s one cog down there that’s been cut a little proud. Each time it comes to that tooth the whole floor goes *hic*, and *hic*, and {nick} nods his big head, twice, as though somebody had set him off.\n\n“It’s got the giggles,” says Ye Mo. She’s gone white, and now she’s going pink. “Make it stop. No, don’t touch it. Oh, gods, listen to it! It’s LAUGHING. Everything I do has always been so QUIET.”\n\n*Eeeeeeeek,* says the carousel. *Hic. Hic.*`,
          `By supper the palace is in pieces. Nobody can say what it is. It comes out of the rock, it comes up through the floors, it has some sort of rhythm. A deputation’s kneeling in the corridor, led by the Minister of Rites. It’s well known, he quavers, that the late emperor had engines. Two dukes have already confessed to things. One was a matter of poisoned swans, from before any of their wives were born.\n\n“They think that I’m TORTURING somebody,” Ye Mo says behind the door. She doesn’t seem to know if she should be flattered. “I can’t tell them it’s a roundabout. I’d have to abdicate.”`,
        ],
        ask: "Forty foreheads are on the floor out there. From far below comes the squeak, then the two small hiccups. “Quick,” says the Empress. “What do we tell them?”",
        answers: [
          { label: "“The truth. It’s for the children.”", tone: "righteous", reply: `She opens the door. “It’s a carousel,” she tells them, with her chin up and her ears on fire. “It’s for the children of the lower lanes. That’s all it is.”\n\nThere’s a terrible pause. “For the CHILDREN,” whispers the Minister of Rites, and crawls away backwards. By midnight there isn’t a person in the palace who believes it, and three more dukes have confessed. “I shall never tell the truth again,” says Ye Mo. But you notice, going by, that she’s left the word up on the door, in chalk: CAROUSEL.` },
          { label: "“Nothing. Let them improve on it.”", tone: "demon", reply: `She has the door opened a hand’s breadth and lets them look at her for as long as it takes to count nine. She says, “Soon.” She shuts it.\n\nThey can be heard running. “Oh, that was lovely,” sighs the Empress, leaning on the wood. “I haven’t done one of those in years.” Then the squeak comes, and the hiccups, and she shuts her eyes. By morning it’s an engine that eats dukes. By evening it has got a name, and a preferred sauce.` },
          { label: "“Say it’s Minister Gao’s.”", tone: "neutral", reply: `“Minister Gao,” she tells the corridor, “is conducting some work for Us. Below.”\n\nForty heads turn to the small brown man who’s coming up the stairs with a rake over his shoulder and something dark dripping from the end of it. “It’s going very nicely,” he says to them kindly. “There was a blockage.”\n\nThey make way for him. They make way right to the walls. He’s been jostled in that corridor every day for eighty years. “How courteous everyone is tonight,” the Minister remarks to you as he goes past.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Jam",
      open: {
        place: CAVERNS,
        pages: [
          `There are eleven now. She has stopped asking you what they are. There’s a tall thin one with a look of regret, and a bear, and something that began as a swan and had a difficult week. {nick} has been unbolted and brought back up to be painted. You’re sanding the bear. The Empress is on her stomach on the floor under a tiger with the small file between her teeth, when a voice says:\n\n“Is it you that’s squeaking?”\n\nThere’s a pair of yellow clogs at the mouth of the drain. Above them there’s a child, wet to the knees, with a leaf on her head. She’s come up the Great Gutter. You could never have got up it before. It was full of leaves.`,
          `“This is a poison garden!” says Ye Mo, getting up too fast, and hitting her head on the tiger. “It’s a capital offence to... Don’t touch the purple ones. How did you... Are your feet WET?”\n\n“Yes,” says the child. Her name’s Nettle, and her father works the winch on the Shaft. He goes up, and he comes down, and she says “mostly”. She has walked straight past the Terror of the Under-Heavens to the beast with the big head, and she’s standing in front of him with her hands behind her back. She doesn’t smile or anything. She raps on his side with her knuckles. She licks him. She puts her nose against his nose, and squints.\n\n“It’s the grey one,” says Nettle. “You’ve done him wrong. He’s better.”`,
          `Ye Mo has sat down on an unfinished ostrich.\n\n“Will he be here tomorrow?” says the child.\n\n“He will.”\n\n“That’s what the last lot said.” She isn’t being rude. She feels about in her pocket, among a good many other things, and finds a bit of string. It’s grey, and there’s jam on it. She squats and ties it round {nick}’s near front leg, and does a knot, and another knot on top of that. “So I’ll know if you’ve swapped him,” Nettle explains. Then she comes over to you, since you’re the one with the sandpaper, and pulls you down by the ear.`,
        ],
        ask: "“That lady,” she says in a whisper they can probably hear in the kitchens. “Is she any GOOD at it?”",
        answers: [
          { label: "“She’s terrible. She does it again, though.”", tone: "neutral", reply: `Nettle nods. She evidently feels that this is the right way round. “My dad’s like that with pancakes,” she says.\n\nBehind you there’s been a small sound from the ostrich, as of an empress being hit with a cushion. She’s had it from ambassadors that her least gesture is perfection. You see her pick up the file and turn over the tiger’s paw, the one that’s given her such trouble. “How many goes does he have?” she asks presently. “At the pancakes?” “Till they’re gone,” says Nettle.` },
          { label: "“She’s the best there is. Ask Yan Luo.”", tone: "righteous", reply: `“The one with the axe?” Nettle’s impressed. “He knows about cutting.” She takes another look at the tall woman with shavings in her crown, and seems to make an allowance.\n\n“You could do his eye again,” she tells her. “He looks as if he’s going to be sick.” And Ye Mo, who has had men exiled for remarks about a hemline, says, “Which eye?” and comes over on her knees to see. They’re at it until last-lamp, with their heads together. There’s an argument about eyelashes. Nettle wins.` },
          { label: "“Dreadful. We keep her on for the hats.”", tone: "demon", reply: `“It’s a CROWN,” says Ye Mo coldly from the ostrich.\n\n“It’s got sawdust in,” says Nettle.\n\nThe Empress takes it off, looks into it, and tips it out over the floor. A pencil falls out as well, and half a bun. The child looks at the bun. There’s a brief, silent negotiation between powers. When you glance round again, they’re sharing it on the back of the bear, and Ye Mo’s saying, in the voice she uses for treaties, “Very well. But if you’re sick on him, it stays.” “Good,” says Nettle. “Then I’ll know it’s him.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "cinnabar_ore", effort: 1, use: "the red in the lacquer" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "eyes that follow you a little" },
        { kind: "resource", key: "yak_wool", effort: 1, use: "manes and a beard" },
        { kind: "resource", key: "qilin_horn", effort: 1, use: "for the one who insists" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "yemo_u3a",
          line: `She came back. The next day. She looked at her string, and she said, “Hm.” That was the whole of it. I’ve had triumphs with elephants. I had to go and stand in a cupboard for a little.`,
          replies: [
            { say: "What did she say today?", back: `She’s brought a friend. A very small boy called Ott who doesn’t speak. He leaned on the bear until it was time to go home. *She taps an opal out of the ice, and looks through it at you.* I’m having the bear’s side padded. For no reason.` },
            { say: "You were pleased.", back: `Don’t say it as if you’d caught me with a lamp boy. *She hacks at the seam.* I’ve been worshipped, you know. It’s very like being rained on. This was like... Pass me that. This was like being handed something.` },
          ],
        },
        {
          id: "yemo_u3b",
          line: `Broker Wu wants to know why I’m buying nine pounds of glue. He thinks it’s a siege. He’s put up the price of ladders. I can’t get him to believe that anybody would want glue for STICKING things.`,
          replies: [
            { say: "Tell him it’s for wigs.", back: `Oh, that’s wicked. *A slow smile.* He’ll corner the market in hair. He’ll have three warehouses of it by the full moon. And then I shall need manes, shan’t I? Villain. You could have been a queen.` },
            { say: "How much were the ladders?", back: `Criminal. I bought two. One can always do with a ladder. *She holds an opal up against a second one, and discards it.* I said that to Yan Luo, and he agreed with me. I’ve become a person who has opinions about ladders.` },
            { say: "What are the eyes for?", back: `For looking pleased when somebody comes. *She’s found one with a gold fleck in it, and goes quite still.* This is his. Look at that. It’s got hope in it. We’ll put it on the side he’s turned to.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Boiling the Lacquer",
        start: `It’s the sap of a tree, darling, and it wants a slow fire, and one mustn’t touch it. I’ve touched it. It’s perfectly all right. It only tingles.`,
        mid: [`Skim that. It looks like the late emperor.`, `It’s going brown. It’s supposed to. I’m told that it’s supposed to.`, `Stir towards me. I want to watch it fall off the stick.`, `Is my nose red? Don’t look at my nose. Stir.`],
        splendid: `Look at it! You could comb your hair in that! It’s like the floor of my own hall, only WARM. I made a black that’s warm. Nobody told me one could.`,
        fair: `It’s taken a few hairs with it, and a small moth. We’ll say that he’s a tortoise on that side. It shines, though. It does shine.`,
        poor: `It has seized. It’s a brick. It’s a very glossy brick. Put it by the door, somebody can keep a fence up with it, and we’ll begin again while I scratch.`,
      },
      close: {
        place: CAVERNS,
        pages: [
          { by: "2c", say: [
            `Raw lacquer bites. By the next audience the Empress of the Velvet Abyss has a nose like a cherry, and eyes like two slits, and hands swollen to the size of gloves. She could hide it with a flick of the fan. She sits up there under the lamps and itches.\n\nThe court has been told that it’s a carousel, so they know for certain it’s something worse. “It’s got HER,” somebody breathes behind a pillar. She has never looked more frightening. A treaty that’s been on the table for sixty years gets signed in four minutes.`,
            `Raw lacquer bites. By the next audience the Empress of the Velvet Abyss has a nose like a cherry, and eyes like two slits, and hands swollen to the size of gloves. She could hide it with a flick of the fan. She sits up there under the lamps and itches.\n\nThe court believes in an engine that eats dukes. Plainly it has got out and tried an empress. “It LOST,” somebody breathes behind a pillar. She has never looked more frightening. A treaty that’s been on the table for sixty years gets signed in four minutes.`,
            `Raw lacquer bites. By the next audience the Empress of the Velvet Abyss has a nose like a cherry, and eyes like two slits, and hands swollen to the size of gloves. She could hide it with a flick of the fan. She sits up there under the lamps and itches.\n\nTwo hundred courtiers look at her face, and then at the small brown Minister with the rake. What HAS he been doing to her? “He seems so mild,” somebody breathes behind a pillar. A treaty that’s been on the table for sixty years gets signed in four minutes, and they ask for his signature too.`,
          ] },
          `“You could just... not have it,” you say to her afterwards, in the caverns, dabbing on salve. She’s holding her hands out in front of her like two hams.\n\n“I know I could.” She has her eyes shut. “But I GOT it. It’s off a tree. It has nothing to do with who I am. It’d have done that to anybody.” She sounds quite awed. “Mind the left one. Ow. Don’t stop.”\n\nLacquer likes the damp and the dark. It goes on as thin as breath, and each coat has to be left alone in wet air, and of all the places under Heaven this is the best for it. She’s vain about that. Nobody ever praised the damp before. Twenty coats, she’s given {nick}, in a grey she mixed herself out of soot and pearl, and she’s rubbed down every one with the ball of her thumb.`,
          `The last one went on this morning. You go in together to see it, with one glowcap, walking softly. It’s like looking down a well. It’s easily the finest thing in the caverns.\n\nThere’s a hand in it. It’s on his flank, low down, five fat fingers and a palm, pressed right through into the wet, by someone who’d been told not to and had only wanted to see if he was warm. The string’s still on his leg.\n\nYe Mo makes a sound like a kettle. Three weeks, that surface took her. She’s got a block of charcoal in her fist before you can speak, and she’s down on her knees, and she’s brought it to within an inch of him, and there it stops.`,
        ],
        ask: "“It would come out,” she says, not turning round. “I could take it back to the wood and do him again. She’d never know I’d seen.” The charcoal hasn’t moved. “What would you do?”",
        answers: [
          { label: "“Leave it. He’s been met.”", tone: "righteous", reply: `“He’s been met,” she says. She sits back on her heels.\n\nShe doesn’t say another word about it. But when it has dried, and she thinks you’re busy with the bear, you see her put her own hand over it, gilded nails and swollen knuckles, and find that hers is far too big. She takes it away again, and blows on the place, and rubs off the mark of herself with a corner of her sleeve.` },
          { label: "“Put yours next to it.”", tone: "neutral", reply: `“MINE?” She looks at her poor scarlet hand as though it belonged to somebody at another table. “On a finished surface?”\n\nIt’s still just wet enough. She does it as she might sign away a province: a breath, and down, and hold. When she takes it off, there are the two of them, the little one square and sure of itself, the other very long and with a dent where a ring goes. She’s got lacquer all over her palm. It’s going to be agony by midnight. “There,” says the Empress. “Now it’s a document.”` },
          { label: "“Three more coats. Let it wear through.”", tone: "demon", reply: `It takes her a moment. “It would be under there,” she says slowly. “You wouldn’t see. And they’d ride him, year after year, just there, where the knee goes. And one day some child would look down...”\n\nShe’s begun to smile, with her whole swollen face. It’s the smile she has for a plot with a long fuse. “Forty years,” says Ye Mo. “Fifty. She’ll be a grandmother. Oh, that’s good. That’s the nicest thing I’ve ever hidden from anybody.” She reaches for the pot. She lays the first coat over the little hand as if she were tucking it in.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "It Stops Laughing",
      open: {
        place: SHAFT,
        pages: [
          `The post has split.\n\nShe shows you with a lamp, and doesn’t say anything witty. It’s the great one, up the middle, that everything hangs on. She picked it out herself, for its straightness, and nobody mentioned to her that a green trunk goes on drying for years after it’s been cut. It has opened from the floor to above your head. You could get your hand in. The twelve beasts stand round it with their opal eyes, looking pleased, in the black silk dark.\n\n“I came down to say goodnight to them,” says Ye Mo. “I heard it go. It was like someone clearing his throat.”`,
          `Three times now she’s driven in wedges, and three times the thing has quietly got wider. The floor’s dropped on one side. The squeak has turned to a shriek with a sob in it. And on the ninth night from this one the lower lanes hold First Lamp, when they fill the street lights for the year, and everybody’s children are allowed to stay up. She’d told Nettle that it would be ready. She’d said “certainly” again.\n\n“When one of mine is wrong,” she says, “it’s wrong for as long as it takes to notice it. Then it was never wrong. That’s the whole beauty of the art, there’s nothing underneath.” She’s got her palm on the split, as if it hurt. “I’ve apologised to this POST, darling. It doesn’t care. It’s so rude of it. It simply goes on being cracked.”`,
        ],
        ask: "The lamp gutters. Up in the dark a chain knocks against stone. “Don’t be wise at me,” says the Empress. Her voice isn’t altogether steady. “I’ve had no supper, and I hate wood.”",
        answers: [
          { label: "“Then we get another post. Tonight.”", tone: "righteous", reply: `“And take the whole of it apart? The floor? The beasts?” “Yes.” “All those bolts?” “Every one.”\n\nShe breathes out through her nose, looks at the twelve of them, and takes off her rings. She’s got a saucer for them now, on the edge of the platform. You start on the bear. About an hour in, on her back under the floorboards, she says, “I’ve just remembered that I tightened these myself. With a sort of a flourish,” and there’s a crash, and some language you didn’t know she had.` },
          { label: "Fetch supper. Two bowls, and Gao", tone: "neutral", reply: `The Minister brings his own spoon. He looks at the split while he eats. “Ah,” he says, and nothing else, for half a bowl. “I’d one go like that at Lower Lamp Street. I cried. It’s the drying, Majesty, you want one that’s been stood upright. The old World Tree drops a limb now and then. It’s had ten thousand years to do its cracking in.”\n\nYe Mo has stopped with her spoon in the air. “Why has nobody ever told me that you’re interesting?” she says to him, and he’s so overcome that he has to be thumped.` },
          { label: "“I hate it too. Shall we kick it?”", tone: "demon", reply: `She looks at the post. She looks at you. She gathers up nine yards of obsidian silk in both arms.\n\nIt’s a very good kick. It’s got a millennium behind it. It hurts her extremely, and she hops all round the platform holding on to one beast after another, saying things about wood, while you take your turn. Neither of you can speak by the end of it. “It hasn’t noticed,” Ye Mo gets out at last, with her forehead against the tiger, weeping with laughter. “Oh, I do hate it. Come on, then. Where does one buy a tree?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "world_tree_bark", effort: 2, use: "a post that’s done its cracking" },
        { kind: "resource", key: "chaos_ore", effort: 1, use: "a collar for the top" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 4, use: "for Gao, who won’t go home" },
      ],
      beside: { skill: "logging", minutes: 25 },
      asides: [
        {
          id: "yemo_u4a",
          line: `The peonies on my throne. I’ve sat on them for twelve hundred years, and I looked last night with a lamp. One’s got a petal too many. He’d slipped, and he’d made it into a petal. I’ve been leaning on somebody’s bad afternoon.`,
          replies: [
            { say: "Do we know his name?", back: `He’d put it underneath. One has to lie on the floor. “Shen did this, and his back hurts.” *She runs the saw along the mark, squinting.* I’ve been trying to work out how to tell him that I’m so sorry I never looked.` },
            { say: "Lean on me instead.", back: `You’ve no petals. *She does, though. She smells of camphor, and she’s heavier than you’d expect, all at once, like a child falling asleep.* I believe I’m tired, {name}. I’ve never been tired of a THING before. Only by people.` },
          ],
        },
        {
          id: "yemo_u4b",
          line: `Mei Ying’s seen it. She came in through the roof. She walked all round and never touched a thing, and then she said, “I could do you that in a breath. With wings.” And I said, “I know, dear. So could I.”`,
          replies: [
            { say: "What did she say to that?", back: `Nothing. She sat on the ostrich for an hour with her tails wrapped round her. When she went, I looked to see what she’d taken. She’d left something. It’s a hair ribbon. She’s tied it on its neck, and it’s REAL. I had it tested.` },
            { say: "Were you tempted?", back: `*The axe comes down beside the mark, and she frowns at it.* By wings? One’s always tempted by wings. I’ve been getting up in the night to look at that crack. It’d take so little. No, I’m only saying. Pass me the wedge.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "A New Post",
        start: `The Minister’s drawn a line on it, and I’m to stay on the line. He put it very kindly. You that side, me this, and we meet in the middle, like a treaty.`,
        mid: [`Slowly. I’ve been told about haste. I was told by a POST.`, `Is that straight? Shut one eye. Now shut the other. It moved!`, `This one doesn’t give an inch. I rather admire it.`, `My hands are ruined. I’ve got a callus. Feel it. Feel it!`],
        splendid: `It goes in like a key! Turn it. With one FINGER, look. I could weep. I shan’t. I’ve got it all over me, and I shan’t. There. Up you go, you great beautiful stick.`,
        fair: `It’s snug. It has a view on the matter of the collar, but they’ll grow used to each other. Most people do who are bolted together.`,
        poor: `There’s daylight all round it. Pack it with something. Not the law books, I’ve used the law books. Anyhow, it’s up. It’s up, isn’t it?`,
      },
      close: {
        place: SHAFT,
        pages: [
          `She sends you to bed that night, for once. You come down again at first-lamp, and the water is running, and the carousel is going round.\n\nIt doesn’t make a sound. Twelve beasts go by, black and scarlet and one grey, with the lamps sliding over their flanks. There’s no squeak. There’s no *hic*. The new post might have been poured. Ye Mo’s on the edge of the platform in fresh silk with her hair up, looking rested and lovely. “There,” she says. “It only wanted talking to.”\n\nMinister Gao claps until his hands must hurt. You’re smiling as well. It’s only that you’d got used to that second hiccup, and you find that you’re waiting for it.`,
          `Nettle’s father has come, on his one free morning. He’s big, with a winchman’s shoulders, and he’s turning his cap round and round, because the Empress has just told him that he may lean on the ostrich. Nettle has him by two fingers. “That’s him,” she says. “That’s the grey one. I’ve got string on him.”\n\nShe lets go of the fingers and squats down to show him. She stays there for some time.\n\n“That’s not my string,” says Nettle.\n\n“It is, love,” says her father. “It’s got your knots in.”\n\n“Mine had jam on.”`,
          `It’s a perfectly clean piece of string. The carousel turns without a whisper. The child stands up, and she puts her hand on {nick}’s big foolish nose, and looks up at Ye Mo, and you see her see it, all of it, and you see her decide to be nice.\n\n“It’s very good,” she says politely. “It’s ever so smooth.” She pats the Empress on the arm. “Come on, Dad. We can go home now.”\n\nThe Minister remembers something he has to do below. When the curtain has stopped moving, Ye Mo still hasn’t stirred. Between her finger and thumb, if you look for it in the lamplight, there’s something about as thick as a hair, and it goes to the post, and the post, underneath, is still a little out of true.`,
        ],
        ask: "“One thread,” she says. “It was four in the morning. I’d done everything properly, and it still SQUEAKED, and he was coming on purpose, on his day.” She won’t look at you. “Say something. Say it fast.”",
        answers: [
          { label: "“I knew at first-lamp. I should have said.”", tone: "righteous", reply: `“You smiled,” she says. “I saw you smile, and I thought, there, that’s him taken in as well. And I was GLAD.” She shuts her hand.\n\nAfter a while she sits down on the platform, in the good silk, in the wet. You sit down there too. It goes round in front of you, sleek and silent and dead. “It’s the jam,” says Ye Mo. “I never thought of the jam. I just made everything nice.”` },
          { label: "“Where does it start? Show me the end.”", tone: "neutral", reply: `She shows you. It’s wound round the third bolt, and it’s a lovely piece of work, there’s not another hand alive could have laid it. She looks at the end of it as you’d look at a bottle you had promised somebody not to open.\n\n“I could pull it now,” she says. “I ought to. Then I could go round there and say it was fixed.” The thread shivers. “That’s the same thing again, isn’t it?” says the Empress. And she lets go of it, and leaves it there, for all the world to see that nobody could see.` },
          { label: "“It’s the best you’ve ever done.”", tone: "demon", reply: `She flinches as if you’d raised a hand. “It is,” she says. “That’s what’s so vile. It took me the time it takes to sneeze.” She looks down at her palms, the burst blisters and the callus she’d made you feel. She’s covered those too. You can only just make out the place.\n\n“She thanked me,” says Ye Mo. “She’s SEVEN. She thanked me nicely, so I shouldn’t feel bad about it.” And she lays her head down on the ostrich’s back, crown and all, and stays there, and it goes slowly round with her.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "The End of the Thread",
      open: {
        place: LEDGER,
        pages: [
          `“I wish to report a fraud,” says the Empress.\n\nIt’s past midnight. Yan Luo puts down his whetstone, looks at her over the single lamp, and opens the book. He has a nightcap on. “Name of the accused?”\n\n“Don’t be absurd.”\n\n“There is a space for it, Majesty.”\n\n“Ye Mo,” says Ye Mo.\n\nHe writes it in his square, careful hand, and blots it. You’ve been marched here from your bed as a witness, with one sleeve on. She’s standing on the bare grey stone where they all stand. No one would guess that there was anything the matter with her, unless he’d learned to look at her hands.`,
          { by: "4c", say: [
            `“Occupation?” “Oh, for...” “Charge?”\n\n“One thread of illusion. In a public amusement.” She has her chin very high. “With intent. He’s my witness. He knew, and he sat in the wet with me.”\n\nYan Luo writes that too. “How long was it in place?” “Since four yesterday morning.” “Was anybody hurt by it?” She opens her mouth, all ready for that one. Nothing comes. “She patted my arm,” says the Empress of the Velvet Abyss.`,
            `“Occupation?” “Oh, for...” “Charge?”\n\n“One thread of illusion. In a public amusement.” She has her chin very high. “With intent. It’s still there. He’s seen the end of it.”\n\nYan Luo writes that too. “How long has it been in place?” “Since four yesterday morning.” “Was anybody hurt by it?” She opens her mouth, all ready for that one. Nothing comes. “She patted my arm,” says the Empress of the Velvet Abyss.`,
            `“Occupation?” “Oh, for...” “Charge?”\n\n“One thread of illusion. In a public amusement.” She has her chin very high. “With intent. He says that it’s the best I’ve ever done, and you may put that down as well.”\n\nYan Luo writes that too. “How long was it in place?” “Since four yesterday morning.” “Was anybody hurt by it?” She opens her mouth, all ready for that one. Nothing comes. “She patted my arm,” says the Empress of the Velvet Abyss.`,
          ] },
          `The pen stops. He reads over what he’s got. Then he does what he’s done with forty-one cases in two hundred years, and turns the book round, and pushes it across to her side of the desk.\n\n“I cannot pass sentence,” says Yan Luo. “I am not the injured party. She lives in Winch Lane, over the chandler’s.” He takes off his nightcap, seeing that it’s official. “I would go before breakfast. In my experience they mostly want to be told. The ones who come in here and are told by somebody else...” He thinks. “They ask me if it is true. Some of them have been asking for years.”`,
        ],
        ask: "On the stairs she stops dead, one hand on the wall. “What do I SAY? I’ve only got proclamations. They all start, ‘Whereas’.” She turns to you. “You do it. You be me. Go on.”",
        answers: [
          { label: "“I cheated. I’m sorry. It’s still broken.”", tone: "righteous", reply: `“That’s too short,” she says at once. “Where’s the part where I come out of it well?”\n\nYou wait. A long way down, you can hear the wheel turning with no noise at all. She says it over to herself, and leaves out the middle, and puts it back. She does it all the way along the corridor, under her breath, to the statues. By the last of them she’s got it down to the seven words and is saying them to her own feet.` },
          { label: "“Whereas I am an idiot...”", tone: "demon", reply: `“‘...of the first rank,’” says Ye Mo, “‘and whereas at four in the morning, being of unsound mind, and having a blister...’” Her mouth’s wobbling at one corner. “Go on.”\n\nYou do the rest between you. There are nine clauses and a schedule of blisters. It’s much the finest thing she’s ever drafted, and at the door of Winch Lane next morning she’ll take one look at the yellow clogs on the step and forget every word of it.` },
          { label: "“Bring her the end. Let her pull it.”", tone: "neutral", reply: `She doesn’t answer. You can see her imagining it: not the telling, but the standing there, while somebody else has hold of the string.\n\n“Nobody’s ever pulled one of mine,” says Ye Mo. “I shut the fan. It’s always me who shuts the fan.” She’s gone on a few steps before she says, over her shoulder, in quite an ordinary voice, “I don’t altogether know what’s on the end of it, darling. I should bring a coat.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "nether_cypress", effort: 2, use: "wedges; it grew up in the dark" },
        { kind: "resource", key: "nether_silver", effort: 1, use: "three bells" },
        { kind: "resource", key: "dreamshade", effort: 1, use: "tea, for five nights without sleep" },
      ],
      beside: { skill: "forging", minutes: 25 },
      asides: [
        {
          id: "yemo_u5a",
          line: `The Minister says you can’t cure a squeak, you can only give it company. So I’m making bells for the rim. Three. Somebody used to hum me something, before the cage, doing my hair. I’ve only the three notes of it.`,
          replies: [
            { say: "How did they go?", back: `*She hums them, low, tapping the first with a hammer. It’s a small plain tune, going up, like someone climbing a stair with a lamp. Then it stops.* That’s all there is. One keeps putting one’s foot out for the next step. I’ve had twelve hundred years of that.` },
            { say: "Is there a fourth?", back: `There was. *She holds the little bell to her ear, and shakes her head, and files.* I’ve had every musician in the Abyss try to guess it. They all played me something pretty. I had to pay them, poor things, and go for a walk.` },
          ],
        },
        {
          id: "yemo_u5b",
          line: `I burnt my thumb, and I put it in my mouth. I stood there, sucking my thumb, in front of a smith. He gave me some butter for it and called me “miss”. MISS! He’s got no idea who I am. I’m going back tomorrow.`,
          replies: [
            { say: "You weren’t in disguise?", back: `I’d an apron on. That’s all it takes, it seems. I’ve wasted centuries on cloaks. *She inspects the thumb with satisfaction.* It’s coming up beautifully. I shan’t touch it.` },
            { say: "Have you been to Winch Lane yet?", back: `Twice. I got as far as the chandler’s. I now have eleven candles. *She turns the bell round and round in the tongs.* I’ve faced armies, villain. An army doesn’t look up at you and wait.` },
            { say: "Give me the thumb.", back: `It’s an imperial thumb. *She gives it to you, rather quickly. You kiss it better, and she watches you do it, with her eyebrows very high.* Is that a real treatment? Does it work on the others?` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Three Bells",
        start: `I’ll hum, and you hit it, and when it stops arguing with me, stop. Gently. I had a glass-blower do this once with goblets, and we’d to fetch him out from under a table.`,
        mid: [`Flat. That’s flat. That’s a goat falling off something.`, `Nearer! Oh, that’s nearer. Do that to it again.`, `The second one’s got to be sorry that it’s leaving the first.`, `Hold it by the string, or it’ll sulk.`],
        splendid: `That’s it. All three. *She rings them again, with one knuckle, and doesn’t move until they’ve quite finished.* That’s it to the hair. How did you know when to stop?`,
        fair: `The third’s a bit hoarse. But so was she, I think. I seem to remember a cough. Leave it. Don’t file any more off.`,
        poor: `Well, that’s two bells and a saucepan. Hang it up with the others. If one’s going round fast enough, it’ll pass for modern.`,
      },
      close: {
        place: SHAFT,
        pages: [
          `Nettle comes because her father’s made her. She’s got her hands in her pockets. There’s nobody else in the black tent, only you and the Minister, trying to look like tackle, and the twelve beasts gliding by without a sound.\n\nThe Empress gets down on her knees. She’s not good at it. “It’s a cheat,” she says. “I put it in the night before you came. It’s still broken, underneath, and I’m sorry.” She holds out her fist and opens it. “That’s the end. It’s for you to pull.”\n\nThe child looks at her for a good long while. Then she takes her hands out of her pockets, wipes them, and gets hold of nothing, very carefully, between a finger and thumb.`,
          `She pulls. The post groans and tilts. The floor drops an inch, and up through the rock, splendid, unashamed, comes the *eeeeeeek*, and *hic*, and *hic*. There’s jam on the string.\n\nBut it’s still coming. There was a good deal on that thread. She pulls it in hand over hand, like washing, and the smooth paint on the ostrich goes, and shows where the brush slipped. Half the lamps were never lit. The fresh silk goes, and it’s the old gown, with glue on it. Then it’s the gilding off two broken nails, and the blisters, and the red rims of her eyes. Ye Mo stays exactly where she is, and lets it be taken off her, until the last of it comes loose with a tiny click and Nettle’s left with an armful of air.\n\n“Is that all of it?” says Nettle.`,
          `“That’s all there is,” says Ye Mo. She sounds rather surprised.\n\nNettle inspects her, from an inch away. “You’ve got a spot,” she says. She sits down on the edge next to her, companionably, in the wet.\n\nThen the first of your bells comes round and strikes, and the second, and the third. Three notes going up. They stop. And just there, where there ought to be one more and there’s never been one, the great crooked post comes to its bad place.\n\n*Eeeeeeek.*\n\nNobody says anything. It goes all the way round again, and does it again. “That isn’t it,” whispers the Empress. “It’s nowhere near it. It’s HORRIBLE.” She has got you by the hand, and it’s all splinters. “Don’t let him oil it,” she says.`,
        ],
        ask: "“It’s got the giggles again,” Nettle observes. She swings her clogs. “Can it be like that for First Lamp?” And they both of them look at you, a very small face and a very tired one.",
        answers: [
          { label: "“It has to be. That’s how we’ll know it.”", tone: "righteous", reply: `Nettle nods slowly. “In the dark,” she says. “You could hear where it was.”\n\nThat hadn’t occurred to anyone. The Minister gets out his notebook. Ye Mo turns her face up to the coin of violet light, far off at the top of the Shaft, where the squeak’s still going up and up. “They’ll hear it in the lanes,” she says. “When they’re in bed. They’ll lie there and think, there it goes.” She wipes her nose on the back of her glove, like anybody.` },
          { label: "“We’ll have to teach it better jokes.”", tone: "demon", reply: `“I know one,” says Nettle. It’s about a duck. It’s a long joke, with several ducks, and she goes wrong in the middle and has to start again. When she gets to the end, the carousel goes *hic, hic*, dead on time, and she falls straight over backwards.\n\nThe owl gets out. It bounces off the walls of the Rain Shaft, squeak and all, with the Minister’s high wheeze joining in at the top. High above, some guard drops his spear. You can hear it coming down for ages.` },
          { label: "“It’ll want shims. Who’s got small hands?”", tone: "neutral", reply: `Nettle looks at hers. She looks at the gap under the post, where no one else’s would go. She’s in there up to the shoulder before anybody can stop her, saying, “Pass me one. No, a THIN one,” with her cheek squashed against the wood, and Ye Mo is passing them, thick, thin, thin, like a surgeon’s boy.\n\nIt still squeaks when you’ve done. But it goes round level. There’s a cup of cold tea on the bear’s back, and not a ring in it. “I fixed that,” Nettle tells her father, when he comes for her. “It was broken, and she SAID.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "First Lamp",
      open: {
        place: LANTERNS,
        pages: [
          `“I can’t give it to them,” says Ye Mo. She has come to walk up and down among Shu Yao’s blue lanterns, which are all drifting after her in a worried sort of way. “I’ve just found out. I’ve been trying to write the deed. Whatever I give, I can take back. That’s what an Empress IS. I gave a man a mountain once, and I took it away again because of his moustache.”\n\nShe’s got ink on her chin. There’s a roll of vellum under her arm with most of it crossed out. “They’d ride it as long as I was pleased with them. They’d bring their children up to be careful of it.”`,
          `The little ghost with the lantern-pole has been listening from behind the Fourth Dynasty. “This one was given a comb,” says Shu Yao. “When this one was alive. It was understood that it might be wanted back. So this one never used it. It is still quite new.”\n\nYe Mo stands still. A lantern bumps against her ear.\n\n“There,” she says to you at last. “That. I’m not having it be a comb.” She unrolls the vellum on the floor and gets down on her stomach in front of it, with her heels in the air, and licks the brush. “It’s going to be made out so that I couldn’t get it back if I went down on my knees. I’ve spent twelve hundred years stealing things with paper, darling. I know where all the holes are.”`,
        ],
        ask: "She writes three lines, very fast, and gets to a gap, and the brush hangs there with a drop on the end of it. “It has to belong to SOMEBODY. Or it falls to the crown. Who do I put?”",
        answers: [
          { label: "“The lower lanes. All of them, for ever.”", tone: "righteous", reply: `“‘And their children,’” she says, writing, “‘and anyone who comes in with them out of the wet.’” She looks at it. “There’ll be a committee. There’ll be a man who’s got a key, and wears it.” It seems to give her great contentment. “They’ll be so cross with each other. I’ll be able to hear them from my balcony, going on about whose turn it is with the oil can.”\n\n“There’s to be no oil,” you remind her. She puts that in as well.` },
          { label: "“Nettle. She’s got string on it.”", tone: "neutral", reply: `“She HAS,” says Ye Mo. “It’s prior claim! It’s better than half the thrones in this province.” She writes it in full. *To Nettle, of Winch Lane, by right of string.*\n\nShe adds a clause to say that no emperor, empress, lord, bailiff or aunt may enter without asking her first. She reads it out loud, and her voice slows down as she comes to the end. “I’ll have to ask her,” says the Empress. “If I want to go on it. She might say no.” She’s delighted. She underlines it.` },
          { label: "“{nick}. Let him own himself.”", tone: "demon", reply: `The brush comes down flat. “It’s never been done.” Her eyes have narrowed to two wicked slots. “He can’t sell. He can’t be bribed. He can’t be frightened, he’s made of camphor. He’ll never die, and he’ll never sign a thing. Villain, he’s the perfect landlord!”\n\nIt’s the law of the Abyss to this day. The foot of the Rain Shaft, to the width of ninety feet, is the freehold property of a wooden beast. The Marquis of Lower Mists brought a case against it. The beast attended. It was felt that he had the better of it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "abyss_onyx", effort: 1, use: "ground for ink that can’t be scraped" },
        { kind: "resource", key: "gloom_moth_wing", effort: 1, use: "silver dust for the canopy" },
        { kind: "dish", key: "lantern_congee", qty: 8, use: "for whoever comes" },
      ],
      beside: { skill: "scribing", minutes: 30 },
      asides: [
        {
          id: "yemo_u6a",
          line: `I haven’t told anybody. About First Lamp. If I proclaim it, they’ll come. Two thousand of them, washed, in rows. I’ve had a crowd whenever I wanted one since before there was glass. I’ve never once had one turn up.`,
          replies: [
            { say: "Then how will they know?", back: `They’ll hear it. If they want to see what it is, they can come and see. *She rules a line, and it wobbles.* And if they don’t, I’ve told the Minister that he and I will go round on it by ourselves, with dignity, and eat all the congee.` },
            { say: "Nettle will have told everyone.", back: `Do you think so? *It’s out before she can stop it, and she hits you on the knuckles with the ruler for having heard.* I mean, how vexing. I’d particularly wanted it kept quiet. ...Everyone? In the whole lane?` },
          ],
        },
        {
          id: "yemo_u6b",
          line: `I walk out before the end, you know. Operas. Banquets. I’ve got a carriage kept with the horses in. If one’s gone by the last act, nobody sees one’s face when it’s over. I’ve told them to take the horses out tomorrow.`,
          replies: [
            { say: "What if you want to leave?", back: `Then I’ll be on foot, in the wrong shoes, in front of everyone. *She sprinkles sand on the ink and blows.* I thought of that. I thought, that ought to hold me for at least a quarter of an hour.` },
            { say: "I’ll sit on your train.", back: `Would you? It’s nine yards. There’s room. *She lays down the brush, and looks at you, with silver dust on her eyelashes.* I’m not being funny, {name}. Put your boot on it. Hard.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "The Deed",
        start: `Read it back to me as if you were me. Wickedly. If there’s a hole you could get a hand through, sing out, and I’ll stop it up.`,
        mid: [`“In perpetuity.” No. “In perpetuity, AND after that.”`, `There! I could get in there. I’d do it with a wedding. Close that up.`, `Three witnesses. One of them’s got to be honest, or it looks suspicious.`, `What if I’m sorry one day? Put that down too. “Even if she’s sorry.”`],
        splendid: `There isn’t a crack in it. I’ve gone round and round the thing, and I can’t get in! I’m furious! It’s the only honest document I’ve ever drawn up, and it’s the best!`,
        fair: `There’s one weak place, near the bottom, if a person had a great deal of time and a corrupt bishop. I know who all the bishops are. I’ll keep an eye on it.`,
        poor: `We’ve accidentally given them the palace. Cross that out. No, leave them the kitchen garden, it’s too much trouble. The rest’s sound.`,
      },
      close: {
        place: SHAFT,
        pages: [
          `The black silk comes down at noon, when the light does. It falls on {nick}’s back, that one gold coin of day, and slides off him on to the bear.\n\nNo one’s there. There’s a pot of congee, and you, and the Minister in his medal. *Eeeeek,* it goes. *Hic. Hic.* Ye Mo has her best gown on, and you’ve got your boot on the train. “Well,” she says brightly, after about a year. “I did say...”\n\n“Is it going?” yells somebody. “She SAID you could hear it!” And they come out of every lane and culvert at once, with their faces washed and their boots on the wrong feet, and Nettle’s in front, walking, with a carrot, because she isn’t the sort who runs. She holds it up to his nose. She holds it there for a bit. Then she takes the bite herself, for him, and climbs on.`,
          { by: "2c", say: [
            `They’re on their fourth turn when the court arrives. They’ve come down in a body to see the thing they’ve been so afraid of, forty of them in black velvet, holding on to one another. It’s a carousel. She had told them that it was a carousel. You watch it dawn on two dukes just what they’ve confessed to, and why.\n\nAnd it stops. There’s a gurgle behind the rock, a long suck, and then only drips. The beasts sway and stand still. Thirty children stop shrieking. “It’s the season, Majesty,” says Gao, ashen, coming out from below with a wet hem. “It’s ninety years since the rain. There’s no more water. There isn’t any more to tend.”`,
            `They’re on their fourth turn when the court arrives. They’ve come down in a body to see the engine that eats dukes, forty of them in black velvet, holding on to one another. There’s a small boy asleep against the engine’s bear. The Minister of Rites puts away, very slowly, a bottle of sauce.\n\nAnd it stops. There’s a gurgle behind the rock, a long suck, and then only drips. The beasts sway and stand still. Thirty children stop shrieking. “It’s the season, Majesty,” says Gao, ashen, coming out from below with a wet hem. “It’s ninety years since the rain. There’s no more water. There isn’t any more to tend.”`,
            `They’re on their fourth turn when the court arrives. They’ve come down in a body to see what Minister Gao does to people, forty of them in black velvet, holding on to one another. He’s doing it to a boy of three. He’s lifting him on to the tiger. “Up we go,” says the most feared man in the Abyss.\n\nAnd it stops. There’s a gurgle behind the rock, a long suck, and then only drips. The beasts sway and stand still. Thirty children stop shrieking. “It’s the season, Majesty,” says Gao, ashen, running out from below with a wet hem. “It’s ninety years since the rain. There’s no more water. There isn’t any more to tend.”`,
          ] },
          `Every face turns to the Empress. It’d take one finger. She could have it spinning with music and wings, and stars coming down the Shaft. You can see the fan in her hand. You can see Nettle, on the grey one, not looking at her, getting ready to say that it’s all right.\n\nYe Mo gives you the fan. “Hold that,” she says. She takes off the crown and puts it on the bear. She walks down to the platform, sets her shoulder to the ostrich’s tail, and shoves.\n\nNothing happens. She slips, and goes down on one knee in a puddle, and says a word that several people’s mothers will be asked about. She gets up and shoves again. And then a large boot comes down in the puddle next to hers, and Yan Luo lays aside his axe, spits on his hands, and leans.`,
          `*Eeeeeeeek.*\n\nMinister Gao’s on the tiger. The big winchman has the bear. Someone’s tittering, in the velvet, and it’s cut off short, because the older of the dukes has just taken his rings off and handed them to him. “Budge up,” says the duke to the lamp boy, and puts his back into it. After that you lose count. Forty courtiers are running in a circle in the wet with their hems tucked up, purple in the face. The bells go one, two, three, and the squeak comes in on top, horrible, and thirty children howl it back at the roof. Ye Mo’s hair has come down. She’s got mud to the thigh. She’s laughing like nothing on earth, and she doesn’t put up a hand to hide it.`,
        ],
        ask: "They push until last-lamp. When it slows at last, Nettle leans down out of the saddle and taps the Empress on the head. “You’ve not had a turn,” she says severely. “You never do.” She looks round for someone responsible, and finds you. “You make her.”",
        answers: [
          { label: "Lift her up on to {nick}. Push", tone: "righteous", reply: `She weighs less than the bear. She sits sideways, bolt upright, holding on to one wooden ear with both hands, as pale as if she’d been lowered down a hole. “Not fast,” she says. “{name}. Not fast.”\n\nYou get behind it. So does everybody. Three notes and a squeak. The second time she comes round, her mouth has fallen open. By the third she’s shut her eyes and leaned back, and let go of the ear.` },
          { label: "Get up behind her. Leave them to push", tone: "demon", reply: `“There isn’t ROOM!” There’s just room, on the ostrich, if nobody breathes. You’ve got your arms round an empress, and your knees up by your ears, and the whole High Court of the Abyss is running alongside. “Faster!” cries Ye Mo over your shoulder, drumming with her heels. “My lord Marquis, you’re SLACKING!”\n\nEvery time it comes to the hiccup she’s thrown back against you, hic, hic, and every time she laughs as if it had never happened to anyone before. You’re both sick as cats afterwards. She calls it a success.` },
          { label: "“Nettle’s in charge. You’d better ask her.”", tone: "neutral", reply: `Ye Mo looks at Nettle. She clears her throat. She puts her muddy hands behind her back. “Please may I have a turn?” says the Empress of the Velvet Abyss, in front of everybody she has ever frightened.\n\nThere’s some thought given to it. “You can go on mine,” says Nettle, sliding down. “You’ve got to say hello first. And you can’t lean on that ear, it’s a bit loose.” And you see Ye Mo bend down, gravely, with her wet hair hanging, and say hello to him.` },
        ],
      },
    },
  ],
  /* -------------------------------------------------------------------------------------------- the evening */
  evening: {
    title: "Still There",
    place: SHAFT,
    pages: [
      `“I’m not tired,” says Ye Mo. “I’m keeping an eye on it.”\n\nEverybody’s gone. The lamps are out, down the lanes, one window at a time. She has found a horse blanket somewhere, and the last of the congee, and the pair of you are on the edge of the platform with your backs against {nick}’s legs and your feet hanging over. The water hasn’t come back. It’s so quiet that you can hear the damp.\n\nShe sent the carriage away herself. You heard her do it. “Take it a long way off,” she told the man. She has never stayed after the end of a thing before, and she keeps glancing about her, politely, like a guest in a house where she isn’t sure of the custom.`,
      { by: "6c", say: [
        `“I thought I should fall,” she says. “When I let go of his ear. And then I thought, he’d never let me. He’s got twenty-three pegs in him, and I hit every one of them on the head.” She has found the paw of the tiger that beat her for a week, and she’s rubbing it with her thumb. “When I do a horse, it goes wherever I like. It’s only me, going up a wall. I’ve never in my life been on something that was taking ME.”`,
        `“You were holding on to me,” she says, “in front of the Minister of Rites.” She thinks it over. “I believe that he was jealous of the ostrich.” She has found the paw of the tiger that beat her for a week, and she’s rubbing it with her thumb. “When I do a horse, it goes wherever I like. It’s only me, going up a wall. I’ve never in my life been on something that was taking ME.”`,
        `“I said please,” she says. “Did you hear? I didn’t know what my face was doing.” She has found the paw of the tiger that beat her for a week, and she’s rubbing it with her thumb. “She might have said no. She thought about it! When I do a horse, it goes wherever I like. It’s only me, going up a wall. I’ve never in my life been on something that was taking ME.”`,
      ] },
      { by: "3c", say: [
        `The blanket’s not very large. She has put most of it over you and denies it. Somewhere in the small hours she says, “There’s a place on his flank already. Did you see it? By the little hand. Thirty of them got up by that same bit today, and it’s gone dull.” She sounds as if she were telling you about a miracle. “It’s wearing, {name}. It was only one day. You can’t do that with a fan. I could give you gold and dragons, but I couldn’t ever have done you a place where people had been.”\n\nShe’s talking slower and slower. “I’ll just look once more,” says the Empress, and goes to sleep in the middle of looking, with her mouth open, holding on to the string.`,
        `The blanket’s not very large. She has put most of it over you and denies it. Somewhere in the small hours she says, “There’s a place on his flank already. Did you see it? Round our two hands. Thirty of them got up by that same bit today, and it’s gone dull.” She sounds as if she were telling you about a miracle. “It’s wearing, {name}. It was only one day. You can’t do that with a fan. I could give you gold and dragons, but I couldn’t ever have done you a place where people had been.”\n\nShe’s talking slower and slower. “I’ll just look once more,” says the Empress, and goes to sleep in the middle of looking, with her mouth open, holding on to the string.`,
        `The blanket’s not very large. She has put most of it over you and denies it. Somewhere in the small hours she says, “There’s a place on his flank already. Did you see it? Where the little hand’s hidden. Thirty of them got up by that same bit today, and it’s gone dull. It won’t be fifty years.” She sounds as if she were telling you about a miracle. “It’s wearing, {name}. It was only one day. You can’t do that with a fan. I could give you gold and dragons, but I couldn’t ever have done you a place where people had been.”\n\nShe’s talking slower and slower. “I’ll just look once more,” says the Empress, and goes to sleep in the middle of looking, with her mouth open, holding on to the string.`,
      ] },
      `You must have slept as well. It’s grey. She’s awake, and she hasn’t moved, and her eyes are squeezed tight shut. “Don’t tell me,” whispers Ye Mo. One arm comes out from under the blanket. It goes back, and up, feeling in the air, with the two broken nails. It finds a wooden knee. It finds a bit of string. She lies there and holds on to it, and you feel her begin to shake, and it’s some time before you can tell that she’s laughing.\n\nThere’s a clop of clogs on the stone. Someone goes past the two of you, very quietly, on tiptoe, so as not to wake you up. You hear a crunch. “Told you,” says Nettle’s voice in a whisper, to somebody with large ears. Then the clogs go away home to breakfast.`,
    ],
    ask: "Ye Mo sits up. She’s got the print of a stirrup on her cheek. She looks at it, all of it, the crooked post, the ostrich, the puddles going gold. “It’s still there,” she says. “I hadn’t planned for that. What does one DO with a thing, villain, once it’s still there?”",
    answers: [
      { label: "“Mend it. Something will want mending.”", tone: "neutral", reply: `There’s a bolt loose under the bear, as it happens. You find it together with your fingers. She has the small file in her sleeve; it turns out she’s had it there for weeks, where the daggers go. “I shall have to come down here,” she says, muffled, from below. “Regularly. With a bag.” An arm comes out for the spanner.\n\n“Every ninth day,” says the Empress of the Velvet Abyss. “For ever. Good gods. I’ve got a JOB.” You’ve heard her receive the surrender of cities. She didn’t sound like that.` },
      { label: "“Come back tomorrow and look at it.”", tone: "righteous", reply: `“And then?”\n\n“And the day after.”\n\nShe’s silent, working it out, with her chin on her knees. You can see her get to the end of the week, and then of the year. She pulls your arm round her as one might pull up a blanket. “I’ve only ever had things that were over,” she says. “I don’t know how one goes about it. You’ll have to be there. You do it so well.”\n\nHer crown’s still on the bear. It has been dripped on all night. Neither of you gets up to fetch it.` },
      { label: "“Ride it till we fall off.”", tone: "demon", reply: `“There’s no water,” she says. “There’s no one to push.” And then her eyes slide round to you.\n\nSo it’s you that pushes, before breakfast, in your socks. She rides side-saddle, and astride, and backwards, and standing up on the ostrich with her arms out, in a gown with glue on it, giving orders. Then she makes you change places. She isn’t strong enough. She does it anyway. *Eeeek,* it goes up the Rain Shaft, over all the sleeping roofs. *Hic. Hic.* Down in Winch Lane a shutter opens, and a man’s voice calls out, not at all crossly, “It’s going!”` },
    ],
  },
  thing: {
    name: "The Carousel That Stays",
    glyph: "輪",
    look: [
      "Twelve lacquered beasts on a round floor at the foot of the Rain Shaft, turned by a gutter when there’s water and by whoever’s about when there isn’t. There’s no illusion in it anywhere. It squeaks.",
      "The grey one at the front answers to {nick}. He has a bit of string round his leg, with jam on it.",
      { by: "3c", say: ["There’s a small hand in the lacquer on his flank, and it shines a little less every week.", "There are two hands in the lacquer on his flank, a small square one and a long one with the dent of a ring.", "There’s nothing at all to be seen on his flank. The Empress has asked to be told the moment there is."] },
      { by: "6o", say: ["It belongs to the lower lanes for ever, and there’s a committee, and nobody’s speaking to the man with the key.", "It belongs to Nettle of Winch Lane, by right of string. The Empress asks before she gets on.", "It belongs to the beast at the front, who has won two lawsuits and never raised his voice."] },
    ],
    lifts: ["scribing", "foraging"],
    art: "The foot of a vast black rock chasm at early dawn, one thread of pale gold light falling from far above on to a homemade carousel: a round wet platform with a slightly crooked post, three small silver bells, and twelve odd lacquered wooden beasts in black and scarlet with opal eyes, a bear, a tiger, a comical ostrich, and at the front a big-headed grey creature that might be a horse, a bit of grubby string round its leg and half a carrot at its nose. Ye Mo asleep against its legs under a horse blanket, hair down, crown gone, an old plum silk gown stained with glue, one hand holding the string, her gilded nails chipped, entirely at peace.",
  },
  ends: [
    "In that year a carousel was set turning at the foot of the Rain Shaft in the Velvet Abyss. It was found to be there the next morning. The Empress calls on it every ninth day with a bag of tools, and the Sovereign holds the lamp.",
    "In that year a carousel was set turning at the foot of the Rain Shaft in the Velvet Abyss. It was found to be there the next morning, and the next. The Empress and the Sovereign have been seen going down to look.",
    "In that year a carousel was set turning at the foot of the Rain Shaft in the Velvet Abyss. It was found to be there the next morning. So were the Empress and the Sovereign, in their socks, and complaints about the noise have not been upheld.",
  ],
  later: [
    {
      who: "yemo",
      talk: {
        id: "yemo_ul_queue",
        line: `I stood in a queue today. For the carousel. One simply stands there, darling, behind somebody, and the somebody moves, and so do you. I was forty minutes. I’ve never been so happy. A woman gave me half her pie.`,
        replies: [
          { say: "Did nobody let you through?", back: `The Marquis tried. A boy of five told him where the end was. *She sighs with pleasure.* He WENT, villain. He stood behind me and trod on my hem. We talked about his knees.` },
          { say: "And when you got there?", back: `Last-lamp. They’d shut. *She doesn’t look in the least put out.* I’m going again tomorrow. I know a trick now, you bring a stool.` },
        ],
      },
    },
    {
      who: "yemo",
      talk: {
        id: "yemo_ul_evening",
        line: `I still do the Small Evenings. I’d thought they wouldn’t want one, now that they’ve got the real thing. They do, though. They just look at it differently. They wave to it, when it goes.`,
        replies: [
          { say: "Do you mind that it goes?", back: `I did a whole fleet of ships last night, and I shut the fan, and I minded for about as long as it takes to say so. And then something went “hic” in the dark, and they all fell about. It’s got wonderful timing.` },
          { say: "Do one for me.", back: `*The fan opens, and for a moment there’s a grey horse in the room, warm, with its chin on your shoulder.* There. *It shuts.* Now come down and I’ll show you where I’ve mended the bear.` },
        ],
      },
    },
    {
      who: "yemo",
      talk: {
        id: "yemo_ul_carrot",
        line: `They’ve been in to dust my treasury, and there was a dreadful scene. Somebody’s thrown away the carrot. I’d a guard on that carrot. I had him in, and he said, “Majesty, it had begun to walk.”`,
        replies: [
          { say: "There’ll be another one.", back: `There IS another. There’s one every morning, on the stone, with a bite out. *She smooths the empty cushion.* I’ve put a bit of the old post here instead. The cracked bit. The ambassador from Frostveil asked if it was holy.` },
          { say: "What did you do to the guard?", back: `I promoted him. He’d kept it for months, you know. He’d been turning it so that it shouldn’t get a flat side. Nobody had told him to.` },
        ],
      },
    },
    {
      who: "yanluo",
      talk: {
        id: "yanluo_ul_carousel",
        line: "The Empress is in my ledger. One page. Under “sentence” I had left a space. On Thursday a child came in, with wet feet, and asked for the pen. She has written “let off”. It is spelt with one f. I consider the matter closed.",
        replies: [
          { say: "Did the Empress see it?", back: "She read it standing. Then she asked if she might sit down. I have a chair for that. She said something about my boots on the way out, brother, but I could not make out what it was." },
          { say: "I heard you’ve been pushing.", back: "On my free evenings. It is good for the shoulders. *He looks at his hands.* They ask me to go faster. Nobody has ever asked me that before, in my line of work." },
        ],
      },
    },
    {
      who: "meiying",
      talk: {
        id: "meiying_ul_carousel",
        line: `Four hundred years I’ve been stealing from that woman, and it’s always been pearls. Do you know what I took last night, darling? A shaving. Off the floor of her horrid workshop. It’s got a curl in it. I’ve put it in the case with the diamonds.`,
        replies: [
          { say: "Does she know?", back: `She’d swept round it. There was one shaving left in the whole place, on a saucer, by the window I use. *Her tail’s gone very stiff.* I don’t want to discuss it.` },
          { say: "You could make something too.", back: `Out of what? *She turns her empty hands over and looks at both sides of them.* I went on the ostrich. At midnight, when there was nobody there. It took me the wrong way round and it squealed like a pig. I stayed on till it got light. Tell no one.` },
        ],
      },
    },
    {
      who: "shuyao",
      talk: {
        id: "shuyao_ul_carousel",
        line: `This one went to light the lamps there, and the small ones asked this one to get on. This one explained that this one is dead. They said there was a space on the bear.`,
        replies: [
          { say: "Did you ride it?", back: `*Her lantern brightens a little on its pole.* This one does not weigh anything, so it need not have made a noise. It made the noise. This one was... It was very civil of it.` },
          { say: "And the lamps?", back: `The lanterns have all gone down to look. The whole hall. This one had to fetch them back, one by one, by the sleeve. Two of the oldest have since gone out. This one thinks that they had been waiting for something silly.` },
        ],
      },
    },
  ],
};
