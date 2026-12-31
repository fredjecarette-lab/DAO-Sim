import type { WorkWords } from "./types";

// Shu Yao at work beside you: she apologises to the tools, and is slowly finding out what she is like.
export const WORK_TALK_SHUYAO: WorkWords = {
  id: "shuyao",
  threads: [
    {
      id: "shuyao_knocking",
      title: "The knocking",
      parts: [
        {
          line: `Something is knocking on this one’s wall at night, Sovereign. Three knocks, and then nothing. She is dead, she lives among six hundred dead people, and she pulled the blanket over her head. She thought that you ought to know what sort of ghost you have.`,
          replies: [
            { say: "What did the lanterns do?", back: `They all looked at her. Forty generals’ worth of courage in that hall, and it was understood that this one would go and see. She didn’t. She sang a little, to show that somebody was in.` },
            { say: "Knock back.", back: `Knock... back? *She has stopped work.* One can do that? In all this time it has never occurred to her that a haunting might be half of a conversation.` },
            { say: "It’s the pipes.", back: `This one hoped so too. But it’s very well-mannered for a pipe. It waits until she has finished her row of stitches, and then it knocks.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `This one sang again last night, for courage, and it knocked in time. In TIME, Sovereign. It came in on the chorus. She put her ear to the wall, and her head went through, so she took it out again quickly and begged its pardon.`,
              `This one knocked back. Three. There was a dreadful silence, and then a crash, as of a person falling off something, and then, very small, three more. She thinks that she has frightened it. She has felt sick about it all day.`,
              `It isn’t the pipes. This one asked the pipes’ man. He says there’s only a storeroom behind there, and that it’s let. To whom? He couldn’t say. He said, “Some poor soul.” She asked him how poor, and whether it was a soul in the strict sense.`,
            ],
          },
          replies: [
            { say: "You could look through the wall.", back: `One doesn’t LOOK, Sovereign. It might be in its nightshirt. *A silence, with some digging in it.* She will knock at the door of the storeroom, in daylight, and be a caller. There’ll have to be a cake.` },
            { say: "So it’s alive.", back: `That’s what this one is afraid of. She knows just what to say to the dead. With the living she gets as far as the weather, and then she compliments their teeth.` },
            { say: "Is it lonely?", back: `*She considers it gravely.* It never knocks before the second bell. That’s when a person stops pretending that he’ll drop off. This one knows that hour rather well. She has been leaving the lamp up.` },
          ],
        },
        {
          line: `It’s a bricklayer. His name is Dou, and he has a broken leg, and he’s been on his back in that storeroom for five weeks. He heard somebody singing through the wall each night about a boatman, and nobody would tell him who. He broke the leg falling off a ladder, Sovereign. He says that something startled him.`,
          replies: [
            { say: "Oh, Shu Yao. Was it you?", back: `She was only wishing him good morning. *Her edges have gone.* He said, “Something white came out of the wall, miss.” And this one sat there, in white, holding a cake, and said, “How very alarming for you.”` },
            { say: "Did you tell him?", back: `She meant to. But he said that the singing was the only good thing to have come of it. And then he asked for another slice. She is a coward, and he’s having seed cake on Thursday as well.` },
            { say: "He’ll laugh about it.", back: `People do. This one had four hundred years of being laughed at kindly. She would like, just once, to be shouted at by a bricklayer, and to have it done with.` },
          ],
        },
        {
          line: `She told him. She stood well out in the middle of the floor where he could see through her, and said it all in one breath. And Dou looked at her, and said, “I know, miss. I knew the first night. You left your sleeve in the wall.” He has known for three cakes!`,
          replies: [
            { say: "Why didn’t he say so?", back: `He thought that she’d stop coming. *She is working rather fast.* So we had each been sitting there, being tactful at the other, over the crumbs. He’s teaching this one the second verse. It’s a very low verse.` },
            { say: "Is he up on his feet?", back: `On a crutch. He goes home on the ninth. He has offered to brick up this one’s wall, so that it’s warmer. She said thank you, yes. And could he leave out one brick, about the height of a person lying down?` },
          ],
        },
      ],
    },
    {
      id: "shuyao_fault",
      title: "A fault of her own",
      parts: [
        {
          line: `This one has decided to have a fault. Everybody whom she admires has one, and they’re so much easier to sit with. She has been told that she’s no trouble at all. It was said as a kindness. She thought about it the whole night. Which would you recommend?`,
          replies: [
            { say: "Gossip. It’s sociable.", back: `Gossip! *She looks over her shoulder at once.* This one hears everything. People will talk in front of a lantern. She’ll begin with something small, about someone who can bear it.` },
            { say: "Be late for things.", back: `Late. But then someone will be waiting. *She considers how that is for the someone. She’s well placed to.* A quarter of an hour, then. She could not in conscience do more.` },
            { say: "Greed. Take the last one.", back: `The last dumpling? With people looking on? *She has turned faintly pink all the way through.* She’ll practise with radishes. Nobody minds about the last radish.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `She has gossiped. She told Widow Ma in the kitchen that the Treasurer dyes his moustache. And Widow Ma said, “Bless you, miss, I MIX it for him.” So this one has learned a second secret, and must keep that. It’s like lending at interest.`,
              `She was late. She stood behind the door for a quarter of an hour, with her bell in her hand, listening to them say that it wasn’t like her. Someone was putting his coat on to go and look. She couldn’t bear it. She came in early and apologised.`,
              `She took the last dumpling. She put out her hand and took it, in front of nine people. And everyone was so pleased! They cheered. Someone went to the kitchen to ask for more. It’s very hard to be greedy if they’re going to be like that about it.`,
            ],
          },
          replies: [
            { say: "You’re hopeless at vice.", back: `This one thinks that she started too late. One ought to have a grounding in it. *She hits something, not hard.* Ye Mo offered to give her lessons. She asked how soon this one could be free, and for how many years.` },
            { say: "Try a bad temper.", back: `She glared at a goose. It’s a beginning. *She shows you the glare. It is mostly eyelashes.* It lay down, Sovereign. She’s been taking it bread.` },
          ],
        },
        {
          line: `She has told a lie! It came quite naturally. Lu Chen asked if the soup was good, and this one said yes. It was AWFUL. She could taste it. She was halfway down the gallery before she understood what she had just said to herself.`,
          replies: [
            { say: "You tasted it?", back: `Burnt. Burnt, with fish in it. *She stands there with the tool hanging from her hand.* It was the first thing that has got all the way through to her in a month. She went back, and had another bowl, so as to be horrified again.` },
            { say: "That’s manners, not lying.", back: `Oh. *Crestfallen.* Then she’s been doing it all along. This one has told a hundred thousand people that it’s no trouble. It was a great deal of trouble. There was one with a harp.` },
          ],
        },
        {
          line: `It’s no use looking any further. She turned out the chest beneath her bed this morning, for moths. There were in it two of your gloves, not a pair. A pen. The ribbon off some petition, a cup, your grey scarf, and one button. This one is a thief, Sovereign. It appears that she has been one for years.`,
          replies: [
            { say: "I’ve been looking for that scarf.", back: `She knows. She helped you to look. *It’s quite impossible to say if she is ashamed or delighted.* She held the lamp for you, and she said, “How vexing.” She must have been splendid.` },
            { say: "Do I get them back?", back: `This one had them all laid out on a tray to return. Then she thought of what you had said, about faults. *She goes on working, with her chin up.* You may have the odd glove.` },
            { say: "Why a button?", back: `It came off in this one’s hand, when you were called away to that dreadful week in the north. She has never been any good at holding on to things. So she thought that she’d practise on something small.` },
          ],
        },
      ],
    },
  ],
  own: [
    `The dead make excellent anglers. One sits very still by dark water and expects nothing. It’s only the fish that alters the position.`,
    `He has gone round this one’s hook three times. She doesn’t press him. She knows what it is to be hurried toward something shiny.`,
    `If it please you, hold the rod a little lower. They can see your sleeve. They cannot see mine, but then few people can.`,
    `She used to make lanterns to float down a river like this, and never thought to look at what swam under them, lit up from above.`,
    `A bite! Oh, take it, take it, she forgot to be solid. No. She has him. Good evening, sir.`,
    `This one threw a very small one back just now, and told him to go home. He went the other way. They do.`,
  ],
  crafts: {
    mining: `She put her head through the wall to look. There’s good ore a yard in, and a very surprised newt.`,
    logging: `This one always asks a tree if anybody is buried under it. This one says only a dog, and that was a long time ago.`,
    forging: `One spark went straight through this one’s sleeve, and the hand, and the floor. Do be careful, Sovereign. You would notice it.`,
    alchemy: `She stirs with the left. Leftward is unlucky for pills, she’s told. So far they’ve only come out a little shy.`,
    cooking: `Tell this one when to stop with the salt. Yesterday she put in as much as she could taste, and Lu Chen had to be given milk.`,
    farming: `Something is coming up here. She held her hand above it to keep the frost off, and then remembered what her hand is like.`,
    hunting: `Nothing hears this one coming. It seems hardly fair. She has been humming, so as to give them a chance.`,
    foraging: `The best mushrooms grow where nobody goes. This one is often there. Nobody has ever thought to ask her about mushrooms.`,
    scribing: `She makes her strokes with the left hand, so they lean. The spirits say that they feel leaned toward.`,
  },
  find: [
    `Oh! Look what was lying there. Hold it, Sovereign, quickly, before this one is too pleased and drops it through herself.`,
    `She has found something. She said nothing for a moment, so as to have it all to herself. That was the fault. It was lovely.`,
  ],
  level: [
    `You did that better than you did it yesterday. This one’s lamp went up by itself. She did not touch the wick.`,
    `My father would have given you the good knife after that. He gave it to nobody. He used to hide it from himself.`,
  ],
  late: [
    `It’s past the second bell. The living ought to sleep. This one will sit up and do it for both of us, if you’ll go.`,
    `Everyone’s in bed. One can hear the whole mountain breathe out. She’s always liked this shift.`,
  ],
  early: [
    `You’re up before the geese, Sovereign. She has brought tea. It was hot when she set out. She stopped to look at the sun.`,
    `Good morning. This one watched it get light the whole way across the valley. She means to do it every day until it’s boring.`,
  ],
};
