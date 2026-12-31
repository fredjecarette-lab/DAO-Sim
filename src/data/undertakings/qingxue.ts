// Su Qingxue's undertaking: a cake knife. Her old practice sword Auntie breaks, the students bury it, and she digs it up
// again; under the grip are the names of every girl who held it, and the first of them belongs to Elder Pei. Kept from her
// own files: Auntie of the grey hilt, the red sash Elder Pei burned, thirty students, a choir in which she moves her lips.
import type { Undertaking } from "./types";

const HALL = { art: "halls/martial_arena_3", name: "The Frozen Well Sword Hall" };
const NIGHT = { art: "seasons/winter", name: "Behind the Sword Hall" };

export const UNDERTAKING_QINGXUE: Undertaking = {
  id: "qingxue",
  title: "The Late Auntie",
  hook: "Su Qingxue would like your help in robbing a grave",
  place: HALL,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "A Decent Burial",
      open: {
        pages: [
          `“One,” says Su Qingxue. “There has been a death at the hall.” She is standing in front of your desk with her hands behind her. “Two: it is a sword. Three: I have been told that point two is not to be said in front of the children.”\n\nIt’s Auntie. You’ve met. She has a grey hilt, she’s made of plain issue steel, and she disapproves of everybody. At the fourth bell this morning she went to pieces against a perfectly ordinary block, in the hands of a girl named Shu, who’s eleven, and who has been standing in the yard ever since with the hilt held out in front of her. She’s waiting to be punished. Nobody can get her to put it down.`,
          `“At Azure Peak one counted one’s broken swords aloud,” she says. “I informed Shu that it was not the custom here. She asked what *was* the custom here. I had not got one. I am afraid that I hesitated.”\n\nSo they’ve made one. All thirty of them. A very serious boy named Deng has drawn up an order of procession. There’s to be a box, and a grave beneath the plum tree, and a hymn. Qingxue has been asked to say a few words. “I have written four hundred,” she says.`,
          `She doesn’t go. She looks out of your window for some time at a wall. “There is a point four,” she says. “I do not want her buried.” Her ears have started to go pink. “I should like to have her made into a cake knife.”\n\nYou wait. It comes out in order, like teeth. “I have eaten cake. It was sent up to me, on a tray. It had always been cut already. I have never once been in the room. I am told that nobody can begin until a particular person has picked up a knife, and that they all stand round, and look at her.” She stops. “I thought that Auntie would do it well. She was never sentimental about portions.”`,
        ],
        ask: "“They have picked flowers for her,” says Qingxue. “I cannot very well tell thirty mourners that I want the body for a cake. You are said to be cunning. What does one do?”",
        answers: [
          { label: "“Bury her. Then we dig her up.”", tone: "demon", reply: `She looks at you as though you’d proposed treason. Then she looks as though she was working out the depth. “That is grave-robbing,” says Su Qingxue. “It is a dishonourable, underhanded solution, and it would take a quarter of an hour.”\n\nShe walks to the door. She walks back. “I would require a spade,” she says. “I do not own a spade. I cannot be seen to borrow one.” And then, with real anxiety, “What does one *wear*?”` },
          { label: "“Give them the funeral. It’s for Shu.”", tone: "righteous", reply: `“Yes,” she says, after a moment. “She has not put it down. If there is a box, then there is somewhere to put it.” She turns this over and seems to find it sound on every side. “Then there must be a real box, and real nails, and I shall say all four hundred words.”\n\nShe’s at the door before she adds the rest, to the doorpost. “It need not be a *deep* grave,” says Su Qingxue. “I merely observe it. The ground is quite soft, just there, and I sleep very lightly.”` },
          { label: "“Tell me about the cake first.”", tone: "neutral", reply: `“It would have a top,” she says. “They came without tops. I believe that the cooks at Azure Peak thought icing was a temptation.” She has clearly gone into it. There’d be plums. It would be round, so that nobody could get a worse corner than anybody else.\n\nShe hears herself, and shuts her mouth with a snap. “None of this is urgent. There is a funeral on Thursday.” But at the door she says, “Would *you* stand round it?” And, when you say that you would, “I had only wondered how many it takes.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "thunder_wood", effort: 1, use: "a box that could take a blow" },
        { kind: "resource", key: "flame_lily", effort: 2, use: "flowers she would have disapproved of" },
        { kind: "dish", key: "cloudcap_skewers", qty: 6, use: "the funeral supper" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "qingxue_u1a",
          line: `Deng has asked what Auntie’s last words were. I said that swords do not have any. He looked so disappointed that I told him, “Elbow.” It is what I was saying at the time. They are having it carved on the box.`,
          replies: [
            { say: "It’s a good epitaph.", back: `It is accurate. She did think it, about everybody. *She adds a lily to the bundle and measures it against the others.* I have had it corrected to “Elbow!” There was some discussion of the emphasis.` },
            { say: "How is Shu?", back: `She has been appointed chief mourner. She sleeps with the hilt under her pillow. This morning she asked whether it had hurt. *She cuts the next stem very exactly.* I said I had been hit with Auntie nine hundred times, and that on the whole I thought it was our turn.` },
          ],
        },
        {
          id: "qingxue_u1b",
          line: `You are carrying your lilies upside down. I had assumed it was a method. I have been carrying mine upside down for some time, so as not to be the only one who did not know.`,
          replies: [
            { say: "It keeps the heads fresh.", back: `Does it? *She looks into it.* It does. Then I was correct, by accident, for a quarter of a mile. I find that oddly disagreeable. It is how Lu Chen must feel every day.` },
            { say: "It isn’t a method.", back: `I see. *The lilies are righted, with dignity.* You could have said so at the bridge. A party of merchants bowed to us, and turned theirs over.` },
            { say: "You could just ask me.", back: `I could. I was trained not to. A question tells people where the wall is thin. *Four or five lilies go by.* ...What is the small yellow one called? I have never known. I have walked past it for sixteen years.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Auntie’s box",
        start: `Four sides, a lid, and a base. I have prepared a drawing. The interior is to be plain. She would not have cared for a cushion.`,
        mid: [`That is my thumb. I mention it for information.`, `One: the corner. Two: the *corner*, Sect Master.`, `Leave the last nail loose. Do not ask me why, there are children in the yard.`, `She is a little too long for it. She always was, in close work.`],
        splendid: `It is square to a hair on all four corners. I almost regret what we are going to do to it. I have tested the lid. It opens without any sound at all.`,
        fair: `One side is higher than the other three. I have told Deng that this is for drainage. He has written it down.`,
        poor: `It is a box in the sense that there is an inside. *She regards it.* The mourners will be weeping. I do not believe that they will look closely.`,
      },
      close: {
        place: NIGHT,
        pages: [
          `It’s a very good funeral. Thirty students walk behind a box, in order of height. They sing, and in the back row the Saintess of Azure Peak moves her lips. She says her four hundred words, of which the last nine aren’t on the paper. “She hit me every day,” says Qingxue. “I always knew why.” Shu puts the hilt in with her own hands and stands there with them empty, looking at them. Then somebody passes her a skewer.\n\nAt the second watch there’s one knock at your door, precisely in the centre. Qingxue’s in black, with a scarf over her hair. She has a lantern with a sock on it.`,
          `You dig. She keeps the count. The lid comes up without a sound, just as she promised, and there’s Auntie, in two halves, under a great many lilies. “I beg your pardon,” Qingxue tells her stiffly, and she gets down into the hole and begins to unwind the leather from the grip, since you can’t reforge a tang with the wrapping on. It’s old leather, black with hands. It goes round and round. Then she stops. “There is damage,” she says. “Bring the light down.”\n\nThere’s scratching on the bare steel. It goes the whole length, in rows, done with a nail or a pin. *Bao’er. Bao’er AGAIN. I hit Senior Sister and it was worth it.* And lower, in another hand: *Lin Suyin, 10, so hungry.*`,
          `“These were *issued*,” says Qingxue. “It never occurred to me that they had been issued to anybody before.” She counts them. She’s got mud to the knees, and the scarf has come off. Eleven girls, down sixty years, each of whom picked the wrapping off in the dark, and wrote what was the matter with her, and wound it up again and told nobody. “I had her for ten years. I did not look. One did not unwrap things.”\n\nThe first of all is right up under the guard, rubbed nearly smooth. You have to tilt the lantern. The letters are very large, and they lean. *PEI XIAOTAO AGED 8. WANTS PLUM CAKE.*\n\nNeither of you speaks. The only Pei at Azure Peak is Elder Pei.`,
        ],
        ask: "At the bottom there’s a space, about as long as a finger. Qingxue has put hers beside it. “It would be defacement,” she says.",
        answers: [
          { label: "“I’ve got a nail in my pocket.”", tone: "demon", reply: `“Of course you have,” she says, and takes it. She gets as far as setting the point to the steel. The lantern hisses. A dog barks somewhere down in the valley, and she waits for it to finish.\n\n“I do not know what is the matter with me,” says Su Qingxue at last. “They all did. They had got it down to three words.” She makes one small, straight scratch, the first stroke of a name, and looks at it with awe. “That will have to do for the present. Fill in the hole. Put the lilies back exactly as they were.”` },
          { label: "“Find the eleven first.”", tone: "righteous", reply: `“Find them.” She sits back on her heels in the grave. “It is an issue sword. There will be a ledger, and there will be dates. Lin Suyin was ten.” You can see it getting hold of her, line by line. “She may have eaten by now. One would like to know.”\n\nShe wraps up the two halves in her scarf, and won’t let you carry them. At the edge of the yard she says, “I shall have to write to Elder Pei. What does one put?” And then, a good way further on, with a kind of horror, “*Xiaotao*.” Little Peach.` },
          { label: "“What would you put after yours?”", tone: "neutral", reply: `“After it?” “Wants plum cake,” you say. “Is hungry. Hit Senior Sister.” She gives it her full attention, kneeling there in the mud with one hand on the cold steel, and it goes on for so long that you start to feel the frost come through your boots.\n\n“I cannot think of anything,” says Qingxue. “That is not modesty. There ought to be something. I have looked.” She climbs out, and holds down a hand for you. It’s filthy. “I will let you know,” she says, very formally, as if you’d put in a request.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Item 412",
      open: {
        pages: [
          `“One: I have written to Azure Peak for the ledger. Two: that was an error.” Qingxue puts a sheet of white paper in front of you. There are two lines on it, in a hand like a row of icicles.\n\n*Practice sword, Item 412. The property of the sect. It was not signed out. I shall collect it on the ninth. Pei.*\n\n“She is coming *herself*,” says Qingxue. “She has not left the Peak in eleven years. She did not come down for the war.”`,
          {
            by: "1c",
            say: [
              `She has slept with the pieces under her mattress, she tells you, and looks at that one small scratch each night to see if any more of it has occurred to her. “I stole from a sect, and I robbed a grave. There is a single stroke on Item 412 that was not there when it was issued. She will see it at once. She will see it from the *road*.”`,
              `The letters have gone off to all the others, ten of them, each in a fair copy. Two answers are in. Lin Suyin has an inn now, with nine kinds of dumpling. “She writes that she thinks of that sword whenever she locks up the larder. I have read it a number of times. I had meant to show it to somebody.” She hands it to you. It’s gone soft at the folds.`,
              `She has thought about your question, she tells you, on and off, for eight days. She has a list, and it’s blank. “I had supposed that everyone was the same. Then I asked Shu, in passing, what was the matter with *her*. I was given eleven things before breakfast. One of them was a tooth.”`,
            ],
          },
          `“She had the training of me from the time I was six, and she never once raised her voice,” Qingxue says. “I should like to be fair. She burned a red sash of mine once, in front of the yard, and then she told me to stand up straight.” She stands up straight. “Now I am to give her tea. And I know that she wants a *cake*. It is unbearable. It is like knowing where someone is ticklish.”`,
        ],
        ask: "“I have considered it from all sides. There are only two things in this hall that I might offer her. One is an apology. The other I do not know how to make.” She lays a recipe on the desk. There’s a protractor with it.",
        answers: [
          { label: "“Make the cake. Say nothing.”", tone: "neutral", reply: `“Say nothing,” says Qingxue. She’s taken out her brush, and puts it away again. “It would simply be there. On the table. As cakes are.” It’s plain that the audacity of this is making her light-headed.\n\nShe goes to roll up her sleeves, and finds that she’s never had to. You do the left. “What does ‘a pinch’ mean?” she asks. “It appears nine times. I have written to three cooks, and the answers cannot be reconciled.”` },
          { label: "“You don’t owe her an apology.”", tone: "righteous", reply: `“No?” It isn’t a challenge. She’d like it looked into. You remind her who’s been hitting whom, and with what, and for how many years, and she hears you to the end with her head bent. “Point taken,” says Qingxue, low.\n\nThen she turns the recipe the right way up for you. “In that case it would not be instead of anything,” she says. “It would only be a cake. She was *eight*.” She frowns at the paper. “It says ‘until it looks done’. Done *by whom*?”` },
          { label: "“Let her come. I’ll meet her at the gate.”", tone: "demon", reply: `“You would frighten her,” says Qingxue. She seems to try to picture it, and then to go on picturing it for a little longer than she’d meant to. “No. She held a gate on her own once, against sixty. You would *interest* her. That would be worse.”\n\nBut she’s stopped standing up so straight. “You may be in the room,” she decides. “Near the door. Look like yourself.” She pushes the recipe across. “And you may hold the bowl. I am told that there is a bowl.”` },
        ],
      },
      needs: [
        { kind: "herb", key: "frostplum", qty: 5, use: "plums. It says plums" },
        { kind: "resource", key: "qilin_horn", effort: 1, use: "a grip for a small hand" },
        { kind: "dish", key: "still_heart_tea", qty: 4, use: "tea that not even she can fault" },
      ],
      beside: { skill: "cooking", minutes: 20 },
      asides: [
        {
          id: "qingxue_u2a",
          line: `I have made it four times. The first was flat. The second was, I think, geological. Deng has asked if he may keep the third as a target. I should like you to taste the fourth, and to be entirely honest, and to be sitting down.`,
          replies: [
            { say: "It’s... very firm.", back: `Firm. *She writes it down.* The cook said “a brave effort”. Su Tang said “Oh!” and hugged me. You are the first to give me something that I can use. I beat it as I would a disciple. I shall beat it less.` },
            { say: "It tastes of plums.", back: `It does? *She takes the spoon out of your hand and tries it where you did.* It does. It tastes of plums and *shingle*. That is one more than the third. I am going to begin again before I lose the feeling in my wrist.` },
            { say: "You’ve got flour in your hair.", back: `One cannot see flour in my hair. *She goes to a pot lid to make sure.* I have been addressing the students since noon. They all stood very straight. I thought that they were moved.` },
          ],
        },
        {
          id: "qingxue_u2b",
          line: `When I was ten I believed that Elder Pei had no first name. Yun Xi told me it had been confiscated. I lay awake over that. I was afraid that they would come for mine.`,
          replies: [
            { say: "What was she like, young?", back: `I asked the ledger. “Pei. Punished for sleeping. Punished for whistling. Punished for a drawing of the Abbess as a heron.” It goes on for four years. *She folds the cloth in half, and in half again.* Then it stops, and she is first in everything.` },
            { say: "Did they come for yours?", back: `I was “Disciple Su” for ten years. Yun Xi wrote to me, and she would put the other one in every line, whether or not it was needed. *She says it quite easily, sifting.* So that it should not go stale, I think.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Plum cake, fifth attempt",
        start: `I have weighed everything twice. I have been told that at a certain point one must stop measuring, and use one’s feelings. You will tell me when that is.`,
        mid: [`Is this a pinch? Is *this* a pinch? Show me your fingers.`, `It has risen. I did not order it to. Is that usual?`, `Do not open the door. I have been told that it can sense doubt.`, `You have been eating the plums. I can count, Sect Master.`],
        splendid: `It is round. It has a top. *She walks the whole way round it, slowly, with her hands behind her back.* I have commanded two hundred swords, and I have never seen anything stand to attention like that.`,
        fair: `It has a slight inclination to the west. I shall serve it facing east. Otherwise I can find nothing the matter with it. I have been looking for some time.`,
        poor: `It has sunk in the middle. I have put the extra plums there, and it now resembles an *intention*. Say nothing about it to the students. They have been standing outside the door, breathing in.`,
      },
      close: {
        pages: [
          `Elder Pei comes on foot, alone, on the stroke of the hour. She’s small. It’s rather a shock. She’s seventy, white from collar to boot, and thin as a ruler, and thirty students discover all at once where their elbows ought to be.\n\nShe goes down the line. “Heel,” she says. “Chin. Who taught you to stand like that? *Good*.” She drinks a cup of tea, standing. She looks at you, near the door, for exactly as long as you’d look at a stove, to see if it was hot. The cake’s in the middle of the table with nobody referring to it. “Item 412,” says Elder Pei.`,
          `Qingxue unfolds the scarf. There’s the blade in two halves, and the tang without its leather. You can hear the plum tree tapping on the shutter. Elder Pei bends down. She reads it from the bottom up. Bao’er. Bao’er again. She gets to the top row, and stays bent.\n\n“One: this is defacement,” she says. “Who is responsible?”\n\n“Eleven persons,” says Qingxue. Her voice is steady, and she’s white to the lips. “I have a list. The first of them was eight years old.”`,
          `Elder Pei straightens. It takes her a while. She has seen the cake now; she’s looking at it the way you’d look at someone who had spoken to you by your milk name in the street. Nobody breathes. There’s a plum about to slide off the top. Then the girl Shu, who has no sense of self-preservation at all, says, “It’s plum, Elder.”\n\n“I can see what it is,” says Elder Pei.\n\nShe picks up her stick. “The sword was issued whole,” she tells Qingxue. “You will return it as it was issued, by the first snow. A *sword*. I do not want to hear about it being anything else.” At the door she stops, with her back to everyone. “It’s too much sugar,” she says. She hasn’t touched it.`,
        ],
        ask: "The door shuts. Thirty students let out their breath. Qingxue hasn’t moved. “There is a cake,” she says, “and nothing to cut it with.”",
        answers: [
          { label: "Put your hand in it", tone: "demon", reply: `There’s a scream of pure happiness from Shu. Then it’s all hands. Deng has forgotten that he’s a very serious boy. In the midst of it stands the Saintess of Azure Peak with her arms at her sides, being jostled, and you take her wrist and push her fingers in as far as the second knuckle.\n\nShe looks at them. She puts one in her mouth. “That is *not* too much sugar,” says Su Qingxue indistinctly, and goes back in with both. She has plum to the elbows. “She knew,” she says to you, across the ruins. “How did she know it, if she had not tried it?”` },
          { label: "“Then it waits. So will we.”", tone: "righteous", reply: `“It waits,” Qingxue repeats. She puts a bowl over it. She has thirty stricken faces to deal with, and she looks along them, one after another. “It will be stale,” she tells them. “We shall make another. We shall make it with Auntie on the table, as she ought to be, and the persons on this list shall have the first of it.”\n\n“But the Elder said a *sword*,” says Deng.\n\n“I heard her.” There’s a tone in it you haven’t met before, light, and rather dangerous. “I am considering my position on that.”` },
          { label: "“Was that her stick? Or was she leaning?”", tone: "neutral", reply: `“She does not use a stick,” says Qingxue. Then she says, “She has never used a stick,” and she’s across the room and has the shutter open. Out on the road there’s a small white figure going very upright down the hill, between the drifts. It stops at the bend. It stays there for longer than anyone would need to look at a view.\n\n“She came forty li for a practice sword,” says Qingxue. “We have nine hundred.” Behind her Shu has got a plum. She doesn’t turn round. “I think that I should like to disobey her,” she says slowly. “I think that somebody ought to.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "First Snow",
      open: {
        pages: [
          `“One: I have replied to Elder Pei.” Qingxue has brought you the copy. It’s the shortest report that she’s ever written. *It is going to be a knife. Su Qingxue.* “I put it in the post, and then I went after the postman. I followed him for two li. I did not stop him. I only wanted to see it go.”\n\nShe sits. She does it without being asked, these days. “Two: they are coming.”`,
          `The others. The letters have been arriving all month. One’s an abbess. One was hanged, in error, and got better. There’s Lin Suyin of the nine dumplings, and Bao’er, who’s a grandmother now, and runs a ferry, and signs herself *Bao’er AGAIN*. The Senior Sister whom somebody hit is coming too. She has heard that it was worth it, and would like a word.\n\n“They have asked if they may see their names,” she says. “I have told them the first snow. There will be a cake. Two people on the list are dead. Their daughters have written.”`,
        ],
        ask: "She squares the letters into a pile, edges true, and doesn’t take her hand off it. “Point three,” says Qingxue. “They will all stand round, and look at me. I had not thought it through.”",
        answers: [
          { label: "“You wanted that. Remember?”", tone: "righteous", reply: `“I wanted it when it was impossible,” she says. “It was very comfortable, then.” But she’s thinking, and presently she picks up your letter opener, and tries it: feet apart, chin down, a slight frown for the size of the portions. “Like this?”\n\nYou say that it looks as if the cake had insulted her family. She adjusts the chin. “Now?” “Now they’ll all want a big piece.” Her ears go pink. She does it once more, when she thinks you’re reading.` },
          { label: "“I’ll be there. So will the elbows.”", tone: "neutral", reply: `“You will stand next to me,” says Qingxue. “Not near the door.” She seems to hear how that sounded, and goes on rather quickly. “It is a matter of sight lines. You are tall, and you can see if anybody at the back has not had any.”\n\nShe gets up. She’s got as far as squaring the pile a second time. “I should also like you to eat yours slowly,” she says. “I have noticed that when it is finished people go home.”` },
          { label: "“Forge it before you lose your nerve.”", tone: "demon", reply: `“I have not got a nerve to lose. I have a cold feeling in the stomach and a schedule.” She’s on her feet, however. “She will come for it. You do understand that? She said the first snow. She has never been late for anything, and she has never once changed her mind.”\n\n“Good,” you say. “Then we’ll need it sharp.” She regards you with some severity. It doesn’t hold. “*You* are a very bad influence,” says Su Qingxue. “I have been meaning to thank you for it. Bring the coal.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ash_obsidian", effort: 2, use: "a hone fit for icing" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "coals that burn without spitting" },
        { kind: "dish", key: "peach_dumplings", qty: 6, use: "for old women who have walked far" },
      ],
      beside: { skill: "mining", minutes: 25 },
      asides: [
        {
          id: "qingxue_u3a",
          line: `Shu has asked me whether Auntie will remember us. I began to say that steel does not remember. Then I thought of that grip. Sixty years, and she had got it all written down. I said, “Better than most.”`,
          replies: [
            { say: "Did that satisfy her?", back: `She asked if she might put something on it. I inquired what. “Shu, 11, broke her, sorry.” *She brings the pick down, and a good clean plate comes away.* I have told her that there is room for it if she leaves out the “sorry”. It is a question of space.` },
            { say: "You’re getting good at that.", back: `At mining? *It takes her a second.* Oh. At that. I say a thing that is not strictly correct, and they go away looking warmer. I had thought it was called lying. Lin Yue tells me that she used to do it, and has had to give it up.` },
          ],
        },
        {
          id: "qingxue_u3b",
          line: `I can see now why Elder Pei was angry about the sash. *She has stopped, with the lamp behind her.* I do not say that it was right. I say only that I should not like to be the person who remembers wanting something, watching a child who still did.`,
          replies: [
            { say: "She could have said so.", back: `In what words? She had only been left “heel” and “chin”. *She wipes her forehead, and leaves a black bar straight across it.* I had not many more myself, when I came here. I have been borrowing yours.` },
            { say: "You needn’t forgive her.", back: `I have not. I looked, and it is still there. It is about the size of a sash. *She fits the obsidian into the sack, with care.* One can bake round it, however. I was surprised at how little room it took up.` },
            { say: "What colour is the knife’s grip?", back: `I had not decided. White, I suppose. It was always white. *A pause.* That is an exceedingly pointed question, {name}. I am going to stand over here and hit something.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Auntie, again",
        start: `Short, broad, and quite straight. The names are to stay as they are. If we lose one letter of Bao’er, I am told that there will be violence.`,
        mid: [`Gently. She is seventy. I mean the steel.`, `I can hear it change. There. Did you? It has stopped saying “elbow”.`, `You strike. I shall hold. I would rather hold.`, `Not the water yet. She was never fond of being hurried.`],
        splendid: `*She turns it over in the light, and over again.* She is lighter. I expected her to look smaller, and she does not. She looks as though somebody had finally asked her to sit down.`,
        fair: `The edge has a very slight wave to it. I ran my thumb along it, and thought of three people whom it resembled. It stays.`,
        poor: `She is somewhat crooked. She has been buried, robbed, and hit by two people arguing. So would you be. She will cut cake, and that is all that anyone is going to ask of her.`,
      },
      close: {
        place: HALL,
        pages: [
          `It snows on the sixth. By noon the hall is full of old women shouting. Lin Suyin is the size of a door. The abbess has won a kiss from the ferrywoman at dice. They pass the knife from hand to hand to find themselves, holding it out at arm’s length, since not one of them can see close to, and every time there’s a shriek. “It was *not* worth it,” says the Senior Sister. “It was,” says Bao’er.\n\nThere’s a round cake on the table, with a top. Then the door opens. Elder Pei’s on the step, with snow on both shoulders. Fifty people find out where their elbows ought to be.`,
          `Qingxue walks the length of the floor, and holds it out to her, handle first. “It is a knife,” she says.\n\n“So I was informed.” Elder Pei turns it over. The grip’s been wrapped in plain white, as it always was. She picks at the end with her nail; and in front of everybody she unwinds it, and drops it on the floor. Under the guard the big crooked letters are as clear as day. She looks at those. “That’s wrong,” says Elder Pei. “It was never white. They changed it to white when I was nine.”\n\nShe has something in her sleeve. It’s red. She winds it on herself, tight and quick, the way you’d plait a child’s hair, and bites off the end, and gives it back. “A corner,” she says to Su Qingxue.\n\n“It is round,” says Qingxue faintly.\n\n“Then you’ll have to use your *judgement*.”`,
          {
            by: "1c",
            say: [
              `They all stand round and look at her. She cuts it. You were asked to eat yours slowly, and you did, but they’ve gone home now, down the white hill with lanterns, singing, and there’s only the two of you left at the long table with the last piece, and Auntie lying between you in her red sash.\n\nQingxue unwinds the last turn of it. There’s Shu, at the bottom, without the “sorry”. And there’s that one straight stroke, waiting. “I have still got your nail,” she says. She’s had it in her sleeve all this time.`,
              `They all stand round and look at her. She cuts it. You were asked to eat yours slowly, and you did, but they’ve gone home now, down the white hill with lanterns, singing, and there’s only the two of you left at the long table with the last piece, and Auntie lying between you in her red sash.\n\nQingxue unwinds the last turn of it. There’s Shu, at the bottom, without the “sorry”, and after her a space as long as a finger. “I have now met all of them,” she says. “They want to know why mine is not there. I was asked it nine times.” She’s got a hairpin in her hand.`,
              `They all stand round and look at her. She cuts it. You were asked to eat yours slowly, and you did, but they’ve gone home now, down the white hill with lanterns, singing, and there’s only the two of you left at the long table with the last piece, and Auntie lying between you in her red sash.\n\nQingxue unwinds the last turn of it. There’s Shu, at the bottom, without the “sorry”, and after her a space as long as a finger. “You asked me what I would put,” she says. “I said that I would let you know.” She’s got a hairpin in her hand.`,
            ],
          },
        ],
        ask: "“First the name, and then what is the matter. That is the form.” She has icing on her cuff. “I should like it to be true. What *is* the matter with me?”",
        answers: [
          { label: "“‘Wants the last piece.’”", tone: "demon", reply: `She looks at the last piece. She has been not looking at it for a quarter of an hour. “That is slander,” she says. “It is also correct.” And she bends down with her hair falling forward into the crumbs, and scratches it in, slowly, with her tongue between her teeth. *Su Qingxue, 22. Wants the last piece.*\n\nThen she takes up the knife, and squares her shoulders, and cuts it exactly down the middle. She turns the plate round to see that it’s fair. She gives you the half with the plum. “I am keeping the sash,” says Qingxue with her mouth full. “One: it is mine. There is no two.”` },
          { label: "“‘Nothing. Thank you for asking.’”", tone: "neutral", reply: `“That is too long,” she says. She measures with her thumb. But she doesn’t suggest anything shorter. She sits with the hairpin in her hand, looking down the wrecked table at the crumbs, the fifty cups, and a wooden spoon somebody’s been teething on.\n\nIn the end she writes it very small, and it goes round the corner. *Su Qingxue, 22. Nothing.* She looks at it from one side, and then from the other. “I keep expecting it to be a mistake,” she says. She leans against you then, all at once, like somebody setting down a pack. Her head is quite heavy. “Point two,” says Qingxue, with her eyes shut. “Is there any more tea?”` },
          { label: "Hold the lamp, and don’t look", tone: "righteous", reply: `You turn your face to the window, and hold the light where she’ll want it. It’s stopped snowing. You hear the scratch of the pin, a pause, and a good deal more scratching than her name would need. She blows the dust away. She winds the red silk back over it to the very end, and tucks it in.\n\n“You are not going to ask me,” says Qingxue. You say that it’s wrapped. She breathes out through her nose, which in her is laughter. “You have two hands,” she says. “It is not a difficult knot, {name}. One: I have told you where it is.” And she pushes the last piece of cake across to you, and goes a slow, clear pink to the ears.` },
        ],
      },
    },
  ],
  thing: {
    name: "Auntie, Retired",
    glyph: "刀",
    look: [
      `A short, broad, very straight cake knife. She lies on a folded cloth at the head of the long table, and nobody can begin until she’s been picked up.`,
      `The grip’s wound in red silk. Under the silk are thirteen names, and what was the matter with each of them.`,
      { by: "3c", say: [`The last one says: “Su Qingxue, 22. Wants the last piece.” She generally gets it.`, `The last one says: “Su Qingxue, 22. Nothing.” It goes round the corner.`, `You haven’t asked about the last one. The knot’s been left rather loose.`] },
    ],
    lifts: ["forging"],
    art: "A short, broad, straight cake knife, forged from an old practice sword, resting on a folded white cloth at the head of a very long wooden table after a party. Its grip is wound in bright red silk, one end coming loose to show faint childish scratches on the bare steel beneath. Beside it a half-eaten round plum cake with a proper iced top, scattered crumbs, dozens of teacups, a paper list, a silver hairpin. Tall windows behind show a snowy yard with a bare plum tree and a line of lanterns going down a hill at dusk. No people. Cool blue snow light outside, warm lamplight within.",
  },
  ends: [
    "In the first snow the Sovereign attended a cake at the Frozen Well Sword Hall. It was cut by Su Qingxue with a sword that had been buried and stolen back. Elder Pei of Azure Peak had two pieces.",
    "In the first snow the Sovereign attended a cake at the Frozen Well Sword Hall. It was cut by Su Qingxue, who, being asked what was the matter with her, could find nothing. Elder Pei of Azure Peak had two pieces.",
    "In the first snow the Sovereign attended a cake at the Frozen Well Sword Hall. What Su Qingxue scratched upon the knife afterwards isn’t known to this record. Elder Pei of Azure Peak had two pieces.",
  ],
  later: [
    {
      who: "qingxue",
      talk: {
        id: "qingxue_ul_knife",
        line: `Elder Pei has written. It is a full page, on the discipline of my students. On the back there is a drawing of the Abbess as a heron. It is not signed. The neck is extremely good.`,
        replies: [
          { say: "What did you reply?", back: `One: that the discipline of my students is my concern. Two: that the legs were too short. *She takes a folded paper from her sleeve.* This came by return. The legs have been corrected. I believe that we are corresponding.` },
          { say: "Will she come again?", back: `She has inquired, in general terms, how frequently my students have birthdays. There are thirty of them. *A very small smile gets as far as one corner.* I sent her the list. She has ordered boots.` },
        ],
      },
    },
    {
      who: "qingxue",
      talk: {
        id: "qingxue_ul_portions",
        line: `I have now cut eleven cakes. I have a system of angles. Yesterday Deng asked for “a big one”, and I simply gave him a big one, with no system at all. I have been wondering since who that was.`,
        replies: [
          { say: "I like her.", back: `Do you? *She aligns the spoon with the saucer, and then, after thought, puts it out of line again.* She is not very orderly. She had icing on her sleeve all through the evening forms. I am told that I hummed.` },
          { say: "Was everyone else’s smaller?", back: `By four degrees. I had to take it out of mine. *She considers her hands.* I found that I did not mind. That is what I have been wondering at, chiefly. I like the plums.` },
        ],
      },
    },
    {
      who: "ruoxi",
      talk: {
        id: "ruoxi_ul_knife",
        line: `Qingxue cut me a piece of cake. Stood there and watched me eat it. Hands behind her back. Like a general with a new catapult. I said it was good. She said, “Elaborate.”`,
        replies: [
          { say: "And did you?", back: `Said it was very good. *A scowl.* Wasn’t enough. Had to have another piece to be sure. Then a third. She took notes. I’ve had shorter sieges.` },
          { say: "She’s proud of that knife.", back: `Should be. Tried the balance when she wasn’t looking. Could win a war with that. *She scratches her neck.* She saw. She said, “It has been in one. It prefers this.” Hah.` },
        ],
      },
    },
  ],
};
