import type { WorkWords } from "./types";

// Qing Mo at work beside you: she is only here to observe, and has got it all over her cuffs.
export const WORK_TALK_QINGMO: WorkWords = {
  id: "qingmo",
  threads: [
    {
      id: "qingmo_battle",
      title: "The Battle of Goose Field",
      parts: [
        {
          line: `I have two villages at law over a battle, Sect Master. Upper Sedge says that it was fought on their side of the brook. Nether Sedge says that it was on theirs. It was a hundred and sixty years ago, and there’s a stone wanted, and possibly a fair. Each has sent me a relic.`,
          replies: [
            { say: "What’s Upper Sedge’s relic?", back: `A helmet. It’s a perfectly good helmet. It has never been worn. There’s a hen’s nest in it, and strictly speaking the nest is older. I’ve written to ask them about the hen.` },
            { say: "What’s Nether Sedge’s?", back: `Nine playing cards, in a tin. “Found on the field.” It’s the top half of a pack, sewn through with a bit of green thread. *She taps a tooth with her thumbnail.* It’s an odd thing to carry into a charge.` },
            { say: "How many fell?", back: `Now that’s curious. Neither can tell me. It was “a great slaughter”, and “a black day”, and they’ve sent no names at all. A village will forget its own well first. I’ve been six hundred years in this trade, and I don’t like that.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I’ve been to Upper Sedge about the helmet. There’s an old man there who keeps the other one. He has the top shelf cleared for it. I asked him where the dents were, and he said, “What dents?” and then he thought, and said, “Oh. We polished them out.” All of them. Out of a helmet.`,
              `I have been to Nether Sedge about the cards. I asked where the rest of the pack was, and the entire inn looked into its beer. And a small boy piped up, “Upper Sedge have got it,” and was taken outside.`,
              `I have been through both churchyards on my knees. Nobody was buried in either of them that autumn. There was one, in the spring, aged ninety. It’s the healthiest year that they ever had. I’ve never before seen a great slaughter improve the figures.`,
            ],
          },
          replies: [
            { say: "There was no battle.", back: `There were two armies. I’ve the pay lists. Four hundred men went out at dawn, and four hundred came home at dusk, hoarse, and covered with mud. *She’s smiling, in spite of herself.* Something was done there all day. I mean to know what.` },
            { say: "They’re ashamed of something.", back: `Yes, and all of them together, for a hundred and sixty years, and on both sides of a brook. That takes organisation. One almost never finds that degree of cooperation in a peace.` },
          ],
        },
        {
          line: `The blacksmith’s mother has told me. I’d mended her spectacles. Both armies got there early, and it was raining. There was only the one barn. They all went in. Somebody had a pack of cards. And at sundown they rolled about in the field for a bit, so as to look right, and swore an oath, and went home.`,
          replies: [
            { say: "That’s the best battle I’ve heard of.", back: `It’s the only one I should have cared to attend. *She has quite forgotten what she’s holding.* They’d cut the pack in two, so that neither side could ever tell. They have been keeping it ever since. I’ve covered forty wars, and nobody in them showed half the discipline.` },
            { say: "Will you publish it?", back: `*A long silence.* I gave my word to an old lady that I would not. There’ll be a stone set up by two villages to a thing that never took place, and I’m to write what goes on it. I’ve had easier commissions from tyrants.` },
            { say: "Who won?", back: `At cards? That’s what the lawsuit is about. *She has to put the back of her hand to her mouth.* It has been about that the whole time. The barn was exactly on the boundary.` },
          ],
        },
        {
          line: `The stone’s up. It’s in the brook, so that it’s on both sides. I had to do four drafts. It says, “Here, in the autumn of that year, four hundred men went out to die, and all came home.” Every word of it is true, and they stood round it with their hats off, and none of them could look at the others.`,
          replies: [
            { say: "It’s perfect.", back: `Somebody at the back got out half a pack of cards, and somebody across the water said, “Well, I’ve got the time.” When I left there were sixty of them in that barn. *She inspects her sleeve.* I owe a wheelwright eleven coppers. I’ve entered it under research.` },
            { say: "Did you tell the truth, then?", back: `I told all of it that I had been given leave to. *She thinks about it as she works.* I used to suppose that there was nothing to my profession but finding out. It’s the first time that a whole village ever asked me to stay for supper after.` },
          ],
        },
      ],
    },
    {
      id: "qingmo_overdue",
      title: "The overdue book",
      parts: [
        {
          line: `There’s a gap in the library, on the fourth shelf. It has annoyed me for years. I’ve looked it up. It’s “Upon the Management of Geese”, lent to a farmer called Bo, for one fortnight. That was two hundred and twelve years ago. I propose to go and get it.`,
          replies: [
            { say: "Think of the fine.", back: `I have. It comes to slightly more than the Jade Metropolis. *She considers it with a certain relish.* I should be prepared to take a goose.` },
            { say: "Let it go, Qing Mo.", back: `I have let go of two dynasties, a grudge, and star-dust. I believe I’m entitled to keep one thing. *She hits it rather hard.* It’s a gap, Sect Master. It’s the shape of a book. One can see right through to the wall.` },
            { say: "Write to his family.", back: `I shall. A light letter. “It has come to our notice.” *She frowns.* Is that light? I’ve had it said of my light letters that people have left the country.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `The Bos have replied about the fine. They’re very sorry. They can manage two eggs a week. They’ve worked it out, and it will take eleven thousand years, and could they start after the harvest? I haven’t been so completely disarmed since I took office.`,
              `I went. I didn’t let it go. It’s a farm at the top of a lane, with a great many geese, all of them in excellent order. They walked by in pairs. The Bos knew at once why I’d come. The old grandmother took off her apron, and said, “We always said that somebody would.”`,
              `They have answered my light letter. All nineteen of them have signed it. “We have got the book, and we have always meant to bring it back, and please don’t send the soldiers.” I don’t know what it is that I do. I’d put a flower in it.`,
            ],
          },
          replies: [
            { say: "And have they got it?", back: `In a manner of speaking. *She’s choosing her words.* They have the covers. They keep them in a clean cloth on the top shelf. I opened them. There’s nothing in there. It was read until it came to pieces, and then the pieces were read.` },
            { say: "You frightened them.", back: `Yes. I sat down in the kitchen, so as to be shorter. Somebody gave me a gosling to hold. *A pause.* I don’t think that it was meant as a diplomatic measure, but I’d recommend it.` },
          ],
        },
        {
          line: `They know it by heart. All nineteen. It’s been read aloud there every winter for two hundred years, and when the pages went they carried on without them. The grandmother has offered to say it to me, and I’m to write it down. We’ve begun. By page six the geese had names.`,
          replies: [
            { say: "Did they have names before?", back: `I’ve seen the catalogue entry. It was a dry little treatise upon foot rot. There’s now a gander called General Bao, and he has been wronged. *She’s working faster.* I’m not at liberty to tell you by whom. We’ve got to chapter nine.` },
            { say: "It’s not the same book, then.", back: `No. *She says it slowly.* I sat there with my brush, and thought, I ought to correct this. And the smallest one was mouthing all the words along with her. So I asked how General was spelt.` },
          ],
        },
        {
          line: `It’s finished, and bound, and it’s on the fourth shelf. It has grown. I’ve had to move the shelf up. It’s “Upon the Management of Geese, by A. Farmer, and Nineteen Others, and Their Dead.” I’ve stamped it. It went out again the same afternoon, before the paste had dried.`,
          replies: [
            { say: "To whom?", back: `To Yan Ming. For one fortnight. She read it in a night, and she’s been banging about ever since. She wants to know if General Bao gets his pond. *Very composed.* I told her that she would have to wait her turn for volume two.` },
            { say: "And the fine?", back: `Waived. They send the eggs anyway. *She takes one from her pocket, wrapped in a handkerchief, and seems to be surprised that it’s there.* The grandmother writes the day on each of them. In two hundred years nobody had ever told them they were scholars.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Hold it as though it might leave. The brush, I mean. It’s the only grip that I was ever taught.`,
    `You’ve left a blot. Don’t scrape it. In four centuries that’ll be the only part anyone believes.`,
    `It’s only lampblack. It does no more than say so. I find that I press harder.`,
    `I used to be able to do nine hours of this without looking up. I’ve looked up eleven times. I put it down to the light.`,
    `That’s a handsome line. I shan’t say so again, since you’ll begin to try.`,
    `The Critic has been at this page. He started with the adjectives. I’m sorry to say that it reads better.`,
  ],
  crafts: {
    mining: `Every historian ought to be made to do this. One hits it for an hour, and it tells one nothing, and one is still very fond of it.`,
    logging: `A hundred and four rings. That narrow one is the year of the great drought. I wrote nine pages about it. The tree’s account is better.`,
    fishing: `I’m told there’s an art to it. So far as I can determine from the literature, it consists in not telling the truth afterwards.`,
    forging: `Yan Ming maintains that I hold a hammer like a pen. I maintain that she holds a pen like a hammer. We are both correct, and there are witnesses.`,
    alchemy: `The text says “until done”. I have traced that instruction back through eleven editions. Nobody has ever known what it meant.`,
    cooking: `I’ve edited three cookery books. It turns out that this is of no assistance whatever. Is that meant to be blue?`,
    farming: `Beans. They’ve been up for a week, and nobody has disputed it. I come out here for the peace.`,
    foraging: `This was last recorded here in the reign of Jing. I shall write, “Still present, and rather smug.”`,
    hunting: `I’ve annotated so many hunts. In none of them did it say that one has to lie down in it.`,
  },
  find: [
    `Don’t touch it yet. I want to see what it was lying next to. ...Very well. Now you may shout.`,
    `That’s in no catalogue. I know, because I wrote the catalogue. How perfectly delightful, I shall have to unbind it.`,
  ],
  level: [
    `You are better than you were on Tuesday. I’ve got Tuesday here, if you would like to compare.`,
    `The record will show an improvement. I shall add “marked”. I had been saving “marked”.`,
  ],
  late: [
    `It’s past two. I only know because the lamp has begun to editorialise. We might go home, strictly speaking.`,
    `I’ve written my best things at this hour, and my worst. One finds out which at breakfast.`,
  ],
  early: [
    `Good morning. I’m not awake. This is a reliable copy.`,
    `So this is dawn. I’ve described it a number of times. I see that I had it coming from the wrong side.`,
  ],
};
