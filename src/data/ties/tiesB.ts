// Between them, B: a parcel nobody will own up to, a tea that shuts your mouth, an apology that closed two river forts, a
// month's wages, a chimney with a cough, a lion that snores and a bench that wants two.
import type { Tie } from "./types";

export const TIES_B: Tie[] = [
  /* ------------------------------------------------------------------------------------------------ the parcel */
  {
    id: "tie_round_parcel",
    title: "Not Me, Sorry",
    hook: "The same parcel has come back to Zhao Linyu four times",
    cast: ["zhaolinyu", "baizhan", "liuqing"],
    steps: [
      {
        who: "zhaolinyu",
        place: { art: "halls/talisman_pavilion_3", name: "The parcels desk, Talisman Pavilion" },
        wait: "She has a parcel that won’t stay delivered",
        pages: [
          `“Don’t lift it,” says Zhao Linyu. “It’s got heavier. I’ve had it on the scales.” She minds the sect’s parcels desk of a Wednesday, for nothing, and has a separate book to enter the nothing in. On the desk there’s a thing about as big as a ham. It’s done up in string, tape, a bootlace and part of somebody’s curtain. “It came in at two catties,” she says. *Click.* “It’s been to the bathhouse, the armoury, an elder and the goat shed. This morning it weighed eleven.”`,
          `You turn it to the light. It’s been rained on. There’s a *For*, and something that could be *man*, and then the ink goes off down the paper like tadpoles. All round it, in other hands, people have written *Not me, sorry*, and *Nor me, have put in socks for the wait*, and *It is not the goats’*. “They open one corner,” says Linyu, “and they see that it’s somebody’s, and they feel dreadful, and they put something IN. It’s making a profit, Sect Master! It hasn’t got an owner, and it’s up nine catties!”`,
        ],
        ask: "She’s holding a red ticket that says UNCLAIMED, SALE FRIDAY, and she can’t seem to lick it. “I can sell anything,” she says. “I can’t sell that. Whose IS it?”",
        answers: [
          { label: "“Who brought it in?”", tone: "righteous", reply: `“Bai Zhan. He brings everything.” She has the docket; it’s been taken out and looked at until it’s gone soft. *One parcel. Ford. Old woman. Paid.* “I asked him who it was for, and he turned the colour of a brick, and said that it’d been raining.” She sticks the red ticket on her own sleeve to be rid of it. “He’s never lost me so much as a nail. You try. He’ll talk if you’re holding the other end of something. Bai Zhan’s in the yard with the wheels off.”` },
          { label: "“Open it. All the way.”", tone: "demon", reply: `“It’s SOMEBODY’S!” She’s got both arms round it before you’ve moved. It squeaks; one of the nine catties must be a toy. “I’ve had the lid off a coffin, for a valuation. But look at it, Sect Master. They’ve all been so careful with the knots.” She thinks, with her chin on the string. “Bai Zhan won’t have it cut, either. He’s carried it every time, and he puts it down as if it were asleep. Have it out with him. He’s down in the yard.”` },
          { label: "“And what did you put in?”", tone: "neutral", reply: `“I? Nothing! I’m the COUNTER!” Her thumb has stopped. “A bun,” says Zhao Linyu. “The second time round. It wasn’t costed, and I’ll thank you not to look at me. It had come such a way.” She pushes the docket across at you, rather pink. “It’ll be a very old bun by now. Go and see Bai Zhan. He was handed the thing, so he must have seen who did it, and he’s been walking round me since Monday as if I were a hole in the road.”` },
        ],
      },
      {
        who: "baizhan",
        place: { art: "halls/grand_gate_3", name: "The wagon yard" },
        wait: "He’s carried it four times, and gone quiet",
        pages: [
          `There’s a wagon up on blocks, and a pair of boots under it. “Captain,” say the boots. “Pass us the small one.” You pass him the small one. You go on passing things for a time. “It’ll be about the parcel,” says Bai Zhan. He slides out on his back, grease to the elbows, and stays down there looking at the sky. “It was the ford. Coming down in rods. I’d lent an old girl a bit of dry sacking there, the trip before. And there she is again on the bank, and she holds this up to me. I said, who’s it for? She said, ‘It’s on the front.’”`,
          {
            by: 0,
            say: [
              `“You tell Miss Zhao that her docket’s right. It’s all right, what’s on it. It’s what isn’t.” He wipes his fingers, one after another. “I looked at the front. I can do print. I’d got to the end of the *For*, and the rest of it was running down my wrist, and she’d turned to go. She’d miles to walk. I couldn’t shout after her that I’m slow.” So he’s been asking people what it says. The bath-man thought *marshal*. The cook thought *marrow*. He’s delivered it to every one of them.`,
              `“Miss Zhao says you’d have had it open.” He isn’t cross. He’d only like it known that he would have stood in the way. “I looked at the front, Captain. I can do print. I’d got to the end of the *For*, and the rest of it was running down my wrist, and she’d turned to go. I couldn’t shout after her that I’m slow.” So he’s been asking people what it says. The bath-man thought *marshal*. The cook thought *marrow*. He’s delivered it to every one of them.`,
              `“She’s told you about the bun, then,” he says. “I put in a carrot.” He wipes his fingers, one after another. “I did look at the front. I can do print. I’d got to the end of the *For*, and the rest of it was running down my wrist, and she’d turned to go. I couldn’t shout after her that I’m slow.” So he’s been asking people what it says. The bath-man thought *marshal*. The cook thought *marrow*. He’s delivered it to every one of them.`,
            ],
          },
        ],
        ask: "“Somebody’s sat at home thinking that it never came,” says Bai Zhan. “And she’s sat at hers, thinking they never said thank you.” He’s turned the small hammer over so often that it shines. “What would you do?”",
        answers: [
          { label: "“Find someone who can read rain.”", tone: "neutral", reply: `He gives it some thought. “Miss Liu,” says Bai Zhan. “Up at the Jade Pavilion. She reads letters that folk have burned.” He gets up by stages, and he wraps the parcel in his own coat to bring it to you, though the sky’s as blue as a plate. “She had it the second time round. She kept it three days.” He tucks in a sleeve. “I never liked to ask. She’d looked as if she wanted it to be for her. So go easy, Captain, with Liu Qing.”` },
          { label: "“What was she like, the old woman?”", tone: "righteous", reply: `“Little. Wet.” He’s annoyed; it isn’t enough. He shuts his eyes to look. “She’d one hand flat on the wheel, to feel was it sound. And she laughed at me, like as if we’d both been caught at something.” That’s all there is. He lifts the parcel into your arms himself. “Liu Qing had it for three days,” he says. “She knows hands. Take it up to her, Captain. Tell her I’ve kept it the right way up.” *Nod.* “I think it’s the right way up.”` },
          { label: "“You should have asked, you great ox.”", tone: "demon", reply: `“Ay,” says Bai Zhan. He’s so relieved that he sits up, and hits his head on the axle. “I should. I’ve been waiting for one of you to say it. Miss Zhao only looked at me kindly.” He rubs the place. “I’ll ask now. I’ll ask anybody. There’s Liu Qing at the Pavilion, she reads all sorts. She had it three days, and sent it back with scent on.” He puts the parcel in your arms, and squares it up. “You’d best do the talking, though. I’ll only say ‘Right’ again.”` },
        ],
      },
      {
        who: "liuqing",
        place: { art: "halls/jade_pavilion_3", name: "The Silk-Lantern Wing" },
        wait: "She kept it for three whole days",
        pages: [
          `“Oh,” says Liu Qing. “It’s come back.” She’s at her glass, with one eyebrow on, and the other has to wait while she takes the parcel from you in both arms. “Everybody who writes to me wants something, patron. And then one morning there’s this on the mat, with a knot that somebody had pulled tight with her teeth. And I thought, just for a little, now who could THAT be from?” She looks at you in the mirror. “It wasn’t for me. I could see quite well that it wasn’t. I kept it till Thursday.”`,
          {
            by: 1,
            say: [
              `“He told you to go easy with me? Did he? Oh, bless the man.” She has to find something to do with her face, so she moves the lamp round behind the paper. “I never read it properly. One doesn’t, if one’s enjoying oneself. Now, this is somebody who learned late. She draws each letter, d’you see? Like a little gate. *For. The. Man.* And that’s never *marrow*, my dear, that’s a *w*.” She stops. She tips the lamp. Then her hand goes up to her mouth. “*For the man with the wagon*,” says Liu Qing.`,
              `You tell her about the hand on the wheel, and the laugh. She likes that; she asks you to do the laugh again. Then she moves the lamp round behind the paper. “I never read it properly. One doesn’t, if one’s enjoying oneself. Now, this is somebody who learned late. She draws each letter, d’you see? Like a little gate. *For. The. Man.* And that’s never *marrow*, my dear, that’s a *w*.” She stops. She tips the lamp. Then her hand goes up to her mouth. “*For the man with the wagon*,” says Liu Qing.`,
              `“He said ‘Right’?” says Liu Qing. “That was all? To a woman standing in the rain?” She’s shaking her head as she moves the lamp round behind the paper. “I never read it properly. One doesn’t, if one’s enjoying oneself. Now, this is somebody who learned late. She draws each letter, d’you see? Like a little gate. *For. The. Man.* And that’s never *marrow*, my dear, that’s a *w*.” She stops. She tips the lamp. Then her hand goes up to her mouth. “*For the man with the wagon*,” says Liu Qing.`,
            ],
          },
        ],
        ask: "“She didn’t give it to him to TAKE,” she says, when she can. “She gave it to him.” Her eyes are wet, and the one eyebrow’s going. “He’s delivered it to the entire mountain, patron. Who’s to tell him?”",
        answers: [
          { label: "“Nobody. Let him read it.”", tone: "demon", reply: `“Cruel,” says Liu Qing, with deep approval. She takes up her finest brush. She doesn’t touch the old woman’s words. She only puts a dot beneath each, as one would for a child, so that a thumb might know where to stop. “It’ll take him a quarter of an hour. Stand well back, my dear, and don’t you dare help.” She does up the string again. She’s slipped something under it; you don’t see what. “Off you go to Bai Zhan. And I shall want to be told what his FACE does.”` },
          { label: "“You. You’re the one who found it.”", tone: "righteous", reply: `“I’ve told men that they were ruined,” she says. “I told one that he was a duke. I’ve never had a nice one. How does it go?” She practises on the stairs. She does it low, she does it grandly, and by the second landing it’s only “It’s yours, dear. It always was.” At the bottom her nerve goes, and she pushes you out ahead of her. “I’ll stand by the horses,” says Liu Qing. “You take it to Bai Zhan. If he cries, I’ll come out. If I do, I won’t.”` },
          { label: "“The usual way. On a docket.”", tone: "neutral", reply: `You write it out between you: *One parcel. To B. Zhan, wagon yard. Fifth attempt.* She puts a fee on it, and crosses that out, and puts a smaller one. “He’ll sign before he’s looked,” says Liu Qing. “He signs for everything. He does that careful *Z*.” She holds the thing for rather longer than she need. Then she pulls out one of her own hairpins, and sticks it through the string to keep the docket on. “There. That’s my socks. Take it down to Bai Zhan, patron, before I keep it again.”` },
        ],
      },
      {
        who: "baizhan",
        place: { art: "halls/grand_gate_3", name: "The wagon yard, lamp-lighting" },
        wait: "It has been his the whole time",
        pages: [
          {
            by: 2,
            say: [
              `He gets his thumb under the first dot. The horses have stopped chewing. “*For*,” says Bai Zhan. “*The. Man.*” It does take a quarter of an hour. “*With. The.*” You see it come up to him out of the paper; and you see him go back to the beginning, because that can’t be right. “There was only me had a wagon,” he says. “That day.” He looks at both his hands. “She held it out, Captain, and I said, ‘Right.’ I said, ‘I’ll see he gets it.’”`,
              `“It’s yours,” you tell him. “It always was.” He looks behind him to see who’s come in. There’s the grey mare; and there’s somebody in plum silk, over by the stalls, who’s taken a great interest in a bridle. You show him where. He goes along it with his thumb, moving his lips. “There was only me had a wagon,” he says at last. “That day.” He looks at both his hands. “She held it out, Captain, and I said, ‘Right.’ I said, ‘I’ll see he gets it.’”`,
              `He signs. He’s got it under his arm, and he’s halfway to the shed to find a dry corner for it, before he wants to know which one’s B. Zhan. Then he comes back into the light. He goes along the front of it with his thumb, moving his lips, and then he goes along the docket. “There was only me had a wagon,” he says at last. “That day.” He looks at both his hands. “She held it out, Captain, and I said, ‘Right.’ I said, ‘I’ll see he gets it.’”`,
            ],
          },
          `It’s dark by the time he’s got down through the string. You lay it all out along the tailboard: socks, soap from the bathhouse, a hoof-pick, a whistle, an elder’s second-best gloves, one carrot, one very old bun, a hairpin with a plum blossom on it. At the bottom is what she sent. It’s sacking. It’s his own bit, the dry one. She has washed it, and turned up the hem; and in a corner, in red wool, there’s a wagon, with a man on it who’s nearly all hat. “She’s gone right the way round,” says Bai Zhan, feeling along the stitches. “You’d not need to, on a sack.”`,
        ],
        ask: "He’s folded that inside his coat. He stands there with the socks in one hand and the bun in the other. “These aren’t mine, though,” he says. “These are all sorry. What’s a man do with nine catties of sorry?”",
        answers: [
          { label: "“Tie it up again. Send it round.”", tone: "righteous", reply: `“Who to?” says Bai Zhan. You say, whoever it gets to. He considers that with his head on one side, like a man listening to a wheel. In the morning it goes out with a clean label, in his own print, and that’s an hour’s work. FOR YOU, it says. Zhao Linyu enters it with the value left blank, and gives it a shelf at the Talisman Pavilion to come home to. Within the week it’s been to the wash-house, and it’s three catties up. “There’s a baby’s hat in it now,” he reports. *Nod.* “I didn’t ask.”` },
          { label: "“Put it out, and let people take.”", tone: "neutral", reply: `He planes the shelf himself. It goes up by the parcels desk, at about the height of a hand; and Zhao Linyu letters a card for it that says NOTHING TO PAY, and has to go and sit down. By evening the gloves have gone, and there’s a jar of plums. By morning the plums have gone, and there’s a boot. “Just the one,” says Bai Zhan. He turns it so the toe’s to the front, where you’d see it from the door. “Somebody’ll have the other.”` },
          { label: "“Give it all back. Every door.”", tone: "demon", reply: `He’s a man who finishes a round. So you go down the mountain with a handcart, the pair of you, knocking, and it’s no good at all. The bath-man won’t have his soap. The elder’s never seen those gloves in his life, and he puts in a scarf. You get home at midnight with fourteen catties and a hen. Zhao Linyu clears it a shelf at the Talisman Pavilion, in a kind of awe. “It can’t be got RID of,” she says. “I’ve known banks like that.” Bai Zhan’s feeding the hen the bun.` },
        ],
      },
    ],
    mark: {
      at: "talisman_pavilion",
      name: "The Shelf for Whoever",
      glyph: "寄",
      look: [
        `A plain shelf beside the parcels desk, put up by a man who builds wagons. It would carry an anvil.`,
        {
          by: 3,
          say: [
            `One fat parcel lives on it between journeys. FOR YOU, says the label. It’s never the same weight twice.`,
            `There’s a card, NOTHING TO PAY, and whatever’s been left there since breakfast. There’s generally a boot.`,
            `It all belongs to people who swear that it doesn’t. There’s a hen, and she’s got a docket.`,
          ],
        },
        {
          by: 2,
          say: [
            `Over it hangs the old label, with a dot beneath each word and a thumbprint on the last.`,
            `Over it hangs the old label. Somebody’s added, very small, in violet ink: *It always was.*`,
            `Over it hangs the docket: *Fifth attempt. Received.* The *Z* has been done with great care.`,
          ],
        },
        `The sacking isn’t there. He sits on that. It goes to the ford and back.`,
      ],
      seen: [
        { who: ["qinshuang"], line: `Qin Shuang’s got one arm in among the things on the shelf, up to the shoulder, with her eyes shut. It’s a jar of mustard. “I WON!” she shouts. She leaves a spear.` },
        { who: ["tieshan"], line: `Tie Shan takes down a pair of socks that would just about go over his thumb. He considers them. He puts them back, with a warmer pair rolled up inside.` },
        { who: ["xiewuyou"], line: `Xie Wuyou has been reading the labels for ten minutes, with both hands behind him. When he’s gone there’s a walnut on the end of the shelf, and it’s been polished.` },
        { who: ["baizhan"], line: `Bai Zhan’s at the desk, doing a label, with the brush in his fist. The queue behind him isn’t in any hurry. Now and then somebody lends him a letter.` },
        { who: ["zhaolinyu"], by: [3, 1], line: `Zhao Linyu goes by the card that says NOTHING TO PAY with her eyes front. She gets as far as the door. She comes back, and squares up the boot.` },
      ],
      art: "A stout plain oak shelf on a whitewashed wall, crowded with small unmatched things: rolled grey socks, a cake of soap, a jar of plums, one old boot turned toe outward, a whistle, a carrot, a hairpin with a plum blossom, and one fat parcel tied with string, tape, a bootlace and a strip of flowered curtain. A rain-blurred paper label is pinned above. Warm lamplight, ink and paper dust in the air.",
    },
    ends: [
      `A parcel went four times round Cloudpeak in the arms of the man it had been meant for. The Sovereign had it tied up again and sent round a fifth time, to nobody in particular, and it has been putting on weight ever since.`,
      `A parcel went four times round Cloudpeak in the arms of the man it had been meant for. What everybody had put in by way of apology was set out upon a shelf, and the Sovereign ruled that there was nothing to pay.`,
      `A parcel went four times round Cloudpeak in the arms of the man it had been meant for. The Sovereign and the captain then tried to return what had been added to it, door by door, and came home with a hen.`,
    ],
    later: [
      {
        who: "zhaolinyu",
        talk: {
          id: "zhaolinyu_ti_shelf",
          line: `I audited the shelf last night, Sovereign. Forty-one things in, forty-one out, and not a copper’s moved. *Her thumb goes up and down.* I did it three times. It BALANCES. What’s it balancing against?`,
          replies: [
            { say: "Did you take anything?", back: `A button. It’s an extremely plain button. I was going to leave something of the same value, and then I couldn’t think what I’d have wanted it for, so I left my umbrella.` },
            { say: "You could charge for storage", back: `I drew up a rate. I had it in my hand. And an old man came in and put down half a cheese, and said, ‘It’s for whoever,’ and I ate my rate. No, really. It was rice paper.` },
          ],
        },
      },
      {
        who: "baizhan",
        talk: {
          id: "baizhan_ti_ford",
          line: `Saw her. The old girl at the ford. I had it all ready, Captain, I’d said it to the horses. I got down off the box, and I said, “It came.”`,
          replies: [
            { say: "What did she say?", back: `“I know it came,” she says. “I gave it you.” *Nod.* Then she had a feel of the wheel. She says I want to look at that hub. She’s right, too.` },
            { say: "Did you tell her about the four times?", back: `Told her all of it. She’d to hold on to the mare. She’s going to do me another, she says. She’ll put my name on this one, and she’ll shout it as well.` },
          ],
        },
      },
      {
        who: "liuqing",
        talk: {
          id: "liuqing_ti_mat",
          line: `There was a parcel on my mat this morning, patron. Tied with a bootlace. It’s got my name on it, in capitals, and he’s spelt it with three *u*s.`,
          replies: [
            { say: "What was in it?", back: `A carrot. *She’s got it by her, in a narrow vase.* It’s from him, it’s to me, and he doesn’t want a single thing. I’ve looked all over it for the catch.` },
            { say: "How long will you keep it?", back: `Well, it’s mine, my dear. I needn’t give it back on Thursday. I hadn’t thought about what one does after Thursday.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the tea */
  {
    id: "tie_bitter_tea",
    title: "One Hour of Courage",
    hook: "Gu Wen would like to be brave by this afternoon",
    cast: ["guwen", "yunxi", "shenlian"],
    steps: [
      {
        who: "guwen",
        place: { art: "halls/alchemy_hall_3", name: "His consulting room" },
        wait: "He has to be brave by this afternoon",
        pages: [
          `“Hypothetically,” says Gu Wen, “if a man wanted to be brave. For about an hour.” He has your wrist, out of habit, and he’s counting something that isn’t your pulse. “I don’t mean a hero. I’ve had heroes on that bench, and they drip. I mean that he’d sit still, and look as if he were enjoying himself.” He lets go. He turns up his own left hand and frowns at the last two fingers. They’ve been going to sleep on him since the winter. There’s a cord in the palm that wants letting go.`,
          `“It’s nothing. It’s the length of a grain of rice. Only it’s Little Deng who’s doing it.” In his trade, before they give you your own knives, you do one cut by yourself, on a living person, from the first wash to the last stitch. Your master must be there, and he’s not to say a word. “Nobody would volunteer,” says Gu Wen. “So I did. And then I thought about it, Brother. She’s fourteen. She’s the best pair of hands I ever trained. And if she sees me so much as swallow, she’ll put down the blade, and she’ll never pick it up again.”`,
        ],
        ask: "“They say that Fairy Yun Xi does a tea for grief,” he remarks to the skull on his desk, “and one for sleep. I can’t very well ask her. I’ve been telling people for twenty years that it’s hot water.”",
        answers: [
          { label: "“I’ll say it’s for a friend.”", tone: "neutral", reply: `“Say that it’s for a horse.” He’s already writing it down: the horse’s weight, its age, a tendency to talk. He reads it over, and puts his pen through *horse*, and puts *man*. “She’ll know,” says Gu Wen. “They always do. I had a woman once who’d come about her sister’s bunion.” He gives you the paper. Then he gives you half a bun, for the climb. “One hour, tell her. I don’t want any left over. Ask Yun Xi if it comes by the spoon.”` },
          { label: "“Does Little Deng know that you’re scared?”", tone: "righteous", reply: `“Certainly not. I told her that I was looking forward to it.” He straightens the skull. “She said, ‘So am I, Master.’ Then she went and washed eleven bottles that were clean.” He hears that, once it’s out. You see him put it on one side, to look at later. “So it’ll have to be the tea,” says Gu Wen, rather fast. “Go up to the valley. Tell Fairy Yun Xi that I take back the hot water. I’ll take it back in WRITING, if she likes.”` },
          { label: "“Wine would be quicker.”", tone: "demon", reply: `“Wine makes me chatty.” He’s been into it, plainly. “That’s the whole trouble. It isn’t the knife. I’m afraid that I’ll say, ‘A little to the left.’ I’ll say it kindly, Brother! And she’ll hear it at her elbow for thirty years, every time that she makes a cut.” He puts your hat on your head for you. “So it’s got to be whatever they keep on the top shelf. Go and be charming at Yun Xi. Don’t tell her who.”` },
        ],
      },
      {
        who: "yunxi",
        place: { art: "realmplaces/azure_mist_valley_spring", name: "The tea stones, by the spring" },
        wait: "She makes teas, and disapproves of that one",
        pages: [
          {
            by: 0,
            say: [
              `Yun Xi reads the paper to the end. “This is a very talkative horse,” she says. She goes on with what she was doing, which is rinsing forty cups. “I do not hold with courage in a cup, Sect Master. I have been asked for it by generals, and once by a bride. They have it on for an hour, like a borrowed coat, and then somebody comes about the coat.” She holds a cup to the light. “What is it that the horse is to be brave about?” You tell her. She’s stopped rinsing.`,
              `“He takes back the hot water,” says Yun Xi. She sets down the kettle, so as to enjoy it. “He said that in front of four abbots. One of them has been unbearable ever since.” Then she takes up her cloth again; there are forty cups to do. “But I do not hold with courage in a cup, Sect Master. They have it on for an hour, like a borrowed coat, and then somebody comes about the coat. What is it that he must be so brave about?” You tell her. She’s stopped wiping.`,
              `“You have put your collar straight,” says Yun Xi. “You have come to be charming. Who wants something?” You don’t say who. “It is Gu Wen,” she says. “He is the only man I know who would send another man to be nervous for him.” She’s got forty cups to rinse, and she goes on with them. “I do not hold with courage in a cup, Sect Master. They have it on for an hour, like a borrowed coat, and then somebody comes about the coat. What is it for?” You tell her. She’s stopped rinsing.`,
            ],
          },
          `She gets up. She goes along the ledge behind the spring, past the tea for sleep and the tea for grief, to a black jar at the very end that’s standing with its face to the wall. “I made this forty years ago. It was to have been for clear speech. I told everybody that it had been a poor summer, and they have been too kind to ask again.” She holds it well away from her sleeve. “It does nothing at all. But one’s mouth goes in, like a purse. One cannot utter a word until it has finished with one, and that takes an hour. I have timed it. I missed a peace conference.”`,
        ],
        ask: "You look at one another across the jar. “I do not believe that it is bravery he is short of,” says Yun Xi slowly. “I have never given this to a living soul. Would it be kind?”",
        answers: [
          { label: "“It might be the kindest you make.”", tone: "righteous", reply: `Nobody’s ever said such a thing to her about something that stands with its face to the wall. She takes her cloth to the jar, and does round the lid. “People are so good about my tea,” she says. “They tell me it is like moonlight. I should dearly love it if just one of them were to spit.” Then she’s practical again. “It is forty years old. I will not have it said that I poisoned a physician. Take it to Shen Lian. She has eaten everything once. And you are to tell me, truthfully, what her face did.”` },
          { label: "“Let’s see.” Reach for a cup.", tone: "demon", reply: `She has your wrist before the lid’s off. “You have a sect to run. You could not even tell them that you were sorry.” She’s thinking; there’s a most unsaintly light in her eye. “There is somebody, however, who once informed me that there was nothing in this world she would not put in her mouth. It was at my table. She was on her third helping.” She ties down the lid with string. “You will take it to Shen Lian,” says Yun Xi. “Do not warn her. ...No. Warn her. But not very much.”` },
          { label: "“He’ll only say it’s hot water.”", tone: "neutral", reply: `“Not this one,” says Yun Xi, with a grim sort of pride. She spoons some into a twist of paper. It creaks. “I do wonder whether it has gone off,” she says. “How would one tell? It could hardly have got worse.” She wipes the spoon, and wipes it again. “It had better be tried by somebody who knows about poisons, and who is not polite. Take it down to Shen Lian. If she is able to tell you that it is dreadful, then it has lost its strength, and you must bring it back to me.”` },
        ],
      },
      {
        who: "shenlian",
        place: { art: "halls/alchemy_hall_3", name: "Her furnace hall" },
        wait: "Somebody had better taste it first",
        pages: [
          `“Forty years in a jar, and she’s ASHAMED of it?” says Shen Lian. “Give it here, child. I’ve drunk out of a boot.” She brews it herself, as black as a hat. She sniffs, and her eyebrows go up. Then she tosses it back as a carter would. For a moment there’s nothing. Then her lips go in. Her cheeks go in after them. One eye shuts by itself. She puts out a hand for the edge of the furnace, and you can hear her toes. It’s a hundred and forty years since that woman had nothing to say, and her five students have come round the door to see it.`,
          `She makes for the slate. WHO DID THIS, she writes. MARRY HER. She rubs that out with her elbow. NO HARM IN IT. JUST HORRIBLE. IS IT FOR GU WEN? You hadn’t said so. She flaps her free hand at you, and goes on, smaller. LITTLE DENG WAS IN HERE AT SIX THIS MORNING. WANTED SOMETHING TO MAKE HER BRAVE FOR AN HOUR. SAID IT WAS FOR A GOAT.`,
        ],
        ask: "She underlines the goat. She’s laughing, as far as her face will let her, and it’s all running down into the creases. WELL? writes Shen Lian. DO WE TELL THEM?",
        answers: [
          { label: "“Not a word. Just two cups.”", tone: "demon", reply: `TWO CUPS, she writes, and puts a box round it, and round that a wreath. She rummages out a pair that match. While the pot’s cooling she draws you a big fool and a small fool, face to face, with mouths like buttonholes. When her hour’s up it’s up all at once, in the middle of a stroke. “...AND ANOTHER THING!” bellows Shen Lian. The students scatter. “Oh, that’s better. Go on, child, find Gu Wen. He’s on the herb terrace. She wants the light.”` },
          { label: "“After. When it’s done.”", tone: "righteous", reply: `She nods at that for some time. AFTER, she writes. Then she takes her sleeve to the goat, and wipes it out very gently, so nobody else would read it. MY FIRST WAS A FISHWIFE’S THUMB, says the slate. MY TEACHER TALKED ALL THE WAY THROUGH. She looks at the words. She wipes those off as well. She’s got a cup down for him, and she finds another to go next to it, a size smaller. HERB TERRACE, writes Shen Lian. GOOD LIGHT. GU WEN’S OUT THERE NOW, PRETENDING TO PRUNE.` },
          { label: "“What did you give the goat?”", tone: "neutral", reply: `A BUN, she writes. AND A STRIP OF KID TO PRACTISE ON. She shows you. There are forty stitches in it, and each of them’s as fine as an eyelash. SHE’S BETTER THAN HE IS. DON’T SAY SO. Then the chalk snaps, and she has to do the rest with her hands: one tall person, one small one, a cup for each, and a finger laid across her puckered mouth. She turns you round to face the window. Down on the herb terrace Gu Wen’s going round and round a bush with a pair of shears.` },
        ],
      },
      {
        who: "guwen",
        place: { art: "halls/herb_terrace_3", name: "The stone table, herb terrace" },
        wait: "It’s time, and he’s pruned everything",
        pages: [
          {
            by: 2,
            say: [
              `“Two cups?” says Gu Wen. “Who’s the...” And there’s Little Deng, coming along the path with a tray of instruments and a face like paper. You give one to him, and one to her. You don’t explain. They’re both too well brought up to ask; they look into the cups, and at each other, and they drink. You watch it arrive, on either side of the table, like two people walking into the same door.`,
              `“What’s the little one for?” says Gu Wen. You say that you’ll tell him afterwards. Little Deng has come along the path, with a tray of instruments and a face like paper. She sees the small cup, and she goes pink, and looks hard at a bee. They’re neither of them going to ask. They drink. You watch it arrive, on either side of the table, like two people walking into the same door.`,
              `Little Deng’s there before you, with her instruments laid out on a cloth, and a face like paper. There’s an end of kidskin hanging out of her pocket. You put down the cups. “It’s for the nerves,” you say. “Whose?” say both of them at once. Then they’re each looking somewhere else. They drink. You watch it arrive, on either side of the table, like two people walking into the same door.`,
            ],
          },
          `It’s a very quiet hour. He can’t say “gently”. She can’t say “sorry, Master”. You can hear the bees. Somewhere about the middle her blade stops. He sees why; there’s something there that isn’t in the books. His mouth works, and nothing’s to be had from it. So he looks at her. He puts his eyebrows up, and he waits. Her lips are sewn quite as tight as his. She looks at the hand, and she looks at it from the other side. Then she turns the blade over, and goes in from there.`,
        ],
        ask: "Nine stitches. He holds his hand up to the sun, and all five fingers move. Then his mouth comes undone. “I’d have told her LEFT,” says Gu Wen to you, appalled. “I’d have been wrong! What do I say to her?”",
        answers: [
          { label: "“Tell her that.”", tone: "righteous", reply: `“I’d have said left,” he tells her. “It was the right.” Little Deng’s mouth is still a buttonhole. Above it her eyes have got very large. He feels for the roll of knives at his belt, the good ones, with his own thumb worn into the handles; and he holds it out to her across the table in the bandaged hand. She doesn’t take it. She gets hold of his sleeve instead, and puts her face in it. “Hm,” says Gu Wen, after a time. “Mind the stitches. They’re very fine work.”` },
          { label: "“Nothing. Look at her.”", tone: "neutral", reply: `She’s got both her hands up in front of her. She’s looking at the backs, and then the palms, as if they’d just been delivered. He shuts his mouth. He’s never in his life let a silence go by without treating it; and he sits there, and lets it be. The bees go on. In the end it’s she who gets there first. “Oh, MASTER,” says Little Deng, “that was HORRIBLE.” She means the tea. “Wasn’t it?” he says, enchanted. And he looks into the pot to see if there’s any left.` },
          { label: "“Ask her about the goat.”", tone: "demon", reply: `“What goat?” Little Deng goes scarlet, right up into her hair. “I said that it was for a goat,” she says in a tiny voice. “Being brave.” Gu Wen looks at her. “I’d thought of saying a horse,” he says. It begins with him, a sort of wheeze; and in a minute the two steadiest pairs of hands on the mountain are lying across a stone table, hooting. The bandage doesn’t so much as spot. Next day Yun Xi comes down for her report, and they show her how their faces went. She makes them do it twice.` },
        ],
      },
    ],
    mark: {
      at: "herb_terrace",
      name: "The Bitter Table",
      glyph: "苦",
      look: [
        `A stone table on the herb terrace, out of the wind, with a stool on either side. The black jar stands on it, and it faces the front.`,
        {
          by: 2,
          say: [
            `The two cups match. Shen Lian’s drawing of the two fools is under the pot, for a mat.`,
            `There are two cups, one of them a size smaller, and nobody ever has to ask which is whose.`,
            `Between the cups there’s a strip of kidskin with forty stitches in it. People run a thumb along it while they wait.`,
          ],
        },
        {
          by: 3,
          say: [
            `Little Deng comes by with her own knives on her belt. She scalds the cups herself.`,
            `One rule’s been cut in the edge: *Whoever can speak first, needn’t.*`,
            `A goat has been scratched on one stool and a horse on the other.`,
          ],
        },
        `A slate hangs from the corner on a cord. One can’t say a word for an hour, and there are always people who find that they’ve something to put.`,
      ],
      seen: [
        { who: ["qinshuang", "ruoxi"], line: `Qin Shuang and Bai Ruoxi have a cup each, to settle who started it. Neither of them can utter a sound. YOU DID, says the slate. It says so on both sides.` },
        { who: ["yunxi"], line: `Somebody takes a mouthful, and pulls the most terrible face. From behind the rosemary comes a small sigh of pure happiness. You can see the hem of Yun Xi’s sleeve.` },
        { who: ["luchen"], line: `Lu Chen heard that nobody ever asked for the black jar, so he’s had three cups, out of kindness. He’s been telling the whole terrace how good it was, with his arms, since lunch.` },
        { who: ["hanfeng"], line: `Han Feng’s sat two recruits down there who won’t speak to each other. Now they can’t. It’s the best part of an hour before one of them sniggers down his nose, and that’s that.` },
        { who: ["guwen"], by: [3, 0], line: `Gu Wen’s watching Little Deng do somebody’s thumb. There’s nothing on his belt, and nothing in his cup. He’s got his lips pressed together all by himself.` },
      ],
      art: "A small round table of weathered grey stone with two stone stools, set among flowering herb beds in the shelter of a low wall. On it a squat black tea jar tied down with string, a plain teapot giving off a dark thread of steam, and two cups. A schoolroom slate with a stub of chalk hangs from the edge by a cord. Bees in rosemary, afternoon light.",
    },
    ends: [
      `The physician of Cloudpeak required an hour’s courage, and the Sovereign fetched him a tea so bitter that nobody could speak. His apprentice made her first cut in perfect silence, and went home that evening with his knives.`,
      `The physician of Cloudpeak required an hour’s courage, and the Sovereign fetched him a tea so bitter that nobody could speak. His apprentice made her first cut, and for once in his life he had nothing to add.`,
      `A physician and his apprentice each asked in secret to be made brave for an hour, one of them on behalf of a goat. The Sovereign gave them both the same bitter tea, and they have been laughing about it ever since.`,
    ],
    later: [
      {
        who: "guwen",
        talk: {
          id: "guwen_ti_silence",
          line: `I tried it again, Brother. Saying nothing. A man came in about his knee, and I just sat there. It took him nine minutes, and then he told me about his wife. *He’s flexing his left hand.* It’s an outrage. It WORKS.`,
          replies: [
            { say: "Without the tea?", back: `I held my own lips. With my fingers. He took it for part of the examination. He’s told the whole of Lower Bell, and they all come in now pinching their mouths.` },
            { say: "How’s Little Deng?", back: `Insufferable. She put a stitch in the tablecloth yesterday, because it was asking for one. It’s perfect. I’ve been covering it with the salt.` },
          ],
        },
      },
      {
        who: "yunxi",
        talk: {
          id: "yunxi_ti_spit",
          line: `Somebody SPAT, Sect Master! In the rosemary! He was a tiler, and he had only wanted to know if it was as bad as they say. *Her sleeve is up to her eyes.* It was the frankest review that I have had in a hundred years.`,
          replies: [
            { say: "What did you do?", back: `I curtsied. He had not known that I was there. He has asked me whether I had anything to take away the taste. I gave him the moonlight one, and he said, “That’s just hot water, that is.”` },
            { say: "Will you make some more?", back: `I have tried. I cannot get it so bad again. It keeps coming out quite pleasant. I think that one has to be forty years younger, and extremely sure of oneself.` },
          ],
        },
      },
      {
        who: "shenlian",
        talk: {
          id: "shenlian_ti_slate",
          line: `I’ve kept that slate, child. An hour with my mouth shut, and d’you know what I found out? My five TALK. To each other. All day long. I’d always thought it was the furnace.`,
          replies: [
            { say: "What do they talk about?", back: `Me, mostly. They do my cough. Pearl does it so well that I said, “Bless you.” I could have kissed the lot of them. I threw a sponge.` },
            { say: "You could try it weekly", back: `Tuesdays! It’s on the wall! I have a cup at nine, and they get up on the benches and run the place till ten. I just sit there with my face like a boot and love it.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the apology */
  {
    id: "tie_unsent",
    title: "Look to Your Ring",
    hook: "Chi Lian has written a letter, and it isn’t a war",
    cast: ["chilian", "xiewuyou", "ruoxi"],
    steps: [
      {
        who: "chilian",
        place: { art: "realmhall/crimson_lotus_gorge_hall", name: "The Hall of Rooted Lanterns" },
        wait: "She has written something nice, she thinks",
        pages: [
          `“Read that,” says Chi Lian, “and tell me it’s friendly.” There are nine broken brushes on the floor. She isn’t looking at you, she’s looking at her toes. It seems that she dropped in at your Martial Arena, to watch the drill, and a slip of a recruit told her that she couldn’t stand on the sand in shoes. “It was RAKED,” says Chi Lian. “It had little lines in it! I only put my foot down, boy. I’ve always put my foot down.”`,
          `Three paces of Bai Ruoxi’s ring went to glass. It’s red, and it’s as smooth as a plate, and it was still ticking when she left. “She rakes that herself. That boy told me. Every morning, before there’s anybody up. And she came and had a look at it, and do you know what she said? She said, ‘Oh.’” Chi Lian glares at you. “I’ve been cursed by patriarchs. I’ve been called a pestilence, in verse. And I haven’t slept for a week, for that ‘Oh’!”`,
        ],
        ask: "*BAI RUOXI. You know what I did to your ground. I am coming on the ninth with everything I’ve got, and I shan’t leave until it’s settled between us. Look to your ring. CHI LIAN.* She’s chewing her hair. “Is it too soppy?”",
        answers: [
          { label: "“It’s certainly direct.”", tone: "neutral", reply: `“That’s what I thought!” She’s lit up with relief. “I took out a whole line about her being a decent sort of girl. I thought, steady on, Lian.” She blows on the wax, and it boils. Then she has it back off you, to look at again. “Only I’ve never sent one. I’ve said it, the once, to a laundress. You can’t see their FACE, with a letter.” She shoves it down your front. “You’ve got that fellow with the fan who writes to emperors. Have Xie Wuyou see to the spelling.”` },
          { label: "“Where does it say sorry?”", tone: "righteous", reply: `“It’s all THROUGH it!” She snatches it, and goes down it with a fingernail, and you see the nail get to the bottom. “I put it in,” says Chi Lian. “I know I did. It was in the second one. And the fourth.” She looks at the broken brushes. “It keeps falling out, boy. I get right up to it, and my hand goes round.” She folds the letter small, and rams it down your front. “You take it to that Xie Wuyou of yours. He gets paid for words. Let HIM put it in.”` },
          { label: "“I’d surrender at once.”", tone: "demon", reply: `“You’d what?” She reads it again, holding it further off. You can see it get to her, somewhere about ‘the ninth’. “It’s friendly,” says Chi Lian. “It’s FRIENDLY! ‘Everything I’ve got’ is a PRESENT!” She sits down on the edge of the pool, with a hiss. “What do other people put? You must get dozens.” But she won’t have it altered by you. You’d be kind. “Xie Wuyou,” she says. “He’s never been kind in his life. You go and ask him what’s the matter with it.”` },
        ],
      },
      {
        who: "xiewuyou",
        place: { art: "halls/shadow_hall_3", name: "The paper room, Shadow Hall" },
        wait: "He knows how such letters are written",
        pages: [
          `Xie Wuyou reads it standing. He takes it across to the window, and reads it there, and lets out his breath as people do in front of a waterfall. “My lord,” he says, “with whom are we at war?” You tell him that it’s an apology. “It can’t be,” he says. “‘Look to your ring.’ I have tried all my life to frighten somebody in four words.” Some rumour of it got here at noon, it seems. He’s closed two river forts on the strength of it. He rings for a clerk and asks him, with a certain reserve, to open them again.`,
          {
            by: 0,
            say: [
              `“Direct,” he says. “Yes. So is an avalanche.” And he sits down, and dashes off four pages without lifting the brush. They’re beautiful. *It is a matter of regret*, they say, *that certain sand*. You go through them twice, and in the whole of the four pages nobody has done anything to anybody. “I’ve written eleven thousand of those,” says Xie Wuyou. He’s been watching you read. “It is regretted. It has been regretted. I have always been so careful not to say by whom.” He squares up the edges. They were quite square.`,
              `“She would like the word put in,” he says. “Quite. I must have it here somewhere.” And he sits down, and dashes off four pages without lifting the brush. They’re beautiful. *It is a matter of regret*, they say, *that certain sand*. You go through them twice. The word isn’t there either. “I’ve written eleven thousand of those,” says Xie Wuyou. He’s been watching you look. “It is regretted. It has been regretted. I have always been so careful not to say by whom.” He squares up the edges. They were quite square.`,
              `“What’s the matter with it? Nothing. It ought to be taught in schools.” But he sits down, and dashes off four pages without lifting the brush. They’re beautiful. *It is a matter of regret*, they say, *that certain sand*. You go through them twice, and in the whole of the four pages nobody has done anything to anybody. “I’ve written eleven thousand of those,” says Xie Wuyou. He’s been watching you read. “It is regretted. It has been regretted. I have always been so careful not to say by whom.” He squares up the edges.`,
            ],
          },
        ],
        ask: "He lays the two side by side. “Hers would begin a war,” he says, “and I’m afraid mine would never end one. You must take Bai Ruoxi something, my lord. Which of us is it to be?”",
        answers: [
          { label: "“Hers. Exactly as it stands.”", tone: "demon", reply: `“I had so hoped that you’d say that.” He folds it in three, with respect. “Might I have it afterwards, for the archive? I should file it under Weather.” At the door he coughs. There’s a scrap of paper between his fingers, no bigger than a ticket, and he doesn’t altogether let you take it. *Commander Bai. In the spring I had your muster roll copied. I might have asked you for it. X.* “It isn’t any good,” says Xie Wuyou. “There’s somebody in it. If you’d be so kind as to see that Ruoxi gets that as well.”` },
          { label: "“Both. Let her choose.”", tone: "neutral", reply: `“How very unfair to me,” says Xie Wuyou; but he does the two of them up together. Then he undoes them, and stands there. He takes a third bit of paper, a small one, and he writes on that so slowly that he might be cutting it in stone. *Commander Bai. In the spring I had your muster roll copied. I might have asked you for it. X.* He slides it in at the back, where somebody might miss it. “A trifle of my own,” he says. “It had been regretted, you understand. Do take it to Ruoxi before I improve it.”` },
          { label: "“Is there anybody in yours?”", tone: "righteous", reply: `The fan stops. He looks through his four pages, front and back, as you’d go through a house. “No, my lord,” says Xie Wuyou. “They’ve all gone out.” He holds a corner to the lamp. When it’s burned he finds another sheet, a very small one, and it’s some time before he’s satisfied. *Commander Bai. In the spring I had your muster roll copied. I might have asked you for it. X.* “It’s hers that matters,” he says. “Mine’s only for company. Take the two of them to Bai Ruoxi.”` },
        ],
      },
      {
        who: "ruoxi",
        place: { art: "halls/martial_arena_3", name: "Her ring, the Martial Arena" },
        wait: "It’s her ring that went to glass",
        pages: [
          {
            by: 1,
            say: [
              `Bai Ruoxi reads it on her feet, at arm’s length. “‘With everything I’ve got,’” she says. “‘Look to your ring.’” She’s gone pink with pleasure. “*That* is a letter. Nobody writes to me like that. They put, ‘We trust that this finds you.’ I am always in the *same place*.” Then she reads the scrap. It’s two lines, and it takes her longer. “I knew that it was him,” says Ruoxi. “In the spring. He walked past me every day, and he *bowed*, and he did not say.” She puts it inside her glove.`,
              `Bai Ruoxi reads the four fine pages first. “Who died?” she says. She puts them under the leg of the bench, and it stops wobbling. Then she reads Chi Lian’s. “‘With everything I’ve got,’” she says. “‘Look to your ring.’” She’s gone pink with pleasure. “*That* is a letter. Nobody writes to me like that.” There’s the scrap still. It’s two lines, and it takes her longer than all the rest. “I knew that it was him,” says Ruoxi. “He bowed to me every day, and he did not *say*.” She puts that one inside her glove.`,
              `Bai Ruoxi reads it on her feet, at arm’s length. “‘With everything I’ve got,’” she says. “‘Look to your ring.’” She’s gone pink with pleasure. “*That* is a letter. Nobody writes to me like that. They put, ‘We trust that this finds you.’” Then she turns over the scrap. There’s soot on it. It’s two lines, and it takes her longer. “I knew that it was him,” says Ruoxi. “In the spring. He bowed to me every day, and he did not *say*.” She sniffs it. “Was he on *fire*?” She puts it inside her glove.`,
            ],
          },
          `You look at the ring. It’s there in the middle of the raked sand, a great round of dark red glass with the sky lying in it. Somebody’s swept all round the edge. Somebody’s also been sliding on it; there are marks. “The pups want it broken up,” says Ruoxi. “They are angry for me. I said, *leave* it.” She lowers her voice, so that it goes no further than the wall. “I come down at night. It is still *warm*. I stand on it in my stockings. It is the most beautiful thing that anyone ever did to my floor.”`,
        ],
        ask: "“I said ‘Oh,’” says Bai Ruoxi. “Then I went for a broom, so that nobody would get sand on it. And when I came back she had *gone*. I was rude. Was I rude? What do I tell her?”",
        answers: [
          { label: "“Tell her what you’ve told me.”", tone: "righteous", reply: `“In *words*?” She tries it on the water butt. “It is warm. I like it. I said ‘Oh’ because that was all there was in there.” She stops, and wipes her forehead. “That is three things. I shall never get through three.” She writes them on her palm, in ink, and shuts her fist, and now she’ll have to do the evening drill left-handed. “Tomorrow is the ninth. Go and meet Chi Lian at the gate, {name}, and walk *slowly*. I have to learn my hand.”` },
          { label: "“Write back. Keep it short.”", tone: "neutral", reply: `*COME*, she writes. She looks at it with her head on one side. It wants something. She puts *PLEASE*, and underlines it so hard that it goes through to the bench. “That is warm,” says Ruoxi. “Is that warm? I do not want to frighten her.” You tell her that it’s very warm. She gives it to you, and salutes, for practice. “Tomorrow is the ninth. You will meet Chi Lian at the gate,” she says. “You can tell her that I have raked. I raked *round* it.”` },
          { label: "“Nothing. Let her come and see.”", tone: "demon", reply: `“An *ambush*,” says Ruoxi, much struck. “A nice one.” She’s off along the benches, giving orders. There’s to be a guard of honour, but they’re to look as if they’d been passing. There’s to be tea, and it’s to be concealed. “She will think that I am angry. And then I will *not be*.” A doubt crosses her face. “It is not cruel?” A bit, you say. “Then stay with her. Tomorrow is the ninth. You meet Chi Lian at the gate, and you walk on the side where she could hold on.”` },
        ],
      },
      {
        who: "chilian",
        place: { art: "halls/martial_arena_3", name: "The arena stair, on the ninth" },
        wait: "It’s the ninth, and here she comes",
        rest: 8,
        pages: [
          `There are forty carts on the road. That was the “everything”. It’s sand, out of the bed of her own river, sieved twice and as pale as flour, and the whole of the Crimson Guard is pushing. Chi Lian’s walking in front with her shoes in her hand. “I said I’d settle it,” she tells you. “That’s GOOD sand, boy. That’s three hundred years old. I’ve slept on that.” Halfway up the arena stair she stops to admire the view; and it turns out that she’s shaking.`,
          {
            by: 2,
            say: [
              `At the top there’s Bai Ruoxi, bolt upright, with one fist shut. She opens it. She’s been sweating; it’s all run together. She looks at her palm. She looks at Chi Lian. “Warm,” says Ruoxi, at the top of her voice. “Like. *Oh*.” There’s a hush. “That is all three,” she says desperately. Chi Lian looks past her, at the ring, where it’s been swept all round the edge like something in a temple. Her mouth opens. A small puff of steam comes out, and no word with it.`,
              `She’s had *COME PLEASE* out of her bosom four times on the road, to see if it had changed. At the top there’s Bai Ruoxi in her stockings, next to the glass, with a rake. Nobody’s drawn a sword. “You’ve KEPT it,” says Chi Lian. “I slide on it,” says Ruoxi. “You WHAT?” Ruoxi shows her. She goes from one side to the other, with her arms out, and a face like an admiral. Chi Lian’s mouth opens. A small puff of steam comes out, and no word with it.`,
              `At the top there are sixty recruits, who all happen to be passing. They present arms. Chi Lian gets hold of your elbow. And there’s Bai Ruoxi, scowling like a thunderhead, with a teapot behind her back. “YOU ARE NOT IN TROUBLE!” she roars. A pigeon falls off the roof. “It is WARM,” Ruoxi shouts, crimson. “I STAND on it! I said ‘Oh’ because it was GOOD!” Chi Lian’s mouth opens. A small puff of steam comes out, and no word with it.`,
            ],
          },
        ],
        ask: "“I’m...” says Chi Lian. “I’m s...” She’s got you by the sleeve, and it’s beginning to smoke. “It’s going to come out as something ELSE,” she hisses. “I can feel it. Do something, boy!”",
        answers: [
          { label: "Push her gently on to the glass.", tone: "neutral", reply: `Her bare foot comes down on it, and it’s warm; it’s her own; it knows her. She slides. She goes the whole width with her arms going round like a mill, and at the far side there’s Ruoxi, who catches her as one would a falling post. “SORRY!” shrieks Chi Lian into a breastplate, all on one breath. It comes back off the walls, twice. “Oh,” says Ruoxi. Then they’ve both started. You’re made to go next. By dusk there’s a queue, and Captain Hong’s been across it on a tea tray.` },
          { label: "“Together, then. I’ll count three.”", tone: "righteous", reply: `“I’m sorry I MELTED it!” says Chi Lian. “I am sorry that I said ‘OH’!” bawls Ruoxi, in the same instant. They stop. Each has a look to see if the other’s hurt. “Was that IT?” says Chi Lian. “It’s tiny! I’ve been carrying that about for days!” She walks out on to the glass, and stamps, to find out if it’ll bear. Then she moves over. “Get on, soldier. What else have you got?” Ruoxi, it turns out, has a list. It starts with a goose. They send you for the tea.` },
          { label: "“Say it with forty carts.”", tone: "demon", reply: `“TIP them!” cries Chi Lian. Down it comes like snow off a roof, forty loads, hissing, until the ring’s ankle-deep, and the front rows have lost their boots. When it’s settled there’s one place in the middle, round and dark and red, where not a grain has stayed on. She’s standing on it. She looks about her. It’s very quiet. “...Sorry,” says Chi Lian. You could have heard it from the door. “That,” says Bai Ruoxi, looking round at it all, “is a *great deal* of raking.” She’s so happy that her voice cracks.` },
        ],
      },
    ],
    mark: {
      at: "martial_arena",
      name: "The Sorry Glass",
      glyph: "璃",
      look: [
        `A round of dark red glass in the middle of the arena, three paces across and level with the sand. It’s warm in all weathers. Nobody can account for it.`,
        {
          by: 3,
          say: [
            `You can go from one side to the other on your stockings, or on the tea tray that’s kept behind the rail.`,
            `There’s room on it for two to stand, if they don’t mind their toes touching. Somebody counts three.`,
            `The sand about it’s as pale as flour, and comes over your ankles. Not a grain of it will lie on the glass.`,
          ],
        },
        {
          by: 2,
          say: [
            `There’s an inky handprint on the rail beside it. It’s supposed to say three things.`,
            `Nailed to the rail is a note, *COME PLEASE*, and people who aren’t sure whether to have been known to take it at its word.`,
            `On the ninth of the month sixty recruits still happen to be passing.`,
          ],
        },
        `By custom nobody fights there. You take off your shoes, and you say it, and you’re allowed to run away afterwards.`,
      ],
      seen: [
        { who: ["xiewuyou"], line: `It isn’t light yet. Xie Wuyou’s standing on the glass in his socks, all alone, saying one short sentence over and over. Each time he gets a word further into it.` },
        { who: ["luchen", "hanfeng"], line: `Lu Chen’s on the glass, saying sorry to Han Feng for the bucket, the other bucket, the rake and the lion. “Ay,” says Han Feng, barefoot, with his eyes shut. “Go on. My feet are lovely.”` },
        { who: ["yaoling"], line: `Yao Ling’s lying flat out in the middle with her arms spread. She hasn’t done anything. She says it’s the best bit of sun on the mountain, and it’s raining.` },
        { who: ["ruoxi"], line: `The recruits believe that Bai Ruoxi comes down before dawn to rake. The rake’s leaning on the wall. From the other side of it comes a long, long slithering sound, and a bump.` },
        { who: ["qinshuang"], by: [3, 0], line: `Qin Shuang goes across on the tea tray, backwards, and out by the gate. “SORRY!” you hear, getting smaller. It’s the third time today, and it’s to the same goat.` },
      ],
      art: "A sunlit practice ring of finely raked pale sand, and in the middle of it, flush with the ground, a perfect round of dark ruby glass three paces across, like a still pool, with clouds reflected in it. Neat rake lines circle it like ripples. Two pairs of boots, one plain and one embroidered with lotuses, have been left side by side at its edge. A rake leans on a wooden rail. Nobody there.",
    },
    ends: [
      `The Demoness of the Crimson Lotus came to Cloudpeak on the ninth with everything she had, which was sand. The Sovereign gave her a small push, and she apologised at the top of her voice, sliding.`,
      `The Demoness of the Crimson Lotus came to Cloudpeak on the ninth, and two river forts had to be told twice that it was friendly. The Sovereign counted three, and two of the proudest women alive said that they were sorry, both at once.`,
      `The Demoness of the Crimson Lotus came to Cloudpeak on the ninth with forty carts, and emptied them into the Martial Arena. When the dust had settled she was heard to say one word. The Sovereign heard it from the door.`,
    ],
    later: [
      {
        who: "chilian",
        talk: {
          id: "chilian_ti_glass",
          line: `They’ve been SENDING for me, boy. Your pups. One of them had broken his sister’s kite, and he wanted to know was the glass booked. I went and held his boots for him.`,
          replies: [
            { say: "Did he manage it?", back: `He got it out in ONE! He’s seven! I said, how do you do it? He said, you just go quick, before you’ve got your mouth ready. Three hundred years, and nobody ever told me to go quick.` },
            { say: "Will you write any more letters?", back: `I’ve done Hong. ‘You’ll get what’s coming to you.’ It was a rise! He’s packed a BAG!` },
          ],
        },
      },
      {
        who: "xiewuyou",
        talk: {
          id: "xiewuyou_ti_roll",
          line: `I passed Commander Bai on the stair, my lord. I bowed. She said, “I got your paper.” And she handed me her muster roll. All of it. She’d ticked the ones who’ve grown.`,
          replies: [
            { say: "What did you do with it?", back: `I read it. I had read it before, of course; I had it by heart. I had never been told that Nan was afraid of moths. That was in the margin. One doesn’t get the margins, when one steals.` },
            { say: "And Chi Lian’s letter?", back: `Framed. I look at it when I’m tempted by an adverb. Two of the river forts have asked if they might have a copy, for morale.` },
          ],
        },
      },
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_ti_oh",
          line: `She came again. Chi Lian. She brought a *cushion*. She sat on the rail and watched me drill for two hours, and she said, “I like it when they fall over.” I think that we are friends. How do you tell?`,
          replies: [
            { say: "She’ll have come without a reason", back: `She said that she was *passing*. She lives four hundred li away. *Ruoxi works it out. It takes her as far as the ears.* ...Oh.` },
            { say: "Ask her", back: `I did. I said, “Are we friends?” She said, “Don’t be DISGUSTING.” Then she raked. She is very bad at it. I have left it how she did it.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the wages */
  {
    id: "tie_first_wages",
    title: "Nought, Nought, Nought",
    hook: "Feng Zhi has found a sum that frightens her",
    cast: ["fengzhi", "huaqian", "sutang"],
    steps: [
      {
        who: "fengzhi",
        place: { art: "realmplaces/jade_merchant_city_observatory", name: "The Star Observatory, after hours" },
        wait: "She has found a hole in your books",
        pages: [
          `“Sit down,” says Feng Zhi. “It’s money, and it isn’t good.” She has all of your sect’s pay-books up there. She’d borrowed them for a treat. “I’ve been reading them in the bath. The kitchens are charming. There’s a man in your stables who has been paid for nine months as a horse. And then I came to this.” She turns a page round to you with one finger, as one turns over something on a beach. *Hua Qian. Watch, nights.* After it there’s a column of noughts, all the way down from the day she came.`,
          `“She’s never drawn it. Not one copper! And your clerks were much too frightened to go and mention it, so they did as the rules say, and let it lie at interest. Do you know what it does, Sovereign, if it lies?” She’s worked it out, on the back of a star chart. It goes off the edge. “By the autumn it will have passed the roof. By next spring it’s the mountain. If that girl walked in on a bad day and said, ‘All of it, please,’ you’d have to give her the kitchens.”`,
        ],
        ask: "She’s got a pen ready, and one small square that’s blank. “It isn’t the sum,” says Feng Zhi. “It’s that somebody’s been owed, all this time, and nobody has told her. I can’t sleep. Will you?”",
        answers: [
          { label: "“Give me one month of it. In coin.”", tone: "righteous", reply: `She counts it herself, out of a drawer, into a plain purse. It isn’t much, a month of nights. She weighs it in her palm, as she’s seen people do. “I’ve paid armies,” she says. “I don’t believe I’ve ever watched anybody get it.” She draws the neck tight, and ties it with a ribbon, and looks at that, and takes off the ribbon. “It’s wages. It isn’t a present.” She’s quite severe about it. “You’re to put it into Hua Qian’s hand, and see that she counts it.”` },
          { label: "“Send the lot. In a cart.”", tone: "demon", reply: `“It would want nine.” But there’s a gleam. She rings for Ling, and in the end it’s one chest, with the rest of it written on a slip inside the lid. It takes two men to get it down the stair. “I’d so like to see it,” says Feng Zhi. “A person, opening that. She might scream.” You say that you doubt it. “No,” sighs the Princess. “I expect she’ll just look to see who’s inside. Go on, Sovereign. Take it to Hua Qian, before I think about the cost of the chest.”` },
          { label: "“What does she have to sign?”", tone: "neutral", reply: `It’s one line, on half a sheet: *Received.* The Princess wrote it out fair herself, and she’s put a small cross in pencil where the name would go. “Don’t try to explain interest,” says Feng Zhi. “I explained it to Ling, and she had to lie down. Get me a name, and I’ll sleep.” She doesn’t let go of the corner directly. “She does KNOW that one’s paid?” the Princess says. “One rather assumes that people have been told. Go and find Hua Qian. Ask her.”` },
        ],
      },
      {
        who: "huaqian",
        place: { art: "halls/shadow_hall_3", name: "Under the Shadow Hall eaves" },
        wait: "It’s hers, and she won’t touch it",
        pages: [
          {
            by: 0,
            say: [
              `You hold out the purse. Hua Qian looks at it. She looks at your hand, and then along the wall, both ways. “Who is it?” she says. You say that it’s for her. “No. Who’s it *for*?” Then you see what she means by it. You tell her that it’s nobody. There’s no name goes with it; it’s wages, for the nights. “I was up anyway,” says Hua Qian. She’s moved, without appearing to, to where the purse would have to come through a post to get at her.`,
              `The two men have put the chest down under the eaves, and fled. Hua Qian walks round it. She lifts the lid with one toe. “That’s a king,” she says. “That’s a king, and his brother. Who is it?” You tell her that it’s nobody. There’s no name goes with it; it’s wages, for the nights. “I was up anyway,” says Hua Qian. She lets the lid down again so slowly that it doesn’t make a sound. She’s moved, without appearing to, to the far side of a post.`,
              `You hold out the half-sheet. Hua Qian reads it from where she is. *Received.* “They’d a form like that,” she says. “Half before, and half after. Who is it?” You tell her that it’s nobody. There’s no name goes with it but hers; it’s wages, for the nights. “I was up anyway,” says Hua Qian. She’s looking at the little pencil cross as other people look at a dropped stitch, or a snake. She’s moved, without appearing to, to the far side of a post.`,
            ],
          },
          `“You get paid, there’s a job,” she says. She’s quite clear about it. She does it for you on her fingers. “There’s a job, it’s got an end. You do it. You’re done. You go out by the window. I never stopped anywhere, after the money.” That hand goes behind her back. “I’m not on a job here. Nobody booked me. I just didn’t leave.” It’s the longest speech you’ve had out of her this month. She seems to think so herself, and looks about for something to sharpen.`,
        ],
        ask: "“So put it back,” says Hua Qian. She isn’t looking at you, or at the money. “It’s a good roof. I’ve only just got it how I like it. Put it *back*.”",
        answers: [
          { label: "“Su Tang gets paid. She’s still here.”", tone: "neutral", reply: `That pulls her up. You can see her go down to the kitchen, in her head, and look in at the window. “First of the month,” says Hua Qian slowly. “She has it in her apron. She jingles. And then she’s there the next day.” It’s a while before she says any more. “How’s she do that?” You don’t know. “Ask her,” she says. “Don’t say it’s me. Say it’s somebody.” And then, from further along the gutter: “Go now. She’s doing beans. Su Tang’s in a good mood for beans.”` },
          { label: "“Nobody’s sending you anywhere.”", tone: "righteous", reply: `“They never say so. It just stops being your roof.” But she’s got her head to one side, as she does for a step on the stair. You tell her that there’s a kitchen full of people down there who’re paid on the first of the month, and they’ve been underfoot for years. She turns it over. “Su Tang,” she says. “She’s had it regular. You couldn’t shift her with a crowbar.” There’s a pause. “What’s she do with it, after? Go and ask Su Tang. I’ll mind this. I won’t touch it.”` },
          { label: "“Then I’ll pay you to stay.”", tone: "demon", reply: `There’s the rusty noise. It’s very short. “You can’t,” says Hua Qian. “There’d be no end to it. How would I know when I’d done?” She likes that, though. She says it over again, under her breath. “It’s still money,” she says. “I know what it does down a drain, on a Friday. I don’t know what it does in a pocket.” She nods across at the kitchen chimney. “Su Tang’s had wages. Ask her what they’re for. Ask as if it was you that didn’t know.”` },
        ],
      },
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_3", name: "The gate kitchen, doing beans" },
        wait: "She’s been paid for years, and stayed",
        pages: [
          `“SOMEBODY?” says Su Tang. “Somebody who goes about on the roof?” She hasn’t stopped shelling. “I’ll tell you about somebody. I’ve had the sharpest knives in four provinces, ever since I don’t know when. I come down, and they’re done, and they’re in a row. I thought that it was the GHOST! So I sat up one night, with a cake. And there she is with my cleaver. And she says, ‘That’s for Tuesday.’ She’d had SOUP on Tuesday!” A bean goes right across the room. “She’s been paying for her suppers. With EDGES. As if I kept a SHOP!”`,
          `You tell her the rest of it, and it takes the wind out of her. She sits there with her lap full of pods. “Oh, the daft thing,” says Su Tang. “You’re not paid for being HERE. It’s so you can go OUT.” She wipes her nose on her shoulder. “My first lot was eleven coppers. And Old Meng’s wife says to me, waste it. All of it. Or it’ll never be yours, it’s only stuff that you’re minding. So I got a hat. It had a bird on it. It was DREADFUL. I wore it in bed.” She holds up a finger. “And then you’ve got to bring it home. That’s the whole trick of it.”`,
        ],
        ask: "She’s got her apron half off already. “She’ll never have bought a thing in her life,” says Su Tang. “Not for no reason. So who’s going to take her?”",
        answers: [
          { label: "“You are. I’ll keep out of it.”", tone: "righteous", reply: `“Me? To a MARKET? With HER?” She’s terrified, and delighted, and she’s got her good shoes on. By every account it’s a remarkable morning. Su Tang haggles; behind her somebody says nothing at all; and the prices come down like leaves. Hua Qian’s shown four hundred things. She doesn’t want any of them. And then Su Tang’s back in your doorway with her hair coming down. “She’s stopped,” she pants. “At a barrow. She’s gone quiet. QUIETER! Go on, Sect Master, go to Hua Qian, I’m no good, I’ll only TALK!”` },
          { label: "“She goes alone. That’s the point.”", tone: "demon", reply: `Su Tang opens her mouth, and shuts it. “It is, isn’t it?” she says. “Nobody held MY hand.” So at first light there’s a person at the kitchen door in an ordinary coat, as stiff as a plank, and Su Tang’s doing up the top button. “You ask how much, you say that’s too dear, and you pay it,” she says. “And it’s got to be no USE.” She watches her as far as the third bend. At noon she cracks. “Only LOOK,” she tells you. “Only see if Hua Qian’s all right. And then come and tell me everything.”` },
          { label: "“I will. Write me a list.”", tone: "neutral", reply: `It’s in capitals. NOT A KNIFE. NOT ROPE. NOT FOR SOMEBODY ELSE. NOTHING THAT’S A BARGAIN. Su Tang chews the end of the brush, and adds, WHATEVER IT IS DON’T LAUGH. She’s wrapped up two buns. One of them’s for if it goes well. “And you tell her about the knives,” she says, going red. “Tell her they’re not for Tuesday. She can do them if she LIKES doing them.” You needn’t go and look for Hua Qian. She’s at the gate, in an ordinary coat, and she’s early.` },
        ],
      },
      {
        who: "huaqian",
        place: { art: "cities/qingyun_market", name: "The mender’s barrow, Qingyun" },
        wait: "She has stopped in front of something",
        pages: [
          {
            by: 2,
            say: [
              `You’d have walked past the barrow: kettles, umbrellas, a boot. Hua Qian’s standing in front of it as she’d stand over a sleeping duke. “Watch,” she says. It’s a clock. It’s made like a little house, and it’s been painted by somebody who was fond of yellow. A door bangs open at the top. A wooden hen comes out, leans forward, and shouts four times. You look at the sun. It’s gone noon. “It’s wrong,” says Hua Qian. “It’s wrong different every time. Su Tang wanted to look at hats.”`,
              `She’s all right. She’s in front of a barrow, among the kettles and umbrellas, standing as she’d stand over a sleeping duke. She doesn’t ask what you’re doing there. “Watch,” says Hua Qian. It’s a clock. It’s made like a little house, and it’s been painted by somebody who was fond of yellow. A door bangs open at the top. A wooden hen comes out, leans forward, and shouts four times. You look at the sun. It’s gone noon. “It’s wrong,” she says. “It’s wrong different every time. I’ve been here since it was nine.”`,
              `She’s read the list upside down while you were reading it to her. She’s been past the knives with her eyes front. She has had her bun. And then, at a barrow, among the kettles and umbrellas, she stops as she’d stop over a sleeping duke. “Watch,” says Hua Qian. It’s a clock. It’s made like a little house, and it’s been painted by somebody who was fond of yellow. A door bangs open. A wooden hen comes out, leans forward, and shouts four times. You look at the sun. It’s gone noon. “It’s wrong,” she says. “It’s wrong different every time.”`,
            ],
          },
          `“You want to do a person,” says Hua Qian, “you need the hour. When he sleeps. When they change the lamp. It’s all clocks, that trade. I’ve got one in my neck, it won’t turn off.” The hen thinks better of something, comes out again, and adds one. You’ve never seen her look at anyone like that. “Nobody could do a job by that,” she says. “They’d be there at the wrong bell. They’d meet the milk. If you’d got that on the wall, there’s not a man in the house you could kill.”`,
        ],
        ask: "She’s asked how much. She’s said that it’s too dear. She’s paid it. Now she has the thing against her coat in both arms, ticking, and she’s lost. “Where’s it go?” says Hua Qian.",
        answers: [
          { label: "“Where people sit about. The Pavilion.”", tone: "neutral", reply: `She hangs it on the veranda of the Jade Pavilion, dead level; she can’t help that. There are two maids there with a hoop, and Painter Mi, and some people who’d only come in out of the wind. The hen shouts seven. Nobody’s got to be anywhere. “It’s mine,” says Hua Qian to all of them. It comes out like a confession. “I got it with my money.” “It’s LOVELY,” says the smaller maid. She takes that away to a chair, and it isn’t the one by the wall. After a while it strikes two, and so she stays to supper.` },
          { label: "“The kitchen. You bring it home.”", tone: "righteous", reply: `Su Tang screams. She screams again when the hen comes out. It goes up on the nail beside the dresser, where the good ladle was. “It’s DREADFUL!” she says, streaming with tears. “It’s worse than my HAT!” “It was too dear,” says Hua Qian. She’s standing up very straight. Cook dishes up dinner by it, by mistake, at half past three, and everybody comes. Hua Qian has hers at the table. In the morning the knives are done, all the same, and in a row; and there’s a slip of paper by them. *Not for Tuesday*, it says. *Just did them.*` },
          { label: "“The gate. Let everybody be late.”", tone: "demon", reply: `It goes on the inside of the Mountain Gate, under the lamp, where anyone who comes in has got to look at it. Couriers, you say. Men with plans. “They’d see it,” says Hua Qian, “and they’d think, oh, I’ve an hour yet.” One corner of her mouth has moved. The hen shouts eleven at a tax inspector, and he turns round and goes home. She’s so taken with that that she’s up on the gatepost until dark. When the porter wants to know whose it is, you hear her from the bottom of the steps. “*Mine*,” says Hua Qian.` },
        ],
      },
    ],
    mark: {
      at: ["jade_pavilion", "spirit_kitchen", "grand_gate"],
      name: "The Wrong Clock",
      glyph: "鐘",
      look: [
        `A yellow clock like a little house, with a wooden hen who comes out when it occurs to her. It’s never once been right, and it’s never been wrong the same way twice.`,
        {
          by: 0,
          say: [
            `The rest of a month’s wages hang inside it in a plain purse, for the weight.`,
            `A chest stands underneath, and people sit on it. It’s still nearly full. On the first of the month somebody takes out a copper.`,
            `Behind it there’s half a sheet of paper, signed. *Received. H.* It took her a week.`,
          ],
        },
        {
          by: 3,
          say: [
            `People come out on to the veranda to see what time it isn’t.`,
            `A very small chef’s hat has been made for the hen. It’s on crooked.`,
            `There’s a notice from the porter: *Appointments are made at the visitor’s own risk.*`,
          ],
        },
        `In the pay-book at the Metropolis there’s a line now that isn’t a nought. *Hua Qian. One clock. Wasted.* The Princess has put a ring round it.`,
      ],
      seen: [
        { who: ["yanfeiyan"], line: `Yan Feiyan’s standing in front of the clock with his list, putting the hour right in pencil. The hen shouts again. He crosses that out as well. He’s on his third sheet.` },
        { who: ["guwen"], line: `Gu Wen has agreed, in writing, to meet the council at four by the hen. He’s been asleep underneath her since noon, in perfectly good faith.` },
        { who: ["luchen"], line: `“It’s BREAKFAST!” cries Lu Chen, who’s just got up from his supper. He gazes at the hen with love, and goes to look for a bowl.` },
        { who: ["huaqian"], line: `Nobody ever winds it. It’s been wound, all the same, and the hen’s got a scarf on. Hua Qian’s on the beam overhead, looking at something else.` },
        { who: ["baizhan"], by: [3, 2], line: `A man with a sample case comes in at the gate, hears the hen, looks wildly at the sun, and runs. “That’s nine today,” says Bai Zhan, and turns over his bucket to sit down.` },
      ],
      art: "A small wall clock carved like a steep-roofed cottage, painted a cheerful, slightly clumsy yellow, with a little door flung open under the gable and a round wooden hen leaning out of it, beak wide. The hands point nowhere sensible. A plain cloth purse hangs among the pine-cone weights. It’s fixed dead level to a dark timber post, with warm evening light on one side of it.",
    },
    ends: [
      `By order of the Princess’s pen, Hua Qian of the night watch was paid. She wasted it, on the Sovereign’s advice, on a clock that is always wrong, and it hangs where people sit about and are in no hurry.`,
      `By order of the Princess’s pen, Hua Qian of the night watch was paid. She spent it on a clock that is always wrong, and carried it home to the kitchen herself, and dinner has been at half past three ever since.`,
      `By order of the Princess’s pen, Hua Qian of the night watch was paid. She spent it on a clock that is always wrong, and the Sovereign hung it in the Mountain Gate, where it has done more than the garrison.`,
    ],
    later: [
      {
        who: "fengzhi",
        talk: {
          id: "fengzhi_ti_wasted",
          line: `Your Hua Qian has submitted an expense, Sovereign. ‘Oil, for hen.’ Two coppers. She’d attached the receipt. *She has it in her sleeve.* I’ve approved it. I may have it bound.`,
          replies: [
            { say: "And the rest of what she’s owed?", back: `It’s still lying. But it’s stopped growing teeth. She’s let me put it under another heading. I offered her ‘Wages’, and ‘Reserve’. She thought about it, and said, ‘Put, for next time.’` },
            { say: "What did you waste yours on?", back: `Mine? One doesn’t get... I’ve never been... *The pen comes down.* Good heavens. Nobody’s ever paid me. I’ve looked it up. I’m owed for a whole CITY.` },
          ],
        },
      },
      {
        who: "huaqian",
        talk: {
          id: "huaqian_ti_clock",
          line: `It said nine this morning. I was going to get up. Then I thought, it’s only the hen. So I had some more. *She considers this.* I didn’t know you could.`,
          replies: [
            { say: "Has the one in your neck stopped?", back: `No. But they argue. It says four, she says eleven. While they’re at it I nod off. It’s like having parents, I should think.` },
            { say: "What’ll you buy with the next lot?", back: `Been thinking. Su Tang says you’ve only to waste the first one. After that you can get something you want. *A pause.* I’m working out what that is. I’ve got as far as ‘big’.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_ti_hat",
          line: `She asked to see the HAT! Hua Qian did! I got it down off the wardrobe, bird and all, and she looked at it from every side, and she said, “How much?” And I told her. And she said, “Too dear.” And then she SMILED, Sect Master!`,
          replies: [
            { say: "What was it like?", back: `Small! It was like when a drawer that’s always stuck comes open an inch! I didn’t say a word. I just gave her some more potatoes.` },
            { say: "Do you still wear it?", back: `We’ve each had a go. She wore it on watch. The WHOLE watch! There’s a burglar in the lower village who’s given it up and gone in for cheese.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the chimney */
  {
    id: "tie_wrong_supper",
    title: "The Gentleman in the Wall",
    hook: "Somebody else is sending suppers up the Climbing Cupboard",
    cast: ["sutang", "yaoling", "guwen"],
    from: { made: "sutang" },
    steps: [
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_3", name: "The gate kitchen, by the hatch" },
        wait: "Things come up that she never sent",
        pages: [
          `Su Tang has them laid out on the table, like a murder. There’s a black broth in a flowerpot. There’s a radish with a leaf for a hat. There’s a wooden plate with nine strawberries on it, in order of size. “Elder Quan had the broth,” she says. “THURSDAY. He thought that it was us! And he sent the pot down after with a note in it.” She shows you. It’s in writing like barbed wire. *More of the black.* “I’ve sent that man two hundred suppers, Sect Master. He’s never once said MORE!”`,
          `She’s gone about it properly. She rang the bell. She asked the tower, and the linen room; she stood up in front of the eleven maids and said, “It isn’t me, and I’m telling you, so that you’ll know I told you.” Nobody’s owned up. “So it’s getting in BELOW,” says Su Tang. “Below ME! There’s only the old ash pit under me.” She looks round at the hatch, and her voice goes down to a whisper. “I had a spoon of it. That broth. It wants salt. But it’s GOOD, and I don’t know who it IS.”`,
        ],
        ask: "“I could put flour on the shelf, and catch them by the fingers,” she says. “Only I’ve given all that up. What do you do, if you’ve given it up?”",
        answers: [
          { label: "“Send something down to them.”", tone: "neutral", reply: `She looks at you as if you’d invented bread. One small custard, with a card with a question mark on it; and you let the rope out, past the kitchen, past where it’s ever been. It goes on going. There’s a bump. A good while after that there’s a tug. The dish comes up as clean as a whistle, and there’s a daisy in it. It’s still growing. “That’s not a person,” says Su Tang slowly. “That’s YAO LING! She’s got the end of my cupboard in her FERNS! You go and see, Sect Master, I’ve got pastry on, and I’d only shout!”` },
          { label: "“I’ll climb down and look.”", tone: "demon", reply: `“In your good...” But you’ve gone. It’s black, and warm, and exactly as wide as you are. You go down past where anyone’s ever swept. At the very bottom there’s an iron door the size of a tea tray, standing open, with green light coming in round it and a smell of wet fern. There are bare footprints in the ash. One of them has clover in it. “WELL?” yells the shaft. You tell it. “YAO LING?” shouts Su Tang. “What’s she want with my CUPBOARD? Go on round, and ASK her! And don’t sit on anything!”` },
          { label: "“We’ll go round by the front, and knock.”", tone: "righteous", reply: `You take a lantern, and a plate of buns, so as not to look cross. Behind the Abode the ground drops away to the herb beds; and there’s the foot of the old shaft, under a coat of ivy, with a little iron ash-door in it. It’s been painted green. It’s got a mat. WIPE YOUR ROOTS, says the mat. “That’s Yao Ling’s writing,” whispers Su Tang. She pushes the buns into your arms. “You go in to her. If she’s nice about it I’ll cry, and I’ve got forty dinners on.”` },
        ],
      },
      {
        who: "yaoling",
        place: { art: "halls/herb_terrace_3", name: "Behind the ferns, by the ash-door" },
        wait: "The old ash-door’s been painted green",
        pages: [
          {
            by: 0,
            say: [
              `“You sent him a CUSTARD!” says Yao Ling. “He let me have it. He’s so generous.” She’s on her heels in front of the little green door, with a flowerpot in her lap, stirring. “Isn’t he lovely? I found him in the spring. I was only following a root. He’s EVER so tall, Sunlight, and he’s hollow all the way up, poor thing, and he’s warm. And he breathes! You listen.” You put your head in. The draught goes up past your ear, long and slow. It stops. It comes down. It does sound rather like it.`,
              `“Sunlight! You came out of HIM!” says Yao Ling. “What’s he like inside?” Dark, you tell her. She nods, full of sympathy. She’s on her heels in front of the little green door, with a flowerpot in her lap, stirring. “I found him in the spring. I was only following a root. He’s EVER so tall, and he’s hollow all the way up, poor thing, and he’s warm. And he breathes! You listen.” You put your head back in. The draught goes up past your ear, long and slow. It stops. It comes down. It does sound rather like it.`,
              `“Buns!” says Yao Ling. “Are they for him? He’ll be so pleased.” She’s on her heels in front of the little green door, with a flowerpot in her lap, stirring. “Isn’t he lovely? I found him in the spring. I was only following a root. He’s EVER so tall, Sunlight, and he’s hollow all the way up, poor thing, and he’s warm. And he breathes! You listen.” You put your head in. The draught goes up past your ear, long and slow. It stops. It comes down. It does sound rather like it.`,
            ],
          },
          `“So I thought, well, who FEEDS him?” she says. “And I put in a radish. And the plate came back clean! He’d been starving!” She tells you all about him, with her hands. He’s partial to strawberries. He won’t touch beetroot, he sends it back. He’s shy; he’s never said a word. “But he’s got a cough. Every night at second bell. It comes right down to the bottom, and it makes my ferns jump. It’s ever so much better than it was. I told Gu Wen all about him, and he gave me something black.”`,
        ],
        ask: "She’s looking up into the dark with her whole face. A small warm breath comes down, and moves her hair. “He had every drop on Thursday,” says Yao Ling. “D’you think he knows that it’s me?”",
        answers: [
          { label: "“He asked for more. In writing.”", tone: "righteous", reply: `“He can WRITE?” You give her the note. She gets it the right way up at the third try, and goes over it with a finger. *More of the black.* She presses it between two dock leaves, as one keeps a flower. “I must tell Gu Wen,” she says. “It’s his, the black part, I only put the mushrooms in. He never would say what he thought it was. He just said ‘Hm.’ You go, Sunlight, you’ve got shoes on. Ask Gu Wen if he may have it TWICE a day.”` },
          { label: "“What did you tell Gu Wen?”", tone: "neutral", reply: `“That I’d got a friend who’s old and thin, and stands up all day, and he’s hollow, and he lives in the wall.” She counts it off, so as to be fair. “And that he doesn’t complain, and you’d never know there was anything the matter, except at night.” It seems that Gu Wen hadn’t asked her where. He’d looked at her for quite some time. Then he’d mixed up something black, and said that it must go in while it was hot. “Do go and ask him how he KNEW,” says Yao Ling. “They haven’t even MET!”` },
          { label: "“Shout up, and ask him.”", tone: "demon", reply: `She’s never thought of that. She leans in as far as the waist. “HULLO!” calls Yao Ling. “IT’S ME! WAS IT NICE?” It goes up, and up. There’s silence for about as long as it takes an old man to get out of a chair. And then it comes down to you from two hundred feet overhead, hollow and gruff, as though the stones had cleared their throat. “*Very*,” it says. Yao Ling comes out backwards with soot up to the ears. She can’t speak. “Gu Wen!” she gets out at last, pointing up the path. “Go and tell Gu Wen! It’s WORKED!”` },
        ],
      },
      {
        who: "guwen",
        place: { art: "halls/alchemy_hall_3", name: "His consulting room" },
        wait: "He mixed it, and asked no questions",
        pages: [
          `“Ah,” says Gu Wen. “The gentleman in the wall.” He shuts the door. He looks to see if there’s anybody under the bench. “Old, thin, hollow, stands all day, won’t complain, coughs at second bell. So I thought, that’s either a chimney or Elder Quan. I can’t do a great deal for a chimney.” He unlocks a drawer, and there’s a file in it as thick as a loaf. “I’ve been after that cough for nine years, Brother. I’ve sent him syrups. I’ve sent him lozenges. He has an aspidistra up there that’s never had so much as a cold.”`,
          {
            by: 1,
            say: [
              `You tell him about the note. He makes you say it again. “*More*?” says Gu Wen. “It’s the same filthy stuff! I put it in a flowerpot, and she put in her mushrooms, and he thinks it’s his SUPPER!” He has to sit down. He’s grinning like a boy, and then he’s not. “One more fortnight, and I’d have it. But let anybody breathe the word ‘medicine’ within a mile of that tower, and it goes to the aspidistra.”`,
              `You ask him how he knew. He’s been dying to be asked. “It’s the same filthy stuff that I’ve been sending him for years!” says Gu Wen. “I put it in a flowerpot, and she put in her mushrooms, and he thinks it’s his SUPPER!” He has to sit down. He’s grinning like a boy, and then he’s not. “One more fortnight, and I’d have it. But let anybody breathe the word ‘medicine’ within a mile of that tower, and it goes to the aspidistra.”`,
              `You tell him what the wall said. He makes you do the voice. “*Very*?” says Gu Wen. “He told me it tasted of drains! It’s the same filthy stuff! I put it in a flowerpot, and she put in her mushrooms, and he thinks it’s his SUPPER!” He has to sit down. He’s grinning like a boy, and then he’s not. “One more fortnight, and I’d have it. But let anybody breathe the word ‘medicine’ within a mile of that tower, and it goes to the aspidistra.”`,
            ],
          },
        ],
        ask: "“Only there’s our friend in the ferns,” he says. “And there’s Su Tang, whose cupboard it is, and who’s sworn off secrets. I can mend a chest, Brother. Who gets told what?”",
        answers: [
          { label: "“Tell Su Tang all of it. Trust her.”", tone: "righteous", reply: `“She’ll burst,” says Gu Wen. “Nobody’s ever asked her to hold one. They only tell her not to drop it.” He chews on that. Then he pulls over a prescription slip, and writes on it in his very worst hand, so she’ll know that it’s real. *Broth, black. One flowerpot at dusk, fourteen days. To be kept from the patient by S. Tang, who is trusted with it. G. W.* He blots it. “Take that down to Su Tang,” he says. “And stand somewhere you can catch her.”` },
          { label: "“Say there’s a secret. Ask if she wants it.”", tone: "neutral", reply: `“ASK her?” says Gu Wen. He’s been a physician for twenty years, and he’s never heard of its being done that way round. She may have it now, and carry it for a fortnight; or she may leave it with you, and be told on the day, along with everybody else. “She’ll go up like a kettle,” he says. He takes down the calendar, and draws a small chimney on it, fourteen days off. Then he tears out the leaf, and gives it to you. “Show Su Tang that. I’d give a good deal to see her face. No, I wouldn’t. Go on.”` },
          { label: "“Nobody breathes a word. That’s an order.”", tone: "demon", reply: `“That’s the stuff,” says Gu Wen, and he finds you a sheet with a crest on. *By order of the Sovereign,* you write, *the contents of flowerpots are not to be discussed.* You both look at it. It’s got a certain something. You put your seal on it, and he puts his, and then for good measure the one that he uses on jars. “She’s to nail it up, and read it out,” he says. “It’ll be a great comfort to her. It’s a secret, and it’s on the WALL. Take it down to Su Tang.”` },
        ],
      },
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_3", name: "The gate kitchen, second bell" },
        wait: "It’s her cupboard, and she’s waiting",
        pages: [
          {
            by: 2,
            say: [
              `Su Tang goes through the slip with her lips moving. She gets to *trusted with it*. She goes back, and she does that bit again. “He’s put my NAME,” she says. Then you tell her the rest. She holds on to the dresser: the chimney, the flowerpot, the aspidistra. Two different noises are trying to get out of her at once. She puts a tea towel in her mouth. When she takes it out she’s perfectly calm. “I didn’t hear that from anybody,” says Su Tang. She folds up the slip, and it goes down the front of her dress.`,
              `“Is it a nice one?” says Su Tang. You say that it is. “Will it hurt anybody if I know?” No. “Will it if I DON’T?” She goes twice round the table, holding on to her own elbows. She looks at the little chimney on the calendar. “Go on, then,” she says. “I’ll have it. I’ll CARRY it.” So you tell her. She has to hang on to the dresser: the ferns, the flowerpot, the aspidistra. She puts a tea towel in her mouth. When she takes it out again she’s perfectly calm. “Fourteen days,” says Su Tang. “I’ve sat on a HEN for longer.”`,
              `She reads it out to the maids, in full, standing on a crate. *The contents of flowerpots are not to be discussed.* Nobody’s got the least idea what it’s about. They’re thrilled. Then she’s got you in the larder by the collar. “WHAT’S in the FLOWERPOTS?” You tell her. She has to hang on to the shelf: the ferns, the chimney, the aspidistra. She puts a tea towel in her mouth. When she takes it out again she’s perfectly calm. “I’m not allowed to say,” says Su Tang, trying how it feels. “It’s an ORDER. Oh, that’s LOVELY.”`,
            ],
          },
          `Second bell goes. You stand at the hatch, the two of you, with the lamp turned down, and you wait for the cough. There isn’t one. There’s only an old man’s voice, a long way up in the dark, talking to himself and quite cheerful about it. “Strawberries,” it says. And then from the other end, out of the bottom of the wall, there’s somebody singing to the chimney, very low, so as not to wake it. Su Tang has her apron up to her mouth. “She thinks he’s the WALL,” she whispers. “And he thinks she’s ME.”`,
        ],
        ask: "“They’ve been having supper together since the spring,” she says, “and they’ve never MET.” She’s wiped her eyes, and got flour in them. “I’ll not say a word about the medicine. But what do I do about the REST of it?”",
        answers: [
          { label: "“Lay a table, and ask them both.”", tone: "righteous", reply: `There’s the hatch by your own chimney, halfway between the two of them. So that’s where it goes: a tray on legs, three stools, and a card on the bell that says *Supper, wrong, all welcome*. Elder Quan comes by the rail. Yao Ling comes in by the window. She looks at him, all six feet of him, with a crumb in his beard, and you see her work it out. “You got OUT!” cries Yao Ling, and flings both her arms round him. “Hm,” says Elder Quan, from in among the lotuses. “Is there any of the black?”` },
          { label: "“Nothing. Put a bit of salt in.”", tone: "neutral", reply: `She thinks about it with her whole forehead. Then she reaches up for the jar. From that night on it stops at the kitchen on its way: up comes the flowerpot from below, and Su Tang opens her lid, puts in a pinch, and sends it on. By the end of the week there’s a tray for it beside the hatch, and people have begun leaving things there. THE WRONG SUPPER, says the card. “I’m not telling you a thing,” she says to Cook. She’s radiant with it. “I’ve got a SECRET. And I’m KEEPING it!”` },
          { label: "“Send Quan down in the cupboard.”", tone: "demon", reply: `He folds up like a ruler. “I was told there’d be strawberries,” he says with dignity, as the light leaves him. You’ve got the rope, and Su Tang has got you round the waist; and down goes Elder Quan, two hundred and twelve stairs’ worth and a cellar besides, and out by the little green door. From the ferns there’s a shriek of joy. By the time you’ve run round there Yao Ling’s dusting him off. There’s a tray set out between them on the grass. He’s showing her how he used to cough. He’s having to put it on.` },
        ],
      },
    ],
    mark: {
      at: ["abode", "spirit_kitchen", "herb_terrace"],
      name: "The Wrong Supper",
      glyph: "膳",
      look: [
        `A round wooden tray on three legs, with whatever’s on it tonight. Nobody in the kitchen sent it. There’s usually a flowerpot, and something with a leaf for a hat.`,
        {
          by: 3,
          say: [
            `It stands by the hatch at your own chimney, with three stools. Elder Quan has the one with the cushion.`,
            `It stands beside the kitchen hatch, with a salt jar. Everybody knows that there’s a secret, and they’re all very proud of it.`,
            `It stands among the ferns by the little green door. The rope’s been oiled, and there’s a cushion in the cupboard.`,
          ],
        },
        {
          by: 1,
          say: [
            `Under the pot, between two dock leaves, is a note: *More of the black.*`,
            `*Gentleman in Wall: improving,* says the card on it, in a physician’s hand.`,
            `If you call up the shaft to ask whether it was nice, the shaft will tell you.`,
          ],
        },
        `The cough hasn’t been heard for weeks. The aspidistra’s looking poorly.`,
      ],
      seen: [
        { who: ["yunxi"], line: `There’s a pickled lotus seed on the tray, in a very good dish. Elder Quan has tried it, and he’s had to be sat down. Yun Xi’s taking a great interest in the ceiling.` },
        { who: ["tieshan"], line: `Somebody’s left a rose on the wrong supper. It’s a carrot. It has forty petals. “Little Gu’s been busy,” people say, and Tie Shan agrees with every one of them that he has.` },
        { who: ["hanfeng"], line: `Han Feng puts down something that he’s calling a pancake. He looks to see if there’s anyone about. He turns the better side up. It hasn’t got a better side.` },
        { who: ["yaoling"], line: `Yao Ling’s got her ear against the chimney, and she’s nodding. “He says thank you, he’s full,” she reports. She knows quite well by now. She says that it’s only manners to ask him too.` },
        { who: ["sutang", "ruoxi"], by: [3, 1], line: `“What is this in the flowerpot?” says Bai Ruoxi, at the top of her voice. Every spoon in the kitchen stops. “I couldn’t say,” says Su Tang, scarlet, and glorious, and holding on to the sink.` },
      ],
      art: "A round three-legged wooden tray-table laid with an odd little supper: a steaming black broth in a terracotta flowerpot, a radish wearing a leaf for a hat, nine strawberries lined up by size on a wooden plate, a lopsided pancake, and a rose carved from a carrot. Behind it a plain plastered wall with a small square camphor hatch standing ajar, a brass bell beside it, and a fern growing out of the crack.",
    },
    ends: [
      `Something had been feeding the chimney at Cloudpeak, and the chimney had been getting better. The Sovereign laid a table halfway and asked both ends of it to supper, and a cough of nine years’ standing has not been heard since.`,
      `Something had been feeding the chimney at Cloudpeak, and the chimney had been getting better. On the Sovereign’s advice the kitchen added a pinch of salt and said nothing, and Su Tang has kept the secret in front of everybody ever since.`,
      `Something had been feeding the chimney at Cloudpeak. The Sovereign sent Elder Quan down on a rope to thank it, and he came out among the ferns, and stayed to strawberries.`,
    ],
    later: [
      {
        who: "sutang",
        talk: {
          id: "sutang_ti_flowerpot",
          line: `I’ve still got it! I’ve not told a soul! They come and stand there, Sect Master, and they say, “What was all that about the flowerpots?” And I say, “I COULDN’T say.” It’s better than telling! Why did nobody TELL me it’s better?`,
          replies: [
            { say: "You could tell them now", back: `I know. It’s been out for ages. Quan told everyone himself, he’s been boring on about his chest. But they don’t know that I KNEW! That’s the bit I’ve got left!` },
            { say: "I’m proud of you", back: `*She puts down what she’s holding.* You’re not to say things like that when I’ve got a pan on. ...Say it when I haven’t. I’ll be done at eight.` },
          ],
        },
      },
      {
        who: "yaoling",
        talk: {
          id: "yaoling_ti_wall",
          line: `Elder Quan came to tea! He’s got a very nice voice, once he’s out. I asked him if he missed being hollow. He thought about it for ever so long, and he said, “Less than I’d have expected.”`,
          replies: [
            { say: "Were you sad that it was only him?", back: `ONLY? There’s a whole old man in there, Sunlight! I’d thought that there was just the wall! And the wall’s still nice. I still do him a radish.` },
            { say: "What did you give him?", back: `Strawberries. He put them in order. *She’s hugging herself.* I hadn’t told him about the order! He just DID it! It’s how you can tell.` },
          ],
        },
      },
      {
        who: "guwen",
        talk: {
          id: "guwen_ti_drains",
          line: `He found out, naturally. Quan. He came down here with the empty pot, and he said, “Is this what you’ve been sending me in a BOTTLE?” Nine years, Brother. I’d been putting it in the wrong thing.`,
          replies: [
            { say: "Was he angry?", back: `Livid. He wants the recipe for the flowerpot. I’ve moved the whole dispensary over. You should see them take their drops, out of an eggcup, with a daisy in it.` },
            { say: "So it was the mushrooms", back: `I’ve tested the mushrooms. They’re mushrooms. *He rubs his nose.* It was that somebody had put a hat on the radish, I think. I can’t write that down. I’ve tried it four ways, and it keeps on looking like a joke.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the lion */
  {
    id: "tie_lions_winter",
    title: "The Lion Is Snoring",
    hook: "Han Feng has heard something odd from the lion",
    cast: ["hanfeng", "qinshuang", "yingxue"],
    from: { made: "hanfeng" },
    season: "winter",
    steps: [
      {
        who: "hanfeng",
        place: { art: "seasons/winter", name: "The Abode wall, by the lion’s trestles" },
        wait: "He won’t say it in front of recruits",
        pages: [
          `“Kid,” says Han Feng. “I’m going to ask you something, and you’re not to look at me.” He walks you round to the lion. It’s lying along its trestles by the wall, as red as ever, under a sheet that Ox’s mother hemmed. Han Feng lifts the sheet off the head with two fingers. He nods at the jaw. You put your ear down to it. For a time there’s only the wind. Then the great papier-mâché head goes, very softly, *hhhrrronk*. And after a bit, *pyoo*.`,
          `“That’s since Tuesday,” says Han Feng. “I’ve been in nine wars. I’ve slept in a tent with Fat Wen.” He’s got his hand up as if to scratch the thing behind the ear, and he sees you see it, and scratches his own. “We’re to dance him in a fortnight. The pups have got their bells on. I can’t go up to twelve pups and tell them that he’s having a lie-in.” The lion says *pyoo*. Han Feng says “Ssh,” to you, though you haven’t spoken.`,
        ],
        ask: "He puts the sheet back, and tucks it in along the bottom. “So what do you do,” says Han Feng, “with a thing that’s gone to sleep in the winter? D’you wake it?”",
        answers: [
          { label: "“You’re the one who likes him asleep.”", tone: "righteous", reply: `“Ay, well. He’s got a good face for it.” He walks up and down. He’s a man who’s hauled three hundred recruits out of bed by the ankles, and he’s going about on his toes. “But I don’t know winters. Not what you’d call a winter. We’d a bit of slush.” He stops. “Qin Shuang does. She’s from up where the birds drop off frozen. She’s in the arena; I can hear her from here. You go and ask her, kid. Only ask her OUTSIDE.”` },
          { label: "“Bang a pan. See what comes out.”", tone: "demon", reply: `“You’ll do no such thing!” He’s in front of the lion with his arms out. He looks at his arms. He puts them down. “I mean, you’d frighten the horses,” says Han Feng. “It wants somebody who knows.” He casts about. From over in the arena there’s a yell, and a crash, and somebody counting to a hundred and four. “She’ll have seen it. Up north they’ve winters that come in at the KEYHOLE. Go and see what Qin Shuang does. And you can leave that pan here with me.”` },
          { label: "“I’ll ask. I’ll say that it’s a friend’s lion.”", tone: "neutral", reply: `“Heh.” He thinks about it, all the same. “Say it’s a dog,” says Han Feng. “Say it’s a big, red dog.” He’s got the corner of the sheet in his hand yet. “There’s only the two of them who’d know. They both come from up where it’s winter nine months, and the other three it’s thinking about it. Start with Qin Shuang; she’s nearest. She’s teaching somebody to fall off things. And keep your voice down as you go past him, will you, kid? He’s only just gone over.”` },
        ],
      },
      {
        who: "qinshuang",
        place: { art: "halls/martial_arena_3", name: "The arena, off the high bar" },
        wait: "She knows about cold and sleeping things",
        pages: [
          {
            by: 0,
            say: [
              `“ASLEEP?” says Qin Shuang. She drops off the bar, and lands on somebody. “In THIS? How long for?” Since Tuesday, you say. You’ve never seen her go so white. “You’ve got to get it UP!” She has you by the coat. “You don’t ever let them SLEEP! Han Feng’s from the south, he thinks that it’s SWEET!” She’s already got a drum down from the wall, the big one, and she’s looking about for a stick.`,
              `“A PAN?” says Qin Shuang. She drops off the bar, and lands on somebody. “A pan’s no GOOD! How long’s it been asleep?” Since Tuesday, you say. You’ve never seen her go so white. “You’ve got to get it UP!” She has you by the coat. “You don’t ever let them SLEEP! He STOPPED you? He’s from the south, he thinks that it’s SWEET!” She’s already got a drum down from the wall, the big one, and she’s looking about for a stick.`,
              `“What big red DOG?” says Qin Shuang. She drops off the bar, and lands on somebody. “How long’s it been asleep?” Since Tuesday, you say. You’ve never seen her go so white. “You’ve got to get it UP!” She has you by the coat. “You don’t ever let them SLEEP! I don’t care WHOSE it is!” She’s already got a drum down from the wall, the big one, and she’s looking about for a stick.`,
            ],
          },
          `Then she tells you, hopping, with one boot off to shake out the sand. Up at the Pass there’s a drum on every patrol. If a man sits down in the snow he’s warm. He’s comfortable. He’ll tell you that he’s only having five minutes. “So you BANG it! And you SING, and you kick them, and they HATE you!” She’d a sergeant called Yuan with a voice like a gate. He sang her up nine li of ice with her eyes shut, when she was new. “I never once thanked him. I called him a PIG.” She sniffs hugely. “All the way home!”`,
        ],
        ask: "She’s got the drum on her back. It’s as big as she is. “I’ll do it NOW!” says Qin Shuang. “I’ll stand right by its EAR! ...Why are you looking at me like that?”",
        answers: [
          { label: "“It’s the lion. In our papier-mâché.”", tone: "neutral", reply: `There’s a pause. “The LION’S asleep?” she says. “OUR lion?” You’d thought she’d laugh. She sets down the drum on its side, and sits on it. “I danced with him last year,” says Qin Shuang. “I’d a go of the tail. He’s so WARM inside. I don’t know what you do for a lion.” She picks at the skin of the drum. “Ying Xue would. She’s been all by herself up there with just animals. She’ll say I’m wrong! She ALWAYS says so! Go and ask her. I’ll WAIT. I’m GOOD at waiting!” She’s tapping already.` },
          { label: "“Bring it. But let me ask one more.”", tone: "righteous", reply: `“ONE more?” It costs her something. You can see her counting how long a person’s got. “You ask Ying Xue,” says Qin Shuang. “She’s the only one who knows it like I do. She was out with the herds, all alone, and I was on the wall. She’s going to say to LEAVE it! She thinks everything ought to be let alone!” She plants the drum by the arena gate, and herself upon it, with both sticks. “If you’re not back when that candle’s down, I’m going in,” she says. “And I’ll SING!”` },
          { label: "“You’d wake the whole sect.”", tone: "demon", reply: `“GOOD!” says Qin Shuang. Then she thinks. “There’s the baby in the wash-house,” she says. “And Elder Gao. And the cat. All right! All RIGHT!” She takes off her scarf, and ties it round the head of one drumstick, and tries that on her own knee. “I can do it SMALL. I think I can do it small.” She’s never tried. “But you go to Ying Xue first. She’s in the pines. She won’t come and say so, she’ll just stand there, thinking I’m doing it wrong. Get her to say it to your FACE!”` },
        ],
      },
      {
        who: "yingxue",
        place: { art: "spots/pine_grove", name: "The pines, behind the Gate" },
        wait: "She’ll say just the opposite, and mean it",
        pages: [
          {
            by: 1,
            say: [
              `“Big Cat,” says a tree. She comes down it backwards. “Heard her. Whole wood heard her.” You explain about the lion. Ying Xue doesn’t find that odd either. She only shakes her head, and goes on shaking it. “Loud one’s wrong. You never wake them. Not in winter.” She has a hare over one shoulder and there’s snow in her eyebrows. “It’s not idle, a thing that sleeps. It’s got so much fat, so many days. It’s counted. You wake it, it runs about. It’s spent the lot by the new moon.”`,
              `“Big Cat,” says a tree. “You’ve been running.” There’s a candle, you say; and you explain about the lion. Ying Xue comes down backwards, with a hare over one shoulder and snow in her eyebrows. She doesn’t find it odd. She only shakes her head, and goes on shaking it. “Loud one’s wrong. You never wake them. Not in winter. It’s not idle, a thing that sleeps. It’s got so much fat, so many days. It’s counted. You wake it, it runs about. It’s spent the lot by the new moon.”`,
              `“Big Cat,” says a tree. “She’s doing it wrong.” You ask her if she’d say so to your face. Ying Xue comes down backwards, with a hare over one shoulder and snow in her eyebrows, and says so. You explain that it’s the lion. She doesn’t find that odd. “Never wake them. Not in winter. It’s not idle, a thing that sleeps. It’s got so much fat, so many days. It’s counted. You wake it, it runs about. It’s spent the lot by the new moon.”`,
            ],
          },
          `She walks along beside you, putting her feet where you’ve put yours. “Had a marmot,” she says, after some while. “First winter that I was out by myself. I’d dug down for a store, and there he was. All curled up. Hands on his face.” The snow creaks. “I’d nobody to talk to. So I woke him. Fed him my biscuit. He was so funny. He’d sit up in my hood.” She doesn’t tell you what the marmot did. She stops, and knocks the snow off a branch that hadn’t much on it. “Four days,” says Ying Xue. “So. I’ll come and see your lion.”`,
        ],
        ask: "She smells it from the yard gate. Her nose goes up. “It’s not the lion that’s asleep,” she says. She lies down flat, and looks up its jaw. Then she holds up her thumb: so big. “Mouse. The fat sort. The rest’s just the hollow head. Look.”",
        answers: [
          { label: "Look. And don’t breathe.", tone: "righteous", reply: `Behind the lion’s back teeth, in a bed made out of the end of his own beard, there’s a dormouse. It’s as round as a walnut. Its hands are over its face. It says *pyoo*, and forty catties of painted paper say it as well. And up against the outside of the jaw, with her tail over her nose, there’s the cat. “Keeping it warm,” breathes Ying Xue. She considers the cat. “Or for later. It’s the same face.” She doesn’t leave off looking. “You’d better get Han Feng,” she says. “Tell him slow. He’ll want to sit.”` },
          { label: "“All that, from a mouse?”", tone: "neutral", reply: `“Big things,” says Ying Xue. “It’s mostly something small in them.” You look. It’s as round as a walnut, behind the lion’s back teeth, in a bed made out of the end of his own beard, with its hands over its face. The cat’s lying against the jaw outside. It might be friendship. She’s got a hand out, not touching, only near. “It’s spent some already,” she says. “Somebody’s been in and out with a sheet. Being nice.” She sits back on her heels. “It’s for Han Feng to say. It’s his lion. You go and tell him who his lodger is.”` },
          { label: "“So we can carry him out?”", tone: "demon", reply: `You’ve got your sleeve rolled up. She takes hold of the wrist, not hard. “Warm hand,” says Ying Xue. “He’d think that it was spring.” So you look instead. It’s as round as a walnut, behind the lion’s back teeth, in a bed made out of the end of his own beard, with its hands over its face. It says *pyoo*. The whole great head says it with him. “Hear that? He’s sure of us,” she says. She lets you go. Then she takes off her own hood, and stops up the draught with it. “Fetch Han Feng. He’s got to know who’s in there, before he dances.”` },
        ],
      },
      {
        who: "hanfeng",
        place: { art: "seasons/winter", name: "The trestles, the eve of the dance" },
        wait: "The bells are on, and he’s asleep",
        rest: 8,
        pages: [
          `He’s known for a fortnight. He’s told nobody, and everyone knows. The yard’s been laid with straw. The night porter’s in felt slippers. The snow’s coming down as big as leaves, and there’s Han Feng on an upturned bucket, with twelve pups round him in their bells, all of them holding their bells still. “I’ve said to them it’s off,” he mutters. “I got as far as ‘we could always’, and little Sparrow burst into tears, without making any noise. He’d got his fist in his mouth, so he’d not wake him.”`,
          {
            by: 1,
            say: [
              `Qin Shuang’s come, with her drum. She waited a fortnight, on it, tapping. She and Ying Xue are either side of the lion’s head like two dogs over a bone. “If he goes cold you’ve got to WAKE him!” she’s whispering, at about the pitch of a normal shout. “If he wakes he goes cold,” says Ying Xue. “He’s warm NOW.” “Then we KEEP him warm!” They stop, and they look at one another, and it’s hard to say which is the more annoyed.`,
              `Qin Shuang’s come, with her drum. She had one leg in through the gate that first night, with the candle out, and Ying Xue lay down across it in the snow. They’ve been at it ever since. “If he goes cold you’ve got to WAKE him!” she’s whispering, at about the pitch of a normal shout. “If he wakes he goes cold,” says Ying Xue. “He’s warm NOW.” “Then we KEEP him warm!” They stop, and they look at one another, and it’s hard to say which is the more annoyed.`,
              `Qin Shuang’s come, with her drum, and the stick with the scarf on. She’s been practising being small. She’s got it down to about the size of a horse. “If he goes cold you’ve got to WAKE him!” she’s whispering. “If he wakes he goes cold,” says Ying Xue. “He’s warm NOW.” “Then we KEEP him warm!” They stop, and they look at one another, and it’s hard to say which is the more annoyed.`,
            ],
          },
        ],
        ask: "It’s nearly time. You can see the lamps being lit, down in the arena. *Hhhrrronk*, says the lion. They all turn round, twelve pups and two northerners and a man on a bucket. “Well, kid?” says Han Feng. “Does he dance?”",
        answers: [
          { label: "“He sleeps. We’ll dance round him.”", tone: "righteous", reply: `So the arena’s dark, and the lamps come up the hill. Everybody does it in socks. There are twelve pups and a tablecloth, and a bucket for a head; and they go round and round the trestles in the falling snow without one sound, with the bells stuffed. Qin Shuang has the drum in her arms. She’s doing it with her palm, no louder than you’d hear a heart. Halfway through, Han Feng gets up off his bucket and joins on at the end. Before anyone goes in somebody’s put a quilt over the lion, a red one, right up to the ears. He says *pyoo*.` },
          { label: "“He dances. Very, very gently.”", tone: "demon", reply: `Ying Xue packs him round with sheep’s wool, beard and all. Then they take the lion up. They go down the hill as you’d carry soup. He’s the slowest lion that was ever danced. He puts down each foot as if the ground had asked him to, and nobody in the whole arena so much as coughs. Qin Shuang has the drum. It’s one stroke to a breath, and it’s his breath. “She’s got it,” says Ying Xue, astonished. Afterwards there’s a quilt for him, and a corner of the arena, out of the wind. He’d never even turned over.` },
          { label: "“Ask him. We’ll take ‘pyoo’ for no.”", tone: "neutral", reply: `Han Feng clears his throat. He feels a fool, and he does it properly, with his hat off. “Lad,” he says into the jaw. “It’s tonight. D’you want to get up?” There’s a silence. Twelve pups lean in. “*Pyoo*,” says the lion. “That’s an order, then,” says Han Feng. He’s so relieved that he sits down in the straw. So it’s the lion who gets danced FOR. They carry him to the Mountain Gate, trestles and all, where there’s no draught; they put a red quilt over him; and all night long people come up out of the valley, in their socks, to wish him a happy New Year.` },
        ],
      },
    ],
    mark: {
      at: ["abode", "martial_arena", "grand_gate"],
      name: "The Lion’s Red Quilt",
      glyph: "眠",
      look: [
        `He’s under a red quilt with his chin on a bolster. There’s a tin funnel let into it over the jaw, so that people may listen without breathing on him.`,
        {
          by: 3,
          say: [
            `Round the trestles there’s a path worn in the grass, by feet with no shoes on.`,
            `He has the corner of the arena that’s out of the wind. The drill goes round him.`,
            `He’s in the lee of the Mountain Gate. Visitors sign the book for him first, and then for you.`,
          ],
        },
        {
          by: 1,
          say: [
            `The big drum’s hung close by, so that Qin Shuang can be ready. It’s got a sock over it.`,
            `There’s a candle beside him that’s never been lit. *For emergencies*, says the label. *Mine.*`,
            `A drumstick with a scarf on it hangs from the trestle. It’s only for singing along.`,
          ],
        },
        `The cat’s still there. Opinion is divided.`,
      ],
      seen: [
        { who: ["yanfeiyan", "sutang"], line: `Yan Feiyan has drawn up a table of the snores, by length. Su Tang’s reading over his shoulder. “He’s dreaming about CHEESE,” she says, and puts it in for him.` },
        { who: ["luchen"], line: `Lu Chen’s telling the lion about his whole day, in a whisper, through the funnel. You can hear him from the far side of the wall. The lion’s being very good about it.` },
        { who: ["qinshuang", "yingxue"], line: `Qin Shuang’s got one side of the lion, and Ying Xue has got the other. Neither of them is speaking. It takes you a minute to see that they’re both simply asleep.` },
        { who: ["tieshan"], line: `The edge of the quilt’s come untucked. Tie Shan sees to it with two fingers. He stays as he is, bent over, until he’s heard it. *Pyoo.* “Hm,” says Tie Shan.` },
        { who: ["hanfeng"], by: [3, 0], line: `At first light Han Feng goes round the lion once, in his socks, by himself. You’d take it for an inspection. He’s got one hand out behind him, like the tail.` },
      ],
      art: "A great red festival lion costume laid along wooden trestles against a snowy wall, its painted papier-mâché head resting on a bolster, eyes closed by the droop of its own fringe, tucked to the ears under a thick quilted red blanket with a small tin listening-funnel set into it. A tabby cat is curled against the jaw. Straw on the ground, a drum with a sock pulled over it, snow falling softly at blue dusk.",
    },
    ends: [
      `The Cloudpeak Lion slept through New Year’s Eve with a dormouse in his jaw. The Sovereign ruled that he wasn’t to be woken, and the whole sect danced round him in the snow in its socks, and made no noise at all.`,
      `The Cloudpeak Lion was danced on New Year’s Eve with a dormouse asleep in his jaw. By the Sovereign’s order it was done very gently, and those who saw it say that they’ve never seen a lion take such care.`,
      `Asked by the Sovereign’s command whether he would dance, the Cloudpeak Lion said “pyoo”. He was carried to the Mountain Gate with a dormouse asleep in his jaw, and the valley came up in its socks to wish him well.`,
    ],
    later: [
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_ti_lodger",
          line: `He woke up, kid. The lodger. First warm day we had. I was sat there, and he came out on the lion’s tongue, and had a stretch, and he looked at me as if I was late with his tea.`,
          replies: [
            { say: "What did you do?", back: `Saluted. Heh. You’d have done the same. He’s got a very soldierly sort of a stomach on him. Then he went off up the wall, and I’d something in my eye till dinner.` },
            { say: "Has he gone for good?", back: `He’s left his bed made. I’ve told Ox’s mother, nobody’s to comb that beard out. There’s another winter coming, isn’t there? There generally is.` },
          ],
        },
      },
      {
        who: "qinshuang",
        talk: {
          id: "qinshuang_ti_yuan",
          line: `I wrote to Sergeant YUAN! I told him about the drum, and the mouse, and how I did it with my PALM! And I put, I’m sorry I called you a pig! And he wrote BACK!`,
          replies: [
            { say: "What does he say?", back: `One LINE! *She’s got it by heart.* “You called me a lot of things. You were awake.” That’s ALL! I read it to the whole mess hall, and I had to go and stand outside!` },
            { say: "Did you tell Ying Xue?", back: `She said, “Huh.” But then she gave me a HARE! She’s still wrong! And I’m still RIGHT! We’ve agreed on it, we’re having it as two different days of the WEEK!` },
          ],
        },
      },
      {
        who: "yingxue",
        talk: {
          id: "yingxue_ti_marmot",
          line: `Loud one asked what I’d called him. The marmot. I hadn’t said he had a name. *She’s whittling. She doesn’t look round.* Nobody asked before.`,
          replies: [
            { say: "What did you call him?", back: `Friend. I was small. Didn’t know any names. *The knife stops.* She didn’t laugh. She went and got her drum, and did the small one, and then she said, “That’s his.”` },
            { say: "You needn’t tell me either", back: `Know I needn’t. That’s why you’re a good place to sit, Big Cat. *She holds it up. It’s fat, with its hands over its face.* This goes in the lion. For when he’s got company.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the bench */
  {
    id: "tie_short_leg",
    title: "The Stool That Lost",
    hook: "Shen Lian’s honest stool has met its match",
    cast: ["shenlian", "tieshan", "luchen"],
    from: { favour: "shenlian_vf_stool" },
    steps: [
      {
        who: "shenlian",
        place: { art: "halls/alchemy_hall_3", name: "Her furnace hall, by the stool" },
        wait: "Her stool’s been beaten, and she’s cross",
        pages: [
          `“Seven days,” says Shen Lian. “Seven! Sit down, child. Not there!” She’s glaring at the short-legged stool, as one would at a dog who had let in burglars. “I’ve had a judge on that. I’ve had a man who’d not told his wife about the parrot. They sit, they go *tock*, they put out a foot, and they’re so busy not falling off that it all comes out. It has never failed me.” She breathes hard through her nose. “And then I get Tie Shan. Every day at noon. He comes in, he ducks, he sits. And it doesn’t *tock*.”`,
          `She’s crawled round him with a candle. He sits on it as a hill sits on a valley. That leg’s a finger short, and he simply holds it up, with his thighs, as if it’d be rude to let it drop. “I said, ‘How’ve you been?’ He says, ‘Good.’ I said, ‘What’s the matter?’ ‘Nothing.’ A quarter of an hour! Then he gets up, and dusts it, and he says ‘Thank you,’ and he goes back to his gate.” She thumps the bench. A jar falls over. “Nobody comes seven times for nothing, child. That boy wants something out of my stool, and it can’t GET at him!”`,
        ],
        ask: "“I could saw another inch off,” says Shen Lian. She has the saw in her hand. It’s possible that she’s been holding it since breakfast. “Or you could go and have a word. What d’you think he’s come for?”",
        answers: [
          { label: "“Let me sit with him a bit.”", tone: "righteous", reply: `“Sit with him. Ay.” She puts by the saw. She’s got that look, as when a pill comes out a better colour than she’d meant. “You know, I never thought of that? I’ve been asking him things. I’ve been at him like a tooth-puller.” She fills your pocket with peppermints, and slaps it flat. “He does the gate till dusk. You take Tie Shan one of those, and don’t you open your mouth until he’s sucked it down. He chews? Then you’ve hours yet, you poor lamb. Take two.”` },
          { label: "“Saw the inch off. See what happens.”", tone: "demon", reply: `It’s off in four strokes. Tie Shan’s told that it’s his doctor’s orders, and fetched over; he ducks; he sits. The stool leans at an angle that would shoot a goat into the furnace. He’s as level as a table. There’s a bead of sweat, just the one, going down past his ear. “Comfortable?” says Shen Lian through her teeth. “Hm,” says Tie Shan. “Lovely.” He dusts it. He goes. She flings the saw into a bucket. “Get AFTER him!” she says. “Go on! Up to the gate, and have it out of Tie Shan, before I start on the FLOOR!”` },
          { label: "“Perhaps he likes the company.”", tone: "neutral", reply: `“Mine?” She roars. Then she looks at the stool again, and at the place across from it, where she always has her tea. “I do go on,” says Shen Lian. “I’ve told that lad things I never told my husbands. He knows about the abbot.” It’s begun to work on her. “He’s sat there seven days, and I’ve been the one going *tock*,” she says slowly. “Well, I’ll be pickled. You get up to the gate, child. Find out from Tie Shan what it is he wants to say. He’s heard all of mine.”` },
        ],
      },
      {
        who: "tieshan",
        place: { art: "halls/grand_gate_3", name: "The Mountain Gate" },
        wait: "He went seven times, and it didn’t work",
        pages: [
          {
            by: 0,
            say: [
              `You sit. He sucks his peppermint. It goes on for the whole of a cart, two nuns and a goose. “Mint,” says Tie Shan. Some time later he says, “It’s broken. Her stool.” *He looks into the ladle, to see how he’s taking it.* “I didn’t like to say. She’s proud of it. Everybody else sits down, and it does the thing. I sit down, and it’s just a stool.” Then he lifts the bar of the gate, one-handed, for a boy with a kite.`,
              `He’s rubbing his legs. It’s the first time that you’ve ever seen him do that. “It was lower,” says Tie Shan. “Today.” He gives you a share of the step. It’s a cart, two nuns and a goose before he says any more. “I think it’s broken. Her stool.” *He looks into the ladle, to see how he’s taking it.* “I didn’t like to say. She’s proud of it. Everybody else sits down, and it does the thing. I sit down, and it’s just a stool.”`,
              `“She’s nice,” says Tie Shan. “She told me about an abbot.” He gives you a share of the step. It’s a cart, two nuns and a goose before he says any more. “I think it’s broken, though. Her stool.” *He looks into the ladle, to see how he’s taking it.* “I didn’t like to say. She’s proud of it. Everybody else sits down, and it does the thing. I sit down, and it’s just a stool.”`,
            ],
          },
          `“I saw someone come out,” he says. “From there. He’d been in for three hours. He’d been laughing, and he’d been crying, and he was all pink.” *He puts his own big hand against his own cheek, to show you where.* “He looked like when you’ve put down something heavy. He was hopping. And I thought, how d’you get one of those? I thought, I’ll go.” It’s as much as he’s ever said to you in one go. He has to have a drink of water after it. “You’ve got to say something, to make it work, though. I sit there. I’ve got it ready. And she says how am I. And I’m good.”`,
        ],
        ask: "*He turns the ladle over, and looks at the other side.* “Everyone says ‘How are you, Tie Shan?’” says Tie Shan. “They’re nice. They’re going past.” He nods to somebody who’s going past. “How d’you do it so that it’s not going past?”",
        answers: [
          { label: "“Who was it, who came out so pink?”", tone: "neutral", reply: `“Lu Chen,” says Tie Shan. Well, naturally. “He goes past more than anyone. He says it four times a day. He says it running.” *He does Lu Chen running. It’s two fingers, along the edge of the step, and it’s very like.* “He’d know how. He talks to everybody. He talks to the bucket.” He thinks. He’s gone a bit pink himself, after all. “You could ask him,” he says. “You needn’t say who. If he says who, you can say. It’s only that Lu Chen’s got the knack.”` },
          { label: "“Start now. I’m not going past.”", tone: "righteous", reply: `So you find out what it was that he’d got ready. It takes until the lamps are lit. It isn’t anything that you’d call bad news. “There’s a wall,” says Tie Shan. “Up the back. I built it. It’s a good wall. I wanted somebody to come and see it.” That’s it; he’s carried that to the Alchemy Hall seven days running. You say that you’ll come tomorrow. *He knocks on the step twice.* “It was Lu Chen,” he says presently. “Who came out pink. He says ‘How are you’ four times a day. Would you ask him? I think he’d like the wall. He never stops long enough.”` },
          { label: "“You could pick someone up, and hold them.”", tone: "demon", reply: `“Hm,” says Tie Shan. He’s giving it serious thought. “I did that. With a tinker. I said, ‘How are YOU?’ And he said, ‘Take the money.’” It still troubles him. He shifts his boots, and gives a beetle room to go by. “It was Lu Chen,” he says. “Who came out all pink. You can’t hold on to him. I’ve tried; he thinks that it’s a game. But he’s got the knack of it.” *He knocks on the step twice.* “You find out how it’s done. You ask Lu Chen. He’ll be running past in a minute.”` },
        ],
      },
      {
        who: "luchen",
        place: { art: "halls/martial_arena_3", name: "The arena steps, sand everywhere" },
        wait: "He has the knack, Tie Shan says",
        pages: [
          {
            by: 1,
            say: [
              `“The KNACK?” says Lu Chen. “Me?” He’s run three laps round you before you get him to stand. “Elder Shen’s stool’s the BEST, Big Brother! I sat down, and it went *tock*, and I told her about when I was six! And the soup! And then I was sort of empty, in a nice way? Who wants to know?” You say that it’s somebody big. He laughs, and then you see it catch up with him, like a cart on a hill. “...Tie Shan? But he’s FINE! I ask him every day!”`,
              `“He’s got a WALL?” says Lu Chen. “He never said! What sort?” He’s run three laps round you before you get him to stand. You tell him the rest: the seven days; the stool; how you’d got it ready, and you’re good. “I did ask him, though!” says Lu Chen. “I ask him every single day! I say ‘How are you, Tie Shan?’ and he says...” You see it catch up with him, like a cart on a hill. “He says ‘Fine,’” says Lu Chen. “He says it to my BACK.”`,
              `He comes by at a run, and you stick your foot out. “That’s COOL,” says Lu Chen from the ground. He tells you all about the stool from down there: how it went *tock*, and he’d told her about when he was six, and the soup, and then he was sort of empty, in a nice way. “Does somebody want a go? Who?” You say that it’s somebody big. You see it catch up with him, like a cart on a hill. “...Tie Shan? But he’s FINE! I ask him every single day!”`,
            ],
          },
          `He sits down. He very seldom does; his knees don’t know what to do. “I don’t wait for the end,” he says in a small voice. “Do I? I go, ‘How are you!’ and I’m already at the bucket.” Sand runs out of his sleeve. “My Master used to do it with peas. He never asked me anything. He’d just put down a bowl, and shell them, really slowly, and he’d shove half over to me. And about halfway down I’d hear myself TALKING.” He looks at his hands. They’re shelling something. “You can’t look at people, when it’s that,” says Lu Chen. “You’ve got to be both looking at the PEAS.”`,
        ],
        ask: "“There’s only ONE of it!” He’s up again. “She sits across from you, and she’s looking! And he’s so POLITE, he’d hold up a house sooner than let it wobble! What if we made him one, Big Brother? What if it only went *tock* for TWO?”",
        answers: [
          { label: "“And both of them have to put a foot out.”", tone: "righteous", reply: `“YES!” It’s a plank, and there’s a leg at either end, and one in the middle that’s a finger too long. If you sit on it by yourself it just lies down at your end like a tired dog. You’ve got to have a person for the other side; and then you’ve both got to MIND. Lu Chen planes. He planes some of his thumb as well. “I can’t say to him, sorry that I’m always running,” he pants. “He’d say, ‘It’s fine.’ I’ll just carry it up. I’m going to sit on it, and not say ANYTHING! Quick, to Tie Shan, before I think of something!”` },
          { label: "“Can you sit still that long?”", tone: "neutral", reply: `He tries it, there and then. You count. He gets as far as nineteen, and he looks as though he’s going to be sick. “I’ll TRAIN!” says Lu Chen. So he saws, and you hold the plank; and in between he sits on it with his fists on his knees, turning red. It’s a plain thing, with one leg in the middle, a finger too long. It’s no use to one. By dusk he’s up to four hundred. “He holds everything up for everyone,” he says. “I’m going to hold up my END. Is Tie Shan still at the gate? You carry that side, Big Brother. Don’t let me run.”` },
          { label: "“Let’s steal one of Shen Lian’s legs.”", tone: "demon", reply: `You go in by the window. It’s good camphor, there’s an offcut under the bench where she’d sawn it, and you’re halfway out again when a voice says out of the dark, “THIRD plank along, you pair of clots. That one’s got worm.” She hands it through to you. She hands you out a saw. She asks no questions; she’s rather pointed about it. So it gets a camphor leg, in the middle, and a finger too long, and it isn’t any use to one. “It SMELLS of telling people things!” whispers Lu Chen. “Come on, Big Brother! Up to Tie Shan, before I get talking!”` },
        ],
      },
      {
        who: "tieshan",
        place: { art: "halls/grand_gate_3", name: "The Mountain Gate, at dusk" },
        wait: "Something’s being carried up to him",
        pages: [
          {
            by: 2,
            say: [
              `Tie Shan watches the bench come up the road, with four legs under it that aren’t its own. He moves a goat to make room. “That’s nice,” he says. He goes to hold it steady for you. “NO!” says Lu Chen, and claps both hands across his mouth. So Tie Shan sits. His end goes down, slowly, like a ship. He looks at the other end. It’s stuck up in the air, a good way off, with nobody on it. He looks at it for some time. Then Lu Chen gets on.`,
              `Tie Shan watches the bench come up the road, with you on one end and, on the other, Lu Chen, walking. He’s never seen him do it. “Is he ill?” says Tie Shan. He goes to hold the bench steady for you. “You’re not to HOLD it,” says Lu Chen, very careful, as if he had a mouthful of water. So Tie Shan sits. His end goes down, slowly, like a ship. The other one’s stuck up in the air, a good way off, with nobody on it. He looks at that for some time. Then Lu Chen gets on.`,
              `Tie Shan smells it before he sees it. *He puts his head up.* “Camphor,” he says. “That’s from there.” He goes to hold it steady for you. “You’re not to HOLD it!” says Lu Chen. “It’s the whole POINT!” and he claps both hands across his mouth. So Tie Shan sits. His end goes down, slowly, like a ship. The other one’s stuck up in the air, a good way off, with nobody on it. He looks at that for some time. Then Lu Chen gets on.`,
            ],
          },
          `*Tock*, it goes. They’ve both got a foot out. *Tock.* It takes them a while to get the hang of it: if one of them leans, the other’s got to know. A cart goes by. Neither of them can wave. You can see Lu Chen not talking; there’s a vein in it. He’s watching the road, and he’s got hold of the plank with both hands. *Tock*. And you hear somebody say, not very loud, as though it were about the weather: “There was a dog. When I was little. I had to leave it. I never said that to anyone.” The bench goes down a bit, on the one side; and then, on the other side, somebody shifts to bring it up.`,
        ],
        ask: "It’s dark before they’ve done. Lu Chen’s pink. Tie Shan is pinker. He gets up with great care, so as not to drop his friend. He pats the plank as one pats a horse. “It shouldn’t only be me,” says Tie Shan. “Where would you put it?”",
        answers: [
          { label: "“By her stool. She should have a go.”", tone: "neutral", reply: `“Beaten by a PLANK,” says Shen Lian; but she’s got up, and wiped her hands. She walks all the way round it. She tries the leg. “And who’s to sit the other end?” *Tie Shan ducks in under the lintel, and he sits.* *Tock.* “I’ve heard about the abbot,” he says. “What was it that you didn’t tell me?” Her mouth opens for the joke, and it isn’t there. It’s the first time that anybody’s asked her. You shoo out the five students, and you pull the door to; and you’re well across the yard before you hear her laughing.` },
          { label: "“Here. This is where people go past.”", tone: "righteous", reply: `So it stops at the gate. In the morning there’s a pedlar on the high end, with his pack on his knees. He’d only been going by. *Tie Shan sits. He looks at the road.* It’s about a cart and a half. “My feet hurt,” says the pedlar; and then he tells him about his son. When he goes off down the hill he’s swinging his arms. Lu Chen comes tearing round the corner: “How are you, Tie...” You see his heels dig in. He comes back. He walks, all the way back, and he gets up on the end. “How are you?” says Lu Chen. *Tock.*` },
          { label: "“The arena. For the ones who’ve fallen out.”", tone: "demon", reply: `“FIGHTING bench!” cries Lu Chen, charmed. The rule’s one line long, and it’s in chalk: *You two. There. Till it stops.* On the first morning there’s a pair of recruits who’ve split each other’s lips. They get on at the two ends, with their arms folded, looking opposite ways; and it drops one of them flat on his back. So he’s got to ask the other one to get on again. Then they’ve both got a foot out. *Tie Shan’s come down from his gate to see.* “They’ve gone pink,” he says to you, very low. He looks as if somebody’d given him a farm.` },
        ],
      },
    ],
    mark: {
      at: ["alchemy_hall", "grand_gate", "martial_arena"],
      name: "The Bench for Two",
      glyph: "搖",
      look: [
        `It’s a plank, with one leg in the middle that’s a finger too long. If you sit on it alone it lies down. With two it says *tock*, and you’ve got to mind each other.`,
        {
          by: 2,
          say: [
            `Somebody planed it in a great hurry. There’s a bit of him still in it.`,
            `On the underside there are pencil marks, in fives. They go up to four hundred.`,
            `The middle leg’s a bit of stolen camphor. The owner’s signed it: *Third plank along. S. L.*`,
          ],
        },
        {
          by: 3,
          say: [
            `Shen Lian’s old stool stands beside it, for beginners.`,
            `It faces the road, so that you’ve both got something to look at.`,
            `The chalk’s worn off, and nobody’s needed to put it back.`,
          ],
        },
        `There’s a dish of peas on the ground at each end. You don’t have to talk. You can just do the peas.`,
      ],
      seen: [
        { who: ["xiewuyou", "waner"], line: `Xie Wuyou’s on one end, and Ye Wan’er’s on the other, both extremely upright. Neither has spoken. *Tock.* “I’ve read your diary,” they both say.` },
        { who: ["huaqian"], line: `Hua Qian sits on it by herself, exactly over the middle, and it doesn’t move a hair. After a time she slides along a bit. She leaves the other end up, where people can see.` },
        { who: ["ruoxi", "guwen"], line: `“It *hurts*,” says Bai Ruoxi to the peas. “Since when?” says Gu Wen to the peas. “Tuesday.” *Tock.* He’s been trying to get that out of her at his desk all week.` },
        { who: ["luchen"], line: `Lu Chen’s been sitting with one of the new boys since the bell went. He hasn’t said a word. He’s crimson with it. The new boy’s got as far as his grandmother.` },
        { who: ["tieshan", "shenlian"], by: [3, 0], line: `Every day at noon Tie Shan ducks in and sits, and Shen Lian gets up on the high end with her tea. She does say things. You can tell from the way he’s listening.` },
      ],
      art: "A long, plain bench of pale planed wood outdoors on worn flagstones, balanced on one slightly over-long middle leg so that it tips gently down to one end, the other end a hand’s breadth up in the air. The middle leg is of redder camphor wood. A small earthenware dish of green peas in the pod stands on the ground at each end, with a few empty pods scattered about. Quiet, golden evening light.",
    },
    ends: [
      `Tie Shan went seven times to a stool that makes people talk, and he was too polite to let it wobble. A bench was made that needs two, and the Sovereign had it put beside the stool, where Shen Lian was its next patient.`,
      `Tie Shan went seven times to a stool that makes people talk, and he was too polite to let it wobble. A bench was made that needs two, and the Sovereign left it at the gate, for people who are only going past.`,
      `Tie Shan went seven times to a stool that makes people talk, and he was too polite to let it wobble. A bench was made that needs two, and by the Sovereign’s order the quarrels of the arena are finished upon it.`,
    ],
    later: [
      {
        who: "shenlian",
        talk: {
          id: "shenlian_ti_bench",
          line: `I got up on that bench of yours, child. With Pearl. I thought, I’ll have her secrets out in five minutes. D’you know what came out? “I’m tired.” And it was ME.`,
          replies: [
            { say: "What did Pearl say?", back: `She said, “We know. We’ve done the four o’clock furnace since the spring.” They’ve been getting up in the DARK! I’d thought it was a very good furnace!` },
            { say: "So are you resting?", back: `I’m sitting, aren’t I? *She is, too, with her boots off.* It’s disgusting. I’ve had my feet up since noon, and there’s not one thing gone bang. I’m thinking of being insulted.` },
          ],
        },
      },
      {
        who: "tieshan",
        talk: {
          id: "tieshan_ti_wall",
          line: `Lu Chen came to see the wall. *He holds up his hand, flat, to show how high.* He didn’t say anything. He looked at it. He looked at it all the way along.`,
          replies: [
            { say: "And what did you say?", back: `I said, “It’s a wall.” He said, “It’s a really GOOD wall.” *He knocks twice on the nearest thing, which is a goat.* So I’m doing another bit.` },
            { say: "How are you, Tie Shan?", back: `*He starts to say it. He stops. He looks at you, to see if you’re going past.* ...My knee clicks. And I liked my breakfast. And I’d a dream about a big fish. Have you got long?` },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_ti_nineteen",
          line: `Big Brother! I got to TWO THOUSAND! Not saying anything! I sat with Tie Shan, and I thought it’d be boring, and it was so LOUD! You can hear him thinking what to say! It’s like when a cow’s going to get up!`,
          replies: [
            { say: "What did he tell you?", back: `*He opens his mouth. He shuts it. He’s pressed both his hands on top of it.* It’s HIS! I’m KEEPING it! Is this what it’s like for everybody? It TICKLES!` },
            { say: "And who’s listening to you?", back: `He is! He said, “You go next.” So I told him about Master, and the peas, and how I ate his by mistake the last time. And he said, “He’d pushed them over.” ...He HAD, Big Brother.` },
          ],
        },
      },
    ],
  },
];
