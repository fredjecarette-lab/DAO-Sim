// Between them, part A: a bell nobody comes to, a library book with two readers in its margins, a coat off a peg, three
// people keeping each other awake, a boy who won't leave a queue, sugar animals with the right number of legs, and a
// kettle whose second note somebody else knew.
import type { Tie } from "./types";

const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The kitchen, the long table" };
const CLINIC = { art: "halls/alchemy_hall_3", name: "The six-cot clinic" };
const GATEHOUSE = { art: "halls/grand_gate_3", name: "The gatehouse" };
const HER_ROOF = { art: "halls/jade_pavilion_3", name: "The Inner Pavilion, her roof" };
const PAPER_ROOM = { art: "halls/shadow_hall_3", name: "The paper room, Shadow Hall" };

export const TIES_A: Tie[] = [
  /* ------------------------------------------------------------------------------------------------ the supper tin */
  {
    id: "tie_supper_bell",
    title: "Nobody Comes",
    hook: "Su Tang has bought a bell, and nobody comes to it",
    cast: ["sutang", "mingyue", "hanfeng"],
    steps: [
      {
        who: "sutang",
        place: KITCHEN,
        wait: "Nobody comes when she rings",
        pages: [
          `Su Tang has bought a bell. It’s bronze, there are dragons on it, and it took four men and a mule to get it up the hill. She’s paid for it out of two years of New Year money. “Watch,” she says. She spits on her hands and swings on the rope with both feet off the ground.\n\nIt says BONG. A row of ladles falls down. Up on the terraces somebody lifts his head, and goes on hoeing. “That’s for supper!” she bawls across the yard. “It’s on the TABLE!” The hoe goes up, and comes down.`,
          `There’s fish for sixty on the long table, getting a skin on it. “They come when they come,” says Su Tang. “In ones and twos, till all hours. They eat it cold, standing up, and they say it’s lovely.” She’s still hanging on the rope, turning round slowly. “I don’t want them to say it’s lovely! I want them to sit DOWN. All at once, with the noise, and somebody’s elbow in the gravy.” Her boots touch the floor. She flicks a dragon on the nose. “It’s a good bell,” she says. “They just don’t believe it.”`,
        ],
        ask: "“What does a person come to,” says Su Tang, “if they won’t come to THAT?”",
        answers: [
          {
            label: "“Ask somebody with better ears.”",
            tone: "neutral",
            reply: `“Ming Yue!” says Su Tang. “She told me what I’d had for lunch once, from how I went up the stairs!” Then she remembers something, and goes a bit red. “Only she’s not speaking to me. She was asleep under that window when I tried it out. She went straight up in the air, Sect Master. Cushion and all.” She’s wrapping a hot bun in a cloth, and then another. “You go and see Ming Yue. Say I’m sorry. Say it’s pork.”`,
          },
          {
            label: "Fill your lungs. “SUPPER.”",
            tone: "demon",
            reply: `It’s very effective. Forty people come at a run, white as milk, with their swords drawn, and fall in. Nobody will sit. They eat with their eyes to the front, thank you at the tops of their voices, and are gone before the pickles. “That’s how you get people to a FIRE,” says Su Tang, looking down the empty benches. She hands you a bun in a cloth. “Go up and see Ming Yue, would you? She can hear what’s wrong with anything. And give her that. She hates my bell.”`,
          },
          {
            label: "Sit down. “Pass the salt.”",
            tone: "righteous",
            reply: `She passes it. She sits down across from you, too, a thing you’ve hardly ever seen her do, and the pair of you have supper at a table laid for sixty. The fish is very good. Your spoons echo. “See, that’s nice,” says Su Tang with her mouth full. “That’s just what I mean. Only more.” By the second helping she has thought of somebody. “Ming Yue’s got ears like a bat! Go up and ask Ming Yue. You’d better take her a bun, though. She hates my bell.”`,
          },
        ],
      },
      {
        who: "mingyue",
        place: HER_ROOF,
        wait: "She can hear what’s wrong with it",
        pages: [
          `Ming Yue’s lying on the tiles with a cushion tied over each ear. She undoes one of them. “It’s got a wolf in it, darling,” she says. “Nobody’s told the poor child. It goes *bong*, and right behind that there’s a sour little person saying, *no, don’t*. No wonder they all stay where they are.” She catches sight of the bun, and undoes the other. “I’ve been up here for three days thinking how to kill it kindly. I’d got as far as moss.”`,
          `She eats, and you put Su Tang’s question to her. “Oh, but there *is* one,” says Ming Yue, licking her thumb. “They’ve all got it by heart, and they don’t know. Past midnight, behind the barracks. Somebody hits a bit of old tin with a spoon. *Tunk, tunk.* It’s a horrible noise.” She has lowered her voice. “And the whole mountain turns over in bed. Every man who’s ever been a soldier puts one foot on the floor. The dogs sit up. *I* sit up, darling, and I’ve had my supper.”`,
        ],
        ask: "She frowns at what’s left of the bun. “There’s only one thing the matter with it,” says Ming Yue. “It’s the most ashamed bit of tin that I ever heard.”",
        answers: [
          {
            label: "“Ashamed of what?”",
            tone: "righteous",
            reply: `“I only do the tune,” she says. “He hits it as you’d knock at a house where you owed money.” She pulls at her lip. “It’s a big man. He’s got a bad knee, it clicks when he bends down to the pot.” You both know that knee. “I’ve never said anything to him. One doesn’t, does one? But if she wants something that people come to, darling, it’s that. You’ll have to go and ask Han Feng.”`,
          },
          {
            label: "“I’ll go and confiscate it.”",
            tone: "demon",
            reply: `“You’d do it beautifully,” says Ming Yue. She puts both of her feet in your lap, to keep you there. “And he’d say, ‘Right you are,’ and hand it over, and he’d never hit it again. And we’d all sleep dreadfully and none of us would know why.” She wriggles her toes. “It’s Han Feng’s. I know him by the knee, it clicks. Go and see him. Only be a bit stupid about it, darling. He tells things to people who are being a bit stupid.”`,
          },
          {
            label: "“Do I get out of bed for it?”",
            tone: "neutral",
            reply: `“Every night. You go as far as the window, and stand there, and you’ve no idea what for.” You’d put that down to affairs of state. “I’ve grown quite fond of it,” says Ming Yue. “*Tunk, tunk*, and then your feet.” She yawns, and lies down again on the warm side of the tiles. “It’s Han Feng. I can hear his knee. You go and ask him for it, darling. If I went I’d only tell him he was in the wrong key, and he’d stop.”`,
          },
        ],
      },
      {
        who: "hanfeng",
        place: { art: "halls/martial_arena_3", name: "Behind the barracks, past midnight" },
        wait: "It’s his, and he isn’t proud of it",
        pages: [
          {
            by: 1,
            say: [
              `There’s a brazier behind the barracks with a pot on it. Six recruits in their nightshirts are going off into the dark with full bowls. By the time you’ve come round the corner there’s nothing to be seen but Han Feng. “Rats,” he says. He’s sitting on something. It’s round, and it’s got a rim. It’s the lid of an army mess tin, big enough to feed a platoon.\n\nYou say that you’d heard someone knocking. “Had you,” says Han Feng. He’s a bad colour, even by the coals. “Late watch misses supper, that’s all. So I do ’em a pot. Don’t tell Tang, she’d only fret.”`,
              `There’s a brazier behind the barracks with a pot on it. Six recruits in their nightshirts are going off into the dark with full bowls. By the time you’ve come round the corner there’s nothing to be seen but Han Feng. “Rats,” he says. He’s sitting on something. It’s round, and it’s got a rim. It’s the lid of an army mess tin, big enough to feed a platoon.\n\nYou ask him if they’re large rats. You ask what they like in their soup. He gives you a long look, and you go on being stupid at him, as well as you can. “Late watch misses supper,” he says in the end. “So I do ’em a pot. Don’t tell Tang, she’d only fret.”`,
              `There’s a brazier behind the barracks with a pot on it. Six recruits in their nightshirts are going off into the dark with full bowls. By the time you’ve come round the corner there’s nothing to be seen but Han Feng. “Rats,” he says. He’s sitting on something. It’s round, and it’s got a rim. It’s the lid of an army mess tin, big enough to feed a platoon.\n\n“I got out of bed for it,” you tell him. “I do every night, it seems.” That shakes him. “What, *you*?” says Han Feng. “It’s only for the late watch. They miss supper, so I do ’em a pot. Don’t tell Tang, she’d only fret.”`,
            ],
          },
          `You tell him what the lid does to people. “Nah,” says Han Feng. “She can’t have this one.” He gets it out from under him. “We’d a retreat, once. Nine nights, no rations. Lads kept sitting down in the snow, and you can’t have that, kid, they don’t get up. So I’d go on ahead, half a li. And I’d hit this.” He does it with a knuckle. *Tunk, tunk.* “And up they’d get. They’d come running. Every time.” He lays his hand flat on the tin, to stop it. “There wasn’t any supper. Nine nights. There was only me there, with a lid.”`,
        ],
        ask: "“They knew by the third night,” says Han Feng. “They still came. I’ve never known what to make of that. What d’you make of it?”",
        answers: [
          {
            label: "“They wanted to see who’d hit it.”",
            tone: "righteous",
            reply: `“Shut up,” says Han Feng. He gets to his feet and gives the pot a stir that it doesn’t need. “Eleven of ’em I got home,” he tells it. “Ate like horses.” Then the lid comes out behind him, at arm’s length. He hasn’t turned round. “One rule. It doesn’t get hit unless it’s on the table. Hot. Not *nearly*. You tell Tang that, and you make her say it back.” You’ve got hold of the rim. He’s a while letting go of his side.`,
          },
          {
            label: "“It owes nine suppers.”",
            tone: "neutral",
            reply: `He looks at the lid. He begins to count on his fingers. “Fourteen men,” says Han Feng. “Nine nights. That’s...” It’s a hundred and twenty-six. “I’ve been doing six a night since the spring!” he says. “I’ll have paid that off by the harvest. I never *noticed*.” Then he wipes the rim with his cuff, all the way round. “Go on. Take it to Tang. But it’s never to be hit if there’s nothing on the table. Make her swear on something. Swear her on a ham.”`,
          },
          {
            label: "Pick up the lid and walk off",
            tone: "demon",
            reply: `You’ve got as far as the water butt. “Oi,” says Han Feng. You keep going. You hear the bench creak, and then the knee, and wait for a hand on your collar, and it doesn’t come. “It’s not to be hit for nothing!” he shouts after you. “You hear me? If there’s no supper, it stops on the nail!” You’re nearly at the corner when he adds something, in his ordinary voice. “Tell Tang that she wants to hit it on the dent.”`,
          },
        ],
      },
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_3", name: "The kitchen, sundown" },
        wait: "There’s supper on the table",
        pages: [
          {
            by: 2,
            say: [
              `“On the table, and hot, and not nearly,” says Su Tang. She’s said it back to you four times now, the last with her hand on the salt. The great bronze bell is out in the yard, upside down, with cabbages in it; it turns out to be exactly right for pickles. Where it hung there’s a round of dented tin on a loop of string. She has been walking about in front of it since noon. “It’s ever so ugly,” she says with respect.`,
              `She’s sworn. She did it properly, with one hand on the ham, and the ham’s been hung up over the door as a witness. The great bronze bell is out in the yard, upside down, with cabbages in it; it turns out to be exactly right for pickles. Where it hung there’s a round of dented tin on a loop of string. “Never for nothing,” says Su Tang to it, under her breath. “It’s ever so ugly, isn’t it? I like it.”`,
              `“You NICKED it?” says Su Tang. She’s delighted, and then she isn’t. She has found the dent, and put her thumb in it, and the thumb fits. The great bronze bell is out in the yard, upside down, with cabbages in it; it turns out to be exactly right for pickles. Where it hung there’s a round of old tin on a loop of string. “Never for nothing,” she says. “All right. I can do that.”`,
            ],
          },
          `She’s cooked since dawn. There are sixty bowls down the long table, all steaming, and nobody at it. There’s also a shadow on the back step. It has its hat in its hands. “Don’t look round,” whispers Su Tang. “He’s been there since I put the rice on. He thinks I can’t see him.” She twists the spoon about. “What did he ring it for, Sect Master? Before?” You open your mouth. “No,” she says. “Don’t. I’d only be nice to him.” You can see what that’s cost her. She squares up to the lid, lifts the spoon, and stops.`,
        ],
        ask: "“What if I hit it,” says Su Tang, very small, “and they don’t come?” On the back step a knee clicks.",
        answers: [
          {
            label: "“There’s sixty, hot. Hit it.”",
            tone: "righteous",
            reply: `*Tunk, tunk.* It really is a horrible noise. Then a door goes, up by the forge. Then two more. Nobody runs. They come out from everywhere, wiping their hands and looking faintly surprised, and they sit; and there are the benches scraping, and thirty people all talking, and an elbow goes in the gravy. Su Tang’s got her apron over her face. When she takes it down there’s a large man at the end of the bench, sitting on his hat. “S’hot,” says Han Feng, to nobody, with his mouth full.`,
          },
          {
            label: "“Captain. You’re wanted.”",
            tone: "demon",
            reply: `He could have run for it. But Su Tang has put the spoon in his hand, and shut his fingers on it. He looks down the table. “That’s all of it?” says Han Feng. “It’s all there?” “COUNT it,” says Su Tang. He does. He goes the whole way along with his lips moving, sixty bowls, and he puts a finger in the last one to see. Then he goes back and hits that lid so hard that they hear it at Willow Ferry. “SUPPER!” he roars. It cracks in the middle, like a boy’s voice. And they come.`,
          },
          {
            label: "“Then it’s twenty bowls each.”",
            tone: "neutral",
            reply: `“Each?” says the step, before it can stop itself. Su Tang gives a great snort, and hits the lid while she’s still laughing, *tunk, tunk*, as you’d bang on a friend’s door. They come. They come till there are sixty-four of them, and Han Feng’s eating his out of the ladle, standing up, and she won’t have it. She shoves everyone along. “Sit DOWN,” says Su Tang. He sits. The far end of the bench goes up in the air with a gate guard on it, soup and all, and the whole room roars.`,
          },
        ],
      },
    ],
    mark: {
      at: "spirit_kitchen",
      name: "The Supper Tin",
      glyph: "飯",
      look: [
        `The lid of an army mess tin, on a loop of string by the kitchen door, with a wooden spoon on a nail next to it. There’s a dent where you hit it. It makes a horrible noise, and people come.`,
        {
          by: 2,
          say: [
            `Somebody has chalked the rule on the wall: *On the table. Hot. Not nearly.*`,
            `The ham she swore on hangs above it. Nobody’s allowed to eat that ham. It’s a witness.`,
            `The string has been changed for a chain. Su Tang says that there are thieves about, and looks at you.`,
          ],
        },
        {
          by: 3,
          say: [
            `The last place on the bench is kept for a man who sits on his hat.`,
            `On rest days Han Feng does it. He counts the bowls first.`,
            `The long bench has been nailed to the floor at both ends.`,
          ],
        },
      ],
      seen: [
        { who: ["luchen"], line: `Lu Chen’s three terraces up when it goes. He comes down all of them without troubling the steps, a hoe still in his hand, and he’s in his seat before the second *tunk* has finished.` },
        { who: ["qingxue"], line: `Su Qingxue arrives at a walk. It’s an extremely fast walk. She has ink on one hand, and she has left a sentence in the middle, and she is third.` },
        { who: ["mingyue"], line: `Ming Yue has come down in a blanket, hours before supper, to have a look at it hanging there. “You ugly little thing,” she tells it fondly, and she goes back up to bed.` },
        { who: ["hanfeng", "sutang"], by: [3, 1], line: `Han Feng’s counting, with his lips moving. “Sixty-one,” he says. “There’s sixty-two of us tonight.” Su Tang puts down another bowl. “Now hit it,” she says.` },
        { who: ["ruoxi"], line: `Bai Ruoxi has timed it: gate to bench, the whole of the day watch, in ninety breaths. She’s written that up on the wall; and then underneath, after some thought, *Good soup*.` },
      ],
      art: "The dented round lid of a big old army mess tin hanging from a loop of string beside a warm kitchen doorway at sundown, a worn wooden spoon on a nail next to it, one deep dent polished bright by use. Beyond it a very long wooden table laid with dozens of steaming bowls and empty benches, and outside in the yard a huge bronze dragon bell turned upside down and full of pickled cabbages. No people. Golden evening light, steam, homely and funny.",
    },
    ends: [
      "Su Tang hung up an old mess-tin lid where a bronze bell had failed, and struck it only when there was supper. Sixty people sat down at once. The Sovereign had fetched the lid from behind the barracks, and has not said whose it was.",
      "Su Tang hung up an old mess-tin lid where a bronze bell had failed. Captain Han Feng counted sixty bowls, all hot, and struck it himself. They are said to have heard the word “supper” at Willow Ferry.",
      "Su Tang hung up an old mess-tin lid where a bronze bell had failed, and sixty-four people came to sixty bowls. A bench was overturned. The Sovereign considers that evening to have been a complete success.",
    ],
    later: [
      {
        who: "sutang",
        talk: {
          id: "sutang_ti_tin",
          line: `Somebody asked for the last dumpling tonight, Sect Master, and somebody else said, “I was SAVING that,” and there was very nearly a fight! At my table! Over MY dumpling! I had to go and stand in the pantry, I was so happy.`,
          replies: [
            { say: "Who won it?", back: `Han Feng ate it while they were arguing! He looked them both in the eye! *She claps her floury hands together.* And then he got up and did the washing-up. He’s never said a word about that lid, and I’ve never asked. I’ve got a cramp from not asking.` },
            { say: "And the dragon bell?", back: `Best pickles I’ve ever made! It’s the bronze. You bang the side to see if they’re done, and it goes *bong*, and out in the yard all the cats sit down. So it does work. It just works on cats.` },
          ],
        },
      },
      {
        who: "mingyue",
        talk: {
          id: "mingyue_ti_tin",
          line: `It’s changed key, darling. The tin. I heard it from my bed. It used to go *tunk, I’m sorry*. Now it only goes *tunk*. I lay there with my mouth open. It’s not a pretty note, but there isn’t a thing the matter with it.`,
          replies: [
            { say: "Did you go down to supper?", back: `I was the ninth to sit down. *She says it as another woman might mention a duel.* I ran, darling. Only for the last bit. There was a cook’s boy with me, and we didn’t look at each other.` },
            { say: "Does he still do the late pot?", back: `Past midnight, yes. But he just calls down the passage now. “Oi. Soup.” It’s a third too low, and there’s gravel in it. *She sighs with great contentment.* Six pairs of feet. I count them out, and I count them back.` },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_ti_tin",
          line: `Had a lad write to me. One of the eleven. I’d sent him a line, said it’s hung up in a kitchen now. You know what he put? “Is there supper?” That’s all. Three words. So I wrote back.`,
          replies: [
            { say: "What did you say?", back: `Said, “Yes.” *He scratches his neck, looking somewhere else.* Then I thought that was a bit short. So I put what it was. Fish, rice, them little pickles. Did both sides of the paper, kid. He’s coming in the spring.` },
            { say: "You could tell Su Tang about it.", back: `She knows there’s something. She puts an extra egg in. *He shows you how big, with finger and thumb.* Doesn’t say anything. Just an egg. I’d sooner that than a medal. You can’t eat a medal. I’ve known men try.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the overdue book */
  {
    id: "tie_overdue",
    title: "On Drains, Volume Two",
    hook: "A library book, eleven years late, and somebody’s question in it",
    cast: ["linyue", "xiewuyou", "waner"],
    steps: [
      {
        who: "linyue",
        place: CLINIC,
        wait: "She’s had a bill from the library",
        pages: [
          `“It’s been holding up the end cot,” says Lin Yue. “Ever since I came. It’s just the right thickness.” She’s on the floor with a brick in one hand and a book in the other. The book’s called *On Drains, Volume Two*. It belongs to the Scripture Tower, it’s eleven years overdue, and they’ve sent her the bill. It’s for four thousand and fifteen coppers. “I don’t mind about that,” says Lin Yue, who hasn’t got four thousand and fifteen coppers. “Only I looked inside.”`,
          `People have written in it. It must have lain for years in the waiting room at Willow Ferry, the only book there, and whoever missed the boat has left something in the margin. There’s a nun. There’s a man with toothache. But from chapter six it’s only two of them, who were never there on the same day. One’s small and brown. The other has a violet pencil and no manners. *Your sluice is an insult*, says Violet. *Madam, I weep for your culvert*, says Brown. It goes on for two hundred pages, and gets later at night, and somewhere it stops being about drains.`,
        ],
        ask: "She shows you the last leaf. There’s one line on it, violet, four winters old. *I kept your chair until they swept up. It doesn’t matter. Were you ill?* “Nobody’s answered,” says Lin Yue. “WAS he?”",
        answers: [
          {
            label: "“Let’s find him and ask.”",
            tone: "righteous",
            reply: `“You do see it,” she says. “I’ve had it by my bed for three nights. She kept his CHAIR.” She has wrapped the thing up in a clean bandage, as if it had been hurt. “Secretary Xie knows about handwriting. He told me once that my sevens were frightened. Would you take it to Xie Wuyou, Senior Brother? Ask him who Brown is, and watch his face. I’m no good at watching people’s faces. I get sorry for them, and look away.”`,
          },
          {
            label: "“Perhaps he’d missed the boat.”",
            tone: "neutral",
            reply: `“For four YEARS?” says Lin Yue. She looks at the brown writing. It’s very upright, and there’s a little flick at the ends of things, like a man straightening his cuffs. “I don’t think he misses boats. I think he gets there an hour early, and pretends that he’s only just come.” She gives you the book in both hands. “Xie Wuyou would know who it was from one comma. Would you ask him? I’d go myself, but he says ‘my dear Miss Lin’, and I forget what I came for.”`,
          },
          {
            label: "“He lost his nerve. People do.”",
            tone: "demon",
            reply: `“He never!” says Lin Yue, so hotly that two of the patients sit up. Then she reads the page again. “Oh, no,” she says. “Do you think he got as far as the DOOR?” She’s holding the book against her apron with both arms. “But that’s much worse, Senior Brother. Then it’s just been sitting in there going septic.” She pushes it at you. “Xie Wuyou knows everybody’s hand. Take it to him now, quick, while I’m cross. If it can be treated, I want to know whose it is.”`,
          },
        ],
      },
      {
        who: "xiewuyou",
        place: PAPER_ROOM,
        wait: "He knows every hand in nine provinces",
        pages: [
          `Xie Wuyou takes the book, opens it in the middle, and shuts it. “I don’t know the hand,” he says. “Some provincial clerk. One sees thousands.” He squares it up on the desk, moves the inkstone, and pours you a cup of tea; and he goes on pouring. There’s tea in the saucer. There’s tea on a treaty.\n\n“Brown,” he says to the teapot, “because black had gone up. I was between ministries, my lord. I went to and fro upon that ferry all one year, looking for anybody who’d employ me. I lived on turnips.”`,
          `“She was extremely rude,” says Xie Wuyou. “I would come off the boat in the rain, and there’d be half a page of it, telling me I was a fool about gradients.” He has opened the book again, at the place. He didn’t need to look for it. “Nobody knew where I was, that winter. But she did, you see. She knew that I’d be on page two hundred and six.” It’s an invitation: New Year’s Eve, the Leaning Teahouse. *I shall be the one in the hat.* “It had a ship on it,” he says. “Under full sail. One could see it from across the road.”`,
        ],
        ask: "“The window was lit. She had her back to me. I stood there, and it snowed, and then I went home.” He aligns the book with the edge of the desk. “You may tell Miss Lin that the man is dead, my lord. He was no loss.”",
        answers: [
          {
            label: "“What was it that stopped you?”",
            tone: "righteous",
            reply: `“She had ordered two cups,” says Xie Wuyou. “I’d been a clever hand in a margin for a year. And I saw that cup, and I thought, now he’ll have to go in there, and sit down, and be only me.” He attempts to blot a treaty with his sleeve. “That isn’t pencil, by the way. It’s eyebrow stick, the theatrical sort. You had better ask Ye Wan’er whose it might be. I’d be obliged if you left me out of it, my lord. Or, at the very least, the turnips.”`,
          },
          {
            label: "“She waited until they swept up.”",
            tone: "demon",
            reply: `“I had not known that,” he says. “I’d allowed her an hour.” He gets up, and goes to look out of the window. It’s a cupboard. He looks into it all the same. “I have ruined men, my lord, and slept. I have never since been able to walk past a milliner’s.” After a while he shuts the cupboard. “It’s eyebrow stick, that violet. They use it upon the stage. Take it to Ye Wan’er, she’ll know whose. If the lady is alive, and well, I should like to be told so. Only that.”`,
          },
          {
            label: "“Dead men don’t spill the tea.”",
            tone: "neutral",
            reply: `He looks down. The signatures of four Salt Lords are floating away in a body. “No,” says Xie Wuyou. “It’s a weakness in the story.” And he unlocks the bottom drawer, and lifts out a sheaf of paper done up in string. They’re answers. The top one is numbered nineteen. “I could never get the tone,” he says, and puts them back. “That isn’t pencil. It’s what they do their eyebrows with, upon the stage. Do ask Ye Wan’er whose it is, my lord. I ask it as a dead man.”`,
          },
        ],
      },
      {
        who: "waner",
        place: { art: "halls/jade_pavilion_3", name: "Her dressing room" },
        wait: "It’s eyebrow stick, and she’d know whose",
        pages: [
          `“Violet Number Four,” says Ye Wan’er, not turning round. She’s at the mirror, doing her eyes. “They’ve stopped making it, my saint. It brought people out in lumps. Wherever did you...” Then she sees in the glass what you’re holding. The stick goes on, slowly, across her temple and up into her hair.\n\n“What a dreary little book,” says Wan’er. “I can’t think who’d have it in the house.” She has put out her hand for it.`,
          `She reads it standing, with a wing drawn on one side of her face. Twice she laughs out loud. “*I weep for your culvert*,” she says. “I was a duchess six nights a week that winter, darling. They threw bracelets. And I used to go three hours out of my way to find out if a man had been rude to me about a *drain*.” She turns over. “He’d never seen my face. He thought I was an engineer’s widow. He thought that I was *clever*.” There’s no purr in it anywhere. “I had that hat made. It cost more than the bracelets.”`,
        ],
        ask: "She’s come to the last leaf, and shuts the book on her finger. “Don’t tell me who he is,” says Ye Wan’er. “He’ll only turn out to pick his teeth. But was he, my saint? Ill?”",
        answers: [
          {
            label: "“No. He stood across the road.”",
            tone: "righteous",
            reply: `She doesn’t move. “Under the chandler’s eaves,” she says. “There was a place in the snow. I came out at midnight, in a *ship*, and I saw it, all trodden flat, and I thought, some poor watchman.” She rubs at the violet on her temple, and makes it a great deal worse. Then she takes the stick and writes something on the last leaf, very fast, and blows on it. “Give him that. Whoever he is.” She doesn’t ask again. You take it back down to Xie Wuyou.`,
          },
          {
            label: "“No. Poor. He lived on turnips.”",
            tone: "neutral",
            reply: `“*Turnips*,” says Wan’er. She sits down on a hatbox. It gives way, and she doesn’t seem to notice. “He told me he’d dined! It’s on page ninety. ‘I have dined rather well, madam, and your weir is still a disgrace.’” She finds it, and puts her nail on it. “And I asked him to the *Leaning Teahouse*. In a good light, with a menu. I thought it was a treat.” She writes something on the last leaf, pressing hard. “Take that to him, darling.” So you go back down to Xie Wuyou.`,
          },
          {
            label: "Hold out the stick. “Ask him yourself.”",
            tone: "demon",
            reply: `“I *did* ask him,” says Wan’er. “It’s the only straight question I’ve ever put to a man in my life, and look what it got me.” But she has taken it. She walks up and down with it behind her ear. She does the first line in the air, with gestures, and strikes it out, still in the air. In the end she stops, and scribbles, and slaps the covers together. “There. If he’s dead, he can answer from there.” She won’t have you looking. You take it back down to Xie Wuyou.`,
          },
        ],
      },
      {
        who: "xiewuyou",
        place: { art: "halls/shadow_hall_3", name: "The paper room, by one lamp" },
        wait: "She has written back",
        pages: [
          {
            by: 2,
            say: [
              `He reads it out, not very steadily. *There was a place under the chandler’s eaves trodden as flat as a tea tray. I took it for the watchman’s. That was four hours’ work, sir. Don’t you tell me that you went straight home.*\n\n“I was stamping my feet,” says Xie Wuyou. “I kept on being about to go in.” He lays the book down open, very gently, as though there were something asleep on it.`,
              `He reads it out, not very steadily. *You told me you had DINED. Page ninety. I hope that turnip chokes you. It was a wretched menu, and you could have had mine.*\n\n“I’d forgotten,” says Xie Wuyou. “I did put that. One doesn’t like to say.” He turns back to page ninety, and there he is, dining. “She has underlined it,” he says. “I think that she has gone through the paper.”`,
              `He reads it out, not very steadily. *Sir, I asked you a civil question four years ago. If you’re dead I shall be sorry I was cross. If you aren’t I shall be crosser. My gradient was CORRECT.*\n\n“It was not,” says Xie Wuyou at once. Then he hears himself. He puts up a hand to his face, and finds that it’s smiling, and looks extremely alarmed.`,
            ],
          },
          `He bends down to blot it, and stops there with his nose an inch from the page. The colour goes out of him from the top, like wine out of a jug. “My lord,” says Xie Wuyou. “I know that scent. It was across a card table from me on Tuesday, and it had five aces.” He gropes behind him for the chair. “It’s been cheating me for years. I’ve sent it insulting flowers. She’s the one person living that I can’t lie to for more than a minute, and I’d always put it down to a fault in my *technique*.”`,
        ],
        ask: "“She doesn’t know,” he says. “I could let it rest there. A gentleman would, surely?” He’s got the brown ink out already.",
        answers: [
          {
            label: "“Sign it, this time.”",
            tone: "righteous",
            reply: `It’s what he had been hoping that you wouldn’t say. He writes the line in one go, without a draft. Then he sits over the last of it with the brush in the air until a drop falls off, and has to be made into a full stop. It’s a single letter. “There,” says Xie Wuyou. “I’ve signed death warrants with less fuss.” He can’t seem to shut the cover, so you do it for him. “It had better go up to Lin Yue. She’s the one with the fine. And, I believe, the bandages.”`,
          },
          {
            label: "“Is her gradient right, though?”",
            tone: "neutral",
            reply: `“It’s a finger’s breadth in a hundred out,” says Xie Wuyou, “and it always was, and anybody who had ever stood in the rain at...” He’s writing. He’s writing quite fast. It goes on down the margin, round the corner and up the other side, and he’s muttering, and there’s ink on his cuff. He gets to the end, and only then sees what he put in the middle of it. He goes pink. He doesn’t cross it out. “Give it to Lin Yue, my lord,” he says. “Quickly, please. Before I revise.”`,
          },
          {
            label: "“You’ve been late enough.”",
            tone: "demon",
            reply: `“Four years,” says Xie Wuyou. “I’d put it down as one evening.” He writes eleven words. You count them, since you can’t think of anything else to do. He sands them, and tips off the sand, and then does a thing you’ve never seen before. He goes to the bottom drawer, gets out a bundle of paper done up in string, and puts it in the stove without untying it. “Do take that up to Lin Yue, my lord,” he says, watching it go. “I understand that she likes to be told how a patient’s getting on.”`,
          },
        ],
      },
      {
        who: "linyue",
        place: { art: "halls/scripture_tower_3", name: "The Tower, behind Drains and Sewers" },
        wait: "The book’s been out all night",
        rest: 8,
        pages: [
          {
            by: 3,
            say: [
              `“It’s been OUT again!” whispers Lin Yue. “I left it on the desk, and someone had it till morning.” She’s got the last leaf open on her knee. *I was not ill. I was poor, and afraid, and I had a turnip in my pocket. It was a beautiful hat. X.* That’s in brown. Under it there’s a hole, where a violet stick has been put down very hard, and picked up again a good while later. *X. Oh, you UTTER. Thursday, in the Tower. Bring your own turnip.*`,
              `“It’s been OUT again!” whispers Lin Yue. “I left it on the desk, and someone had it till morning.” She’s got the last leaf open on her knee. It’s brown all the way round the edge, about falls and fathoms, and in among it somebody has put, *I was across the road with a turnip, I was a fool, it was a beautiful hat*, and gone straight on to silt. Under that it’s violet. *There’s only one man alive who’d put that in the MIDDLE. It’s you. Thursday, in the Tower. I’ll bring a jug, and I’ll prove it.*`,
              `“It’s been OUT again!” whispers Lin Yue. “I left it on the desk, and someone had it till morning.” She’s got the last leaf open on her knee. *I was across the road, with a turnip. Is it taken?* That’s in brown. Then there’s a great deal of violet, scribbled over and over until you can’t read it. And then, quite small, *Only by a hat. I know those commas, you horrible man. Thursday. In the Tower.*`,
            ],
          },
          `It’s Thursday now. She has got you down on your hands and knees among the sewers, by the sleeve. “I know it’s wrong to listen,” says Lin Yue. “I’m only here in case anybody faints.” Between two volumes on silt you can see the reading table, with the lamp lit and two chairs. There’s a hat on one of them. It’s a yard high. It has three masts. Somebody’s darned the mainsail. Then you hear a step upon the stair, very even, an hour before it need be. It comes up to the door.`,
        ],
        ask: "It doesn’t come in. You listen to it not coming in. “Senior Brother,” breathes Lin Yue, with all her nails in your arm, “he’s doing it AGAIN.”",
        answers: [
          {
            label: "“Give him a minute.”",
            tone: "righteous",
            reply: `She counts it on your wrist. It’s more like four. Then the handle turns, and in comes Xie Wuyou in his best coat, holding a turnip. He bows to the hat. “Is this seat taken?” he asks it. And from behind Bridges, at the other end of the room, comes a voice with no purr in it. “I’ve been standing here for an *hour*,” says Ye Wan’er. “I thought you weren’t coming.” She has dust on her nose. He holds out the turnip. Lin Yue has both hands over her mouth. “It’s draining,” she says through them, in tears. “Oh, it’s draining beautifully.”`,
          },
          {
            label: "Open the door. Pull.",
            tone: "demon",
            reply: `He’s there with one hand raised to knock, in his best coat, and a turnip under his arm. “My lord,” says Xie Wuyou. “I was just leaving.” You take him by the collar, four paces, put him in the empty chair, and go back to your sewer. Nobody speaks. Then the hat gets up. There’s somebody underneath it, and has been all along, sitting on the floor where she couldn’t be seen to be waiting. “You’re late,” says Ye Wan’er. “Madam,” says Xie Wuyou, “the gradient was against me.” Lin Yue bites your sleeve right through.`,
          },
          {
            label: "Be the librarian. “Mind the draught, sir.”",
            tone: "neutral",
            reply: `“I beg your pardon,” says the door, by pure reflex; and having spoken he’s obliged to come in and shut it. So there he is, in his best coat, with a turnip. Ye Wan’er steps out from behind Bridges. They’ve each got something ready, you can see that. They’ve had years. “You’ve got thin,” she says instead. “You saw me on Tuesday,” says Xie Wuyou. “I never looked,” says Wan’er. She takes the hat off the other chair. Lin Yue’s crying down your neck. “It’s clean,” she whispers. “It’ll heal now.”`,
          },
        ],
      },
    ],
    mark: {
      at: "scripture_tower",
      name: "The Book You May Write In",
      glyph: "讀",
      look: [
        `A low shelf beside the Tower’s west window, with one book on it: *On Drains, Volume Two*. There’s a brown pen on one string, and a violet stick on another. The card says: *Returned. Please write in this one.*`,
        {
          by: 4,
          say: [
            `The two chairs are always left a little out from the table, as if somebody had just got up.`,
            `The door’s been taken off its latch. You can’t stand outside it any longer without its swinging open.`,
            `A small hat with three masts hangs on the lamp. It keeps the glare off page two hundred and six.`,
          ],
        },
        `The fine has been paid, by some two hundred readers, at twenty coppers each. The nun sent hers from an island.`,
      ],
      seen: [
        { who: ["luchen"], line: `Lu Chen has found chapter one, which nobody has written in. He’s put HELLO at the top of it, and he goes up each morning before drill to see if there’s an answer. There are six.` },
        { who: ["xiuyin"], line: `Xiu Yin has corrected the diagram on page forty. She did it in pencil, very faintly, and signed it “a passer-by”. She’s been back twice to make sure that it hasn’t upset anyone.` },
        { who: ["waner", "xiewuyou"], line: `Ye Wan’er and Xie Wuyou sit at the west window with their backs to each other, and don’t speak. The book goes over his shoulder, and comes back over hers. There’s a snort now and then.` },
        { who: ["hanfeng"], line: `Han Feng stands at the shelf with his cap off, reading the man with toothache. He takes the pen. *Cloves*, he writes. *Bite down.* He’s eleven years late, but he looks better for it.` },
        { who: ["xiewuyou"], by: [3, 0], line: `Xie Wuyou has turned back to the last leaf, where there’s a single letter with too much ink in it. He makes sure that nobody’s about, and then adds the other seven.` },
      ],
      art: "An old, fat, water-stained book lying open on a low shelf beside a round scholar's window at dusk, its margins crammed with two different handwritings, one small and brown, one bold and violet; a brown reed pen and a violet cosmetic stick hang beside it on strings. On the table by it a lamp, a round white turnip on a plate, and an absurd tall lady's hat in the shape of a sailing ship with three masts. Two empty chairs pulled slightly out. Bookshelves behind. No people. Warm lamplight, snow beyond the glass.",
    },
    ends: [
      "A book on drains came back to the Scripture Tower eleven years late, with a question on its last page. It has since been answered. The Sovereign and the healer Lin Yue were present, behind Sewers, on medical grounds.",
      "A book on drains came back to the Scripture Tower eleven years late, with a question on its last page. The Sovereign delivered the answer to it by the collar, and he was sat down in a chair that had been kept for him.",
      "A book on drains came back to the Scripture Tower eleven years late, with a question on its last page. Its two readers met there on a Thursday. The Sovereign is recorded as having been the librarian.",
    ],
    later: [
      {
        who: "linyue",
        talk: {
          id: "linyue_ti_drains",
          line: `They’re pretending it never happened, Senior Brother! She called him a gurgle at dinner, just like always. And then he passed her the salt before she’d asked for it, and they both went as red as beetroots, and I had to drop my spoon so that somebody’d look at ME.`,
          replies: [
            { say: "A noble spoon.", back: `I dropped it twice. *She’s glowing.* And I’ve gone and read Volume One now, in case there’s anybody else in there. There’s only a recipe for soup. I tried it. I think it may have been a recipe for a drain.` },
            { say: "How’s the end cot?", back: `It’s got a brick under it, and it wobbles! The old gentleman says he slept better on literature. *She lowers her voice.* I asked the library if they’d anything else about the same size that nobody wants. They’ve given me a history of the Law Elder.` },
          ],
        },
      },
      {
        who: "xiewuyou",
        talk: {
          id: "xiewuyou_ti_drains",
          line: `I find that I’ve been acquainted with a brilliant hydraulic engineer for years, my lord, and took her for an actress who cheats at cards. She does cheat at cards. We’re on chapter nineteen. There’s to be a Volume Three.`,
          replies: [
            { say: "Who’s writing it?", back: `We are. By post, though she lives forty paces off. *He turns his cup a quarter round.* We attempted it in the same room. It was very pleasant, and nothing whatever got done. She says I’m better in the margin. I said so was she. We’ve both been in high spirits since.` },
            { say: "And New Year’s Eve?", back: `The Leaning Teahouse has been engaged. A table by the window. *He clears his throat.* I went down on Tuesday to look at it from across the road. I wished to see how far it was, my lord. It’s fourteen steps. I had always remembered it as being a great deal more.` },
          ],
        },
      },
      {
        who: "waner",
        talk: {
          id: "waner_ti_drains",
          line: `He *kept* it, my saint. The bill. He’d gone in the next morning and asked what the lady in the hat had had, and he paid it. Two teas, on a man who was eating turnips~ I’d wondered why they never chased me. I thought it was my face.`,
          replies: [
            { say: "What did you say to him?", back: `I said his handwriting was common. *She’s doing up a bracelet, and it’s taking her three tries.* And he said that my gradient was. And then we had to talk about the weather, darling. Him and me! For *minutes*! There was some sleet, I believe.` },
            { say: "Will you wear the hat?", back: `To New Year? I’ve had it re-rigged. *The fan comes up to hide her mouth; it doesn’t hide her eyes.* It’s to have a very small man at the masthead, looking the other way. If you tell him before the day, I’ll have you keelhauled~` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the pegs */
  {
    id: "tie_gate_coats",
    title: "The Empty Peg",
    hook: "A coat has gone from the gatehouse, and Lady Gu isn’t chasing it",
    cast: ["qingcheng", "luchen", "qingxue"],
    steps: [
      {
        who: "qingcheng",
        place: GATEHOUSE,
        wait: "Someone has taken her coat",
        pages: [
          `There are eleven pegs inside the gatehouse door, for people who’ve business on the mountain. Ten have coats on. Gu Qingcheng is contemplating the other. “Grey,” she says. “Fox lining, plain collar. The lining cost four hundred taels, and one doesn’t want to be asked about it.” It was there at dusk on the ninth, when the snow began. By the time she’d finished with a man about a harbour it wasn’t. “I could have it back within the hour, my lord. I’ve people for that. I’ve told them all to go home.”`,
          `She shows you what was hanging there in its place. It’s a shawl, more hole than wool, and it had been wrung out, and folded in four. “It’s all she had. She left it as a deposit,” says Gu Qingcheng. “Thieves don’t.” She squares up the corners. “I walked out of a house once in the snow, in silk shoes. I passed eighteen pegs on my way to the door. I noticed every one of them. I’d been too well brought up.” She puts the shawl back in her sleeve. “I lost the feeling in two toes, and I’ve regretted it ever since. The manners, I mean.”`,
        ],
        ask: "“There’s a cipher in the pocket that would hang a governor. That’s by the way. If I go after her she’ll run, and she’ll run in the snow. How does one tell a thief that she may keep it?”",
        answers: [
          {
            label: "“Find out who saw her first.”",
            tone: "righteous",
            reply: `“Lu Chen had the gate that night,” says Gu Qingcheng. “I asked him whether he’d noticed anything. He said ‘NO’, so that they heard it in the kitchens, and saluted, and walked into the door.” She draws on her gloves, one finger at a time. “He has been going the long way round me ever since. I haven’t pressed him. It would be like pressing a puppy. But he may tell you, my lord. Do go and see what’s the matter with Lu Chen.”`,
          },
          {
            label: "“What’s a governor worth?”",
            tone: "neutral",
            reply: `“This one? About the price of the lining.” It seems that she had already done the sum. “He’ll keep. I would rather like to have him; but I find that I lie awake over the shoes. Nobody goes out in that without a coat if she’s got good shoes.” She straightens the ten coats that don’t need it. “Lu Chen had the gate. He knows something, and it’s making him ill. I can’t bear to look at him. Would you speak to Lu Chen, my lord? He tells you things.”`,
          },
          {
            label: "“Hang up another. See who comes.”",
            tone: "demon",
            reply: `“I did. On the tenth. My second-best, with sable.” She points it out to you, on its peg. “Nobody’s touched it. She only took what she needed; it’s most inconvenient in a thief.” There’s a certain unwilling respect in it. “There’s one other person who knows, my lord. Lu Chen had the gate. I said good morning to him on Tuesday, and he hid behind a mule. Do see if you can get it out of Lu Chen. Gently, please. I believe he hasn’t been eating.”`,
          },
        ],
      },
      {
        who: "luchen",
        place: { art: "halls/martial_arena_4", name: "The arena, in the snow" },
        wait: "He had the gate that night",
        pages: [
          `Lu Chen’s doing sword forms in his shirt, and he’s blue. “I’m not COLD, Big Brother!” he roars, before you’ve said good morning. Then his face goes. “I am! I can’t do it! I’ve only been lying since the ninth, and I’ve come out in LUMPS!” He shows you. They go right up one arm and across the back of his neck. “I promised that I wouldn’t tell! So I haven’t! But nobody’s ASKED me, and it turns out that’s so much worse!”`,
          `So you ask him. She came in at the gate that night with her lips grey, fourteen or so, and stood looking at the pegs. “And I said, ‘Go on! Take one!’ I thought that’s what they were FOR! There was a peg at every inn that Master took me to! You had the coat if you were cold, and you hung it back when you weren’t!” He gulps. “Then she’d gone. And Lady Gu came out, and I saw her back, and I knew it was somebody’s. So I put mine on the peg, so there’d be one. But then there was a tinker! And two nuns! I haven’t got any LEFT!”`,
        ],
        ask: "“She said, ‘Is it really all right?’” His chin’s going. “And I said YES! Was that a lie, Big Brother? If I didn’t know that it was one?”",
        answers: [
          {
            label: "“No. It’s a rule. You’ve just made it.”",
            tone: "righteous",
            reply: `He tries that one on, for size. You can see him look for the hole in it. “A RULE,” says Lu Chen. “Then it’s got to be for everybody. Then we need more PEGS!” He’s so much warmer that there’s steam coming off him. He’s halfway to the tool shed when he remembers. “She went up to the sword hall! She’d a letter for Senior Sister Qingxue! I can say that now, can’t I? It isn’t telling, if it was all right! You ask Qingxue! I’ve got to find a HAMMER!”`,
          },
          {
            label: "“You gave away four hundred taels.”",
            tone: "demon",
            reply: `Lu Chen sits down in the snow. “It had a LINING in it?” he says. He thinks about that lining. And slowly, in spite of all he can do, his whole face lights up. “So she’s WARM!” he says. “Oh, Big Brother, that’s all right, then! I’d been so worried! It looked ever so thin from outside!” You find that there’s nothing whatever to add. “She went to the sword hall,” he tells you, getting up. “With a letter. Go and see Senior Sister Qingxue! Ask her if it buttons right up!”`,
          },
          {
            label: "Give him your own coat first.",
            tone: "neutral",
            reply: `He says no, and he says he couldn’t, and by then you’ve done up the top button. It’s too long for him in the arms. He stands there inside it, not moving, in case it should come off. “That’s what it was like,” says Lu Chen presently, in what’s almost an ordinary voice. “Her face. When she’d got it on.” He wipes his nose on his own shirt, so as to spare the sleeve. “She’s at the sword hall, Big Brother. She’d a letter for Senior Sister Qingxue. You ask Qingxue. She’ll know. Can I just wear it as far as the wall?”`,
          },
        ],
      },
      {
        who: "qingxue",
        place: { art: "halls/martial_arena_3", name: "The Frozen Well Sword Hall" },
        wait: "She has a new student, in a grey coat",
        pages: [
          {
            by: 1,
            say: [
              `“One: she arrived on the ninth,” says Su Qingxue. She has met you on the step and shut the door behind her. “Two: her name is Tao, and she can hold a stance for an hour. Three: she does not say when she is hungry. One has to watch her hands.” There’s a noise of hammering from the direction of the gate. She waits for it to stop, and it doesn’t. “Four. She has a coat,” says Qingxue. “I know what that lining is. I have said nothing for six days. I looked up the word, and it is ‘accomplice’.”`,
              `“One: she arrived on the ninth,” says Su Qingxue. She has met you on the step and shut the door behind her. “Two: her name is Tao, and she can hold a stance for an hour. Three: she does not say when she is hungry. One has to watch her hands.” You ask if it buttons right up. She’s gone perfectly still. “To the chin,” says Qingxue. “So you know that there is a coat.” She inspects the snow. “I know what that lining is. I have said nothing for six days. I looked up the word, and it is ‘accomplice’.”`,
              `“One: she arrived on the ninth,” says Su Qingxue. She has met you on the step and shut the door behind her. “Two: her name is Tao, and she can hold a stance for an hour. Three: she does not say when she is hungry. One has to watch her hands.” Then she notices that you’re in your sleeves. “You have come without your coat,” says Qingxue. “I take it, therefore, that you know about hers.” She inspects the snow. “I know what that lining is. I have said nothing for six days. I looked up the word, and it is ‘accomplice’.”`,
            ],
          },
          `She takes you round to the window. There are twelve beds in there, and under the last there’s something grey, with a foot sticking out of it. “She sleeps beneath it,” says Qingxue, “so that nobody can take it without waking her.” Above the bed the wall’s been papered, as high as a girl can reach. “She could not write. She found a paper in the pocket, and supposed that it was a copybook. She has done it forty times. Her strokes are very much improved.” You put your nose to the glass. It’s the cipher. It would hang a governor forty times over.`,
        ],
        ask: "“She believes that she is going to be sent down the mountain,” says Qingxue. “I could order her not to be afraid. I have tried that with other people. What does one do instead?”",
        answers: [
          {
            label: "“Tell her there’s a rule about pegs.”",
            tone: "righteous",
            reply: `She goes in. Through the window you see her lie down on the floorboards, full length, sword and all, until her face is level with the grey thing. You can’t hear it. It takes some time. When she comes out there’s fluff all down her front. “I have explained the rule,” says Su Qingxue. “She asked what she owes. I said nothing. She did not care for that. She would like to know what four hundred taels comes to in sweeping. I said that I would have you put it to Lady Gu Qingcheng, who is good at sums.”`,
          },
          {
            label: "“Mark her copybook.”",
            tone: "neutral",
            reply: `She takes a red brush in, and starts at the top left-hand corner. *Good. Good. The ninth leans.* The foot’s drawn in under the bed. A nose comes out. By the third row there’s a whole girl there, in a coat to her ankles, following the brush along the wall. “Thirty-eight out of forty,” Qingxue reports to you. She has red on her chin. “She asked who wrote the first one. She says it is the kindest hand that she ever saw, and may she learn it properly. I should like you to tell that to Lady Gu Qingcheng. I could not do it with a straight face.”`,
          },
          {
            label: "“Give her a peg of her own.”",
            tone: "demon",
            reply: `It takes one nail. She drives it in with the pommel, by the head of the bed, and scratches a name over it. TAO. Then she goes and stands by the door with her back turned. For a long while there’s only the wind. Then there’s a scuffling; and after that there’s a girl in a patched shift, stretching up on her toes, and the coat’s on the nail. She keeps hold of the hem. “One: that is where it lives,” says Qingxue, to the door. “Two: so do you.” She turns to you rather quickly. “You had better tell Lady Gu Qingcheng. I have used up what I had.”`,
          },
        ],
      },
      {
        who: "qingcheng",
        place: { art: "halls/grand_gate_3", name: "The gatehouse, after dark" },
        wait: "You can tell her where it is",
        pages: [
          {
            by: 2,
            say: [
              `“In sweeping,” says Gu Qingcheng. She has the answer at once, and looks as if she wished she hadn’t. “Two hundred and six years. I shall offer a lower figure.” She takes a card from her sleeve and writes on it, and lets you see: *Received, one shawl, in full settlement. G.* She’s blown it dry before she says anything else. “She wanted to know the price,” says Gu Qingcheng. “Good. I’d have had her on my staff, my lord, if I hadn’t just decided to let somebody alone.”`,
              `“Whose hand?” says Gu Qingcheng. You tell her again. The kindest that the girl ever saw. She turns her face to the pegs. “I was taught it with a ruler,” she says. “I wrote men’s lives away in it for nine years. I’ve been told that it’s *clear*.” It’s a while before she comes round. “I’ll send for the forty sheets, to be exhibited. In my stove. She may have a copybook, if Su Qingxue has no objection. I might write her something out. Something with a cat in it.”`,
              `“On a nail,” says Gu Qingcheng. “With her name to it.” She sits down on the bench under the pegs. You so seldom see her do it that you look round for what’s wrong. “I was twenty-five before I’d a door that was mine, my lord. I went round it for a week, opening and shutting it.” She turns her ring. “Let her keep the coat. I’ll have those forty sheets away for safety, and she can have a copybook. And I should like that nail changed for a brass one. Anonymously.”`,
            ],
          },
          `She hasn’t remarked on the gatehouse. It would be hard to miss. Lu Chen’s been at it with a hammer, and beside the eleven pegs there are now eleven more, no two on a level, one of them upside down. There’s a cook’s cape on those already, and a saddle blanket, and something knitted by a nun. On the end one is the shawl. It’s dry. It’s been darned in four places, in grey silk, so finely that you have to turn it to the light. “I haven’t darned since I was fourteen,” says Gu Qingcheng. “I’m told that one never forgets. One does try.”`,
        ],
        ask: "She has a strip of card, and ink. “It wants a line over it, or people will think they’re decorations. I’ve drafted nine, and they all sound like a contract. What would you put, my lord?”",
        answers: [
          {
            label: "“‘Cold? Take one.’”",
            tone: "righteous",
            reply: `“No signature,” she says. “No date. No ‘hereinafter’.” She writes it out large, and it looks odd to her; she keeps going back for a clause that isn’t there. Then she takes off her coat, the second-best, with sable, and hangs it on the crooked peg, and stands there in her sleeves. “I shall walk up to the Abode, my lord,” says Gu Qingcheng. “I’m perfectly warm.” It’s snowing like a pillow fight. You open your cloak, and she steps in as if it had been her own idea.`,
          },
          {
            label: "“‘Bring it back when you’re warm.’”",
            tone: "neutral",
            reply: `She writes it down, and frowns. “That’s enforceable,” says Gu Qingcheng. “Who’s to say when they are? One might be cold for years.” She hears that. The brush stays where it is. “Then they’d keep it for years,” she says. “Yes, I see. Leave it as it is.” She pins it up herself, and it’s the only thing on the whole wall that’s straight. The door bangs. It’s a pedlar, blue about the ears. He reads the card, and then he looks at the two of you. Gu Qingcheng at once becomes deeply interested in a mule outside. “Never watch them choose,” she says to it.`,
          },
          {
            label: "“Nothing. Leave a lamp on it.”",
            tone: "demon",
            reply: `She turns the card over, to see if the back’s any better. Then she puts it into the lamp, and when it has caught she lights the other lamp with it, the one above the crooked pegs. “It would have been a very good notice,” says Gu Qingcheng. You’ve got as far as the bridge when she looks back. There’s a square of yellow on the snow, and somebody small and bent has stopped on the edge of it. The somebody looks right and left, and goes in. “Eighteen pegs,” she says, taking your arm. “And not one lamp. I should have known what to do about a lamp.”`,
          },
        ],
      },
    ],
    mark: {
      at: "grand_gate",
      name: "The Crooked Pegs",
      glyph: "衣",
      look: [
        `Eleven pegs beside the gatehouse door that weren’t there before, no two on a level. They hold whatever anybody can spare. The coats go out thin and come back mended, and it’s seldom the same coat.`,
        {
          by: 3,
          say: [
            `There’s a card over them, in a fine clear hand: *Cold? Take one.* It isn’t signed.`,
            `There’s a card over them, quite straight: *Bring it back when you’re warm.* Some have been gone since the first week.`,
            `There’s no notice. There’s a lamp, and it’s never been let go out.`,
          ],
        },
        {
          by: 1,
          say: [
            `Lu Chen has carved the rule on the doorpost, with one word spelled wrong.`,
            `Someone’s chalked under the end peg: *LININGS FIRST! They look thin but they AREN’T!*`,
            `One of the coats is yours. It’s been out eight times. There was a boiled egg in the pocket when it last came home.`,
          ],
        },
      ],
      seen: [
        { who: ["ruoxi"], line: `Bai Ruoxi’s hanging up a coat like somebody posting a sentry. She does up all the buttons on it first. “It is cold with them undone,” she explains to the peg.` },
        { who: ["luchen"], line: `Lu Chen’s crouched behind the water butt with his fist in his mouth. A carter is trying on the saddle blanket. “It FITS him,” whispers Lu Chen, and has to look away.` },
        { who: ["linyue"], line: `Lin Yue goes along the pegs with a paper of cough drops, putting one in every left-hand pocket. She has done eleven. She goes back, and puts two in the thin one.` },
        { who: ["huaqian"], line: `Hua Qian has taken down a brown coat, turned it over, and put it back without the moth. On her way out she has left a black one. It’s got a great many pockets. She’s emptied most of them.` },
        { who: ["qingcheng", "qingxue"], by: [2, 1], line: `Su Qingxue has brought down a sheet of practice for Gu Qingcheng to see. It’s about a cat. They’ve got their heads together over the ninth word, and it doesn’t lean at all.` },
      ],
      art: "The inside wall of a mountain gatehouse on a snowy night: a neat row of old wooden pegs, and beside it a second row hammered in crookedly at all heights, hung with a jumble of coats, a cook's cape, a saddle blanket, a nun's knitted shawl, and one ragged brown shawl darned in fine grey silk. A lit lamp over them, a hammer and spare nails on the bench below, melting snow and small wet footprints leading out through the open door into falling snow. No people. Yellow lamplight against blue night, tender and funny.",
    },
    ends: [
      "A coat worth four hundred taels was taken from the gatehouse in the snow, and its owner sent a receipt. There have been twenty-two pegs there since. Gu Qingcheng walked home that night under the Sovereign’s cloak.",
      "A coat worth four hundred taels was taken from the gatehouse in the snow, and its owner sent a receipt. There have been twenty-two pegs there since, and a card. The Sovereign and Gu Qingcheng were seen that night admiring a mule.",
      "A coat worth four hundred taels was taken from the gatehouse in the snow, and its owner sent a receipt. There have been twenty-two pegs there since, and by the Sovereign’s wish a lamp above them, which has not gone out.",
    ],
    later: [
      {
        who: "qingcheng",
        talk: {
          id: "qingcheng_ti_pegs",
          line: `My sable’s come back, my lord. It’s been to the coast. It smells of herring, there’s a new button on it, and in the pocket there was a list of names. Eleven people. I took it for a conspiracy. It’s who’s worn it.`,
          replies: [
            { say: "Will you wear it again?", back: `I put my name at the bottom and hung it up. *She looks a little taken aback by herself.* Twelfth. I’ve been on a good many lists, my lord, and paid to be taken off most of them. I rather hope that this one gets about.` },
            { say: "And the governor?", back: `Resigned. He’d heard that a child on this mountain could recite his correspondence. *She pours for you, with great calm.* It wasn’t even true. She only knows it by the shapes. I’ve told her that it’s a very old poem about herring.` },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_ti_pegs",
          line: `Somebody hung up a coat with a MOUSE in it, Big Brother! On purpose! There was a note! It said that she comes with the coat! And a man took it! He read the note, and he looked in the pocket, and he said, “Evening, missus!”`,
          replies: [
            { say: "How are the lumps?", back: `Gone! They went the minute I’d told you! *He pulls up his sleeve to show you, and it’s a perfectly good arm.* Lady Gu says that if I ever want to tell a lie again I’m to come to her first, and she’ll tell it for me!` },
            { say: "You’re wearing a coat, I see.", back: `It’s the nuns’! It’s got a hood! It came up from the bottom of the valley with my name on, and it said, “For the boy who had none left.” *He puts up the hood. It has ears.* I don’t think they’d seen how big I was!` },
          ],
        },
      },
      {
        who: "qingxue",
        talk: {
          id: "qingxue_ti_pegs",
          line: `Tao has asked for a second helping. She did it out loud, in the hall, before everybody. One: I gave it to her. Two: I went and stood in the yard. Three: it had begun to snow, and I noticed that I was not wearing a coat, and had not minded.`,
          replies: [
            { say: "Does she still sleep under the bed?", back: `On top. As of Tuesday. She has put the shawl under it, however. *She thinks it through with care.* She says that somebody ought to be there, in case. I have decided not to query it. I used to keep a stone.` },
            { say: "How’s her writing?", back: `Extremely elegant. She sent me a note about the porridge, and I took it for a treaty. *Her mouth goes in at one corner.* Lady Gu writes back to her. They are discussing a cat. I do not believe there is a cat. I have not liked to ask.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the night chair */
  {
    id: "tie_night_chair",
    title: "No Order for It",
    hook: "Bai Ruoxi’s night patrol keeps finding the same person awake",
    cast: ["ruoxi", "shenlian", "linyue"],
    steps: [
      {
        who: "ruoxi",
        place: { art: "halls/grand_gate_3", name: "The guardroom, third watch" },
        wait: "The same person’s awake, every night",
        pages: [
          `“I have an order for thieves,” says Bai Ruoxi. She’s counting them off on a gauntlet. “I have one for drunks. I have one for fire, and for poets. I have one for couples, which is to turn about, and cough. I have no order for *this*.” She pushes the night book over to you. It’s the same line, in the same square hand, nineteen nights running. *Third watch. Healer on the clinic step. Awake.*`,
          `“She does not do anything,” says Ruoxi. “She sits there with her hands in her lap. I say, ‘Go in.’ She says, ‘I’m just going in, Ruoxi.’ I go round. I come back.” She turns over a page, and there are more rounds on it than there used to be. “I put in one extra, to see that she had gone. She had not. So I put in another. I was doing four. It is nine now.” She presses the heels of her hands into her eyes. “I fell asleep on parade,” she says hoarsely. “Upright. A sparrow sat on me. The squad did not like to say.”`,
        ],
        ask: "“You cannot arrest a person for it,” says Bai Ruoxi. It sounds as if she had looked it up. “So what do I do with her?”",
        answers: [
          {
            label: "“Order her to bed.”",
            tone: "demon",
            reply: `“I did! On the sixth night. I used the voice.” She shows you a little of it, and a shutter falls off. “She said, ‘Yes, Ruoxi,’ and in she went, at the front. And I went round. And she had come out at the side.” She isn’t angry about it; she seems chiefly to be impressed. “It is a flanking movement. She does not even know it is one.” She pulls on her other glove. “Shen Lian has a bottle that makes people sleep. I do not like to ask for it. You ask Shen Lian. Say that it is for a horse.”`,
          },
          {
            label: "“Have you asked her why?”",
            tone: "righteous",
            reply: `Ruoxi opens her mouth, and it stays open. “It says ‘state your business’,” she says at last. “In the drill. I say it to everyone. I did not say it to her.” She’s gone a slow dull red. “She would have said that it was nothing. And I would have had to stand there.” She shuts the night book on its ribbon. “It is a thing for a doctor. You should go to Shen Lian. She has a bottle for sleep. And she knows how one asks. I only know how one *halts*.”`,
          },
          {
            label: "“Sit down next to her.”",
            tone: "neutral",
            reply: `“On duty?” says Ruoxi. Then, after a struggle, “I did. Once. For the length of a bootlace. She gave me half of a biscuit, and asked after my shoulder, and I woke up and it was light.” She holds out her cuff to you like something in evidence. There’s a neat new line of stitches round it. “She had *mended* me. It is not in the book. I have left that page out.” She scowls at the stitches, with great tenderness. “It wants a doctor. Go and see Shen Lian. She has a bottle for people who will not sleep.”`,
          },
        ],
      },
      {
        who: "shenlian",
        place: { art: "halls/alchemy_hall_3", name: "The still-room, no candle" },
        wait: "She has a bottle for sleeping",
        pages: [
          `The still-room’s pitch dark. “Mind the leeches,” it says. Shen Lian’s at the window, in a shawl, with a cup of cold tea. “For Lin Yue? No, child,” she says. “I’ve one that’d drop an ox. She’d wake at the first cough with her head full of wool, and never forgive the pair of us.” She moves up and makes you a space on the sill. You can see straight across the yard from here. There’s one lamp, on the clinic step, and a small upright person beside it with her hands in her lap.`,
          `You ask her how long she’s been sitting here. “I’m not,” says Shen Lian. “I was passing.” There’s a cushion on the stool, and a footwarmer. Along the sill there are nineteen rings from the bottom of a cup. She sees you counting. “Well, *somebody’s* got to see that she goes in!” she says. “I can’t lie down till that lamp’s out. I’ve tried it. And I can’t tell her, can I? She’d be so sorry.” There’s a tramp of boots down in the yard. It slows at the step, and goes on. “That’s seven,” says Shen Lian. “What’s that great girl got to be up for?”`,
        ],
        ask: "She has stopped with the cup halfway. You watch her go from the step, to the window, to the boots, and round again. “Oh, don’t tell me,” says Shen Lian.",
        answers: [
          {
            label: "“You’re all three waiting up.”",
            tone: "righteous",
            reply: `“A hundred and forty years old,” says Shen Lian, “and I’m sat in the dark being a *night light*.” She’s laughing so much that she has to put down the cup. That makes twenty rings. Then she’s off into the back with a lot of clattering, and drags out a chair. “I’ve sat up for eleven hundred babies in that. It’s got room for one. That’s the whole beauty of it, one sits up and the rest can go to *bed*.” She slaps the arm. “But you’ll have to find out what she’s listening for. Go and ask Lin Yue. Don’t tell her she’s tired. She’s sick of hearing it.”`,
          },
          {
            label: "“Three grown women. One lamp.”",
            tone: "demon",
            reply: `“Get out,” says Shen Lian. But she’s caught it herself now, and she’s stuffing her shawl into her mouth so as not to wake the leeches. When she’s fit to be seen she goes into the back and hauls out a chair. It’s got broad arms, a straight back, and one leg a thumb short. “My midwife’s chair. Eleven hundred, I’ve sat up for. You nod, it tips, and there you are, awake again. One’s *enough*, is what it says to people.” She gives you a push. “Go and ask Lin Yue what she thinks she’s doing out there. She’ll tell you. She never would tell me, I’d only fuss.”`,
          },
          {
            label: "“What do you do with somebody waiting?”",
            tone: "neutral",
            reply: `“Give them a better chair,” says Shen Lian. She thinks. “Do you know, I believe I’ve got it.” It’s at the back, behind the crocks. It’s a midwife’s chair, black with age, with broad arms and one short leg. “I’ve sat up for eleven hundred in that. You can’t sleep in it, it tips you out. But there was only ever room for the one. The aunts would come in and see it was taken, and go home.” She dusts the seat with her sleeve. “You get along to Lin Yue. Find out what it is she’s waiting *for*. I never know what to do till I know that.”`,
          },
        ],
      },
      {
        who: "linyue",
        place: { art: "halls/alchemy_hall_4", name: "The clinic step, very late" },
        wait: "She’s just going in",
        pages: [
          `“I’m just going in,” says Lin Yue, and she moves up. The stone’s warm where she was. Behind the door six people are breathing. She tells you whose is whose, in a whisper, holding up a finger for each. “It’s that you can’t tell, from bed,” she says. “I lie there, and it’s so quiet, and I think, but is it a *good* quiet? So I come out for a moment to hear. And it is. And then I think, yes, but that was a moment ago.”`,
          `“I would go in, though,” she says. “I really would, about the second watch. Only Ruoxi comes by.” It’s all coming out in a rush. “She does such a long round now, Senior Brother! In those boots! I can’t go to bed while she’s out in that, I always wait until I’ve heard her go by safe. And then she comes by *again*.” She’s looking across the yard. “And there’s somebody in the still-room. There’s no light, but I saw a cup shine. I don’t think that Shen Lian’s sleeping. I don’t like to ask. So I sit here where she can see me, so that she’s got somebody.”`,
        ],
        ask: "You put your hand over your eyes. “What?” says Lin Yue. “What have I said? Senior Brother? Are you crying?”",
        answers: [
          {
            label: "Tell her why they’re up.",
            tone: "righteous",
            reply: `You go through it slowly. The window’s because of the step. The boots are because of the step. She’s listening with her mouth a little open. “And I’m on the step because of the *boots*,” says Lin Yue. She lets out a wail, and claps both hands over it, and listens; but it was a good quiet, and it still is. “Nineteen nights! The poor things! We’ll have to *stop* it!” You tell her there’s a chair, and it only takes one. She thinks about that. “Ruoxi would have to say so,” says Lin Yue. “She’d never stop for being asked. Go and tell Ruoxi it’s an order.”`,
          },
          {
            label: "“Would you give up the step for a chair?”",
            tone: "neutral",
            reply: `“To sleep in?” she says, with great suspicion. No, you tell her: it’s one that nobody can sleep in. Somebody has it every night. Whoever it is does the listening, for all six, and the yard, and the boots. “And then the others...” says Lin Yue. She’s feeling her way along it. “They’d know that somebody was. So they could shut their *ears*.” She yawns, so wide that you can count her teeth. It seems to surprise her. “Whose turn would it be? Ruoxi’s good at whose turn it is. Would you ask Ruoxi? She’d do us a list.”`,
          },
          {
            label: "“Nobody’s to be kind till sunrise.”",
            tone: "demon",
            reply: `“Is that a law?” says Lin Yue. It is, you tell her; it’s just come in. You have to explain what it’s for, and by the time you’ve got to the footwarmer she’s stuffed the end of her plait in her mouth and there are tears running down it. “All three of us,” she gets out. A cough comes from behind it. All of her stops at once. It’s a good cough. “But somebody has to hear that,” she says. “Only one, though. You’re right. Will you tell Ruoxi? It’s got to be a proper order, or I’ll cheat.”`,
          },
        ],
      },
      {
        who: "ruoxi",
        place: { art: "halls/grand_gate_3", name: "The guardroom, with a chair in it" },
        wait: "She has written an order",
        pages: [
          {
            by: 2,
            say: [
              `“They told me it was my *boots*,” says Bai Ruoxi. She’s sitting with one of them in her hands, looking down into it, as if it had been informing on her. “I went round nine times because she was up. She was up because I went round nine times. I drew it. It is a circle.” She has drawn it, too. It’s on the back of the night book, with three small people on it, and arrows. “I have been ambushed,” says Ruoxi. “By nobody.”`,
              `She has done the list. It’s ruled in red, for a year ahead, and it’s got four names on it. You look at the fourth. “You are awake as well,” says Bai Ruoxi. “Eleven nights of the nineteen. There is a light. I did not put it in the book.” She has gone rather stiff. “I thought that you would sooner have a turn than a report. If it is wrong I can scratch it out.” You tell her that it isn’t wrong. She breathes out, and blots you.`,
              `“Nobody is to be kind until sunrise,” Bai Ruoxi reads out. She’s copied it on the big board in letters a hand high, just as it was given to her. She has a doubt about it, though. “What if it is an emergency?” Then they may be kind for the length of an emergency, you say. She adds that. She steps back. “It is a hard one,” says Ruoxi. “I will have to flog myself by Thursday.” The corner of her mouth has got away from her.`,
            ],
          },
          {
            by: 1,
            say: [
              `The chair’s in the middle of the guardroom floor. It’s black, and broad in the arm, and it has one short leg. Shen Lian carried it over on her own back, and wouldn’t be helped. She was laughing. She’d gone to bed by the time that you thanked her; you heard her through the door, snoring like a barge. “I sat in it,” says Ruoxi. “I thought about nothing. It threw me on the floor. It is a very good chair.” She walks round it with her hands behind her. “But it must *stand* somewhere. An order is no use without a place.”`,
              `The chair’s in the middle of the guardroom floor. It’s black, and broad in the arm, and it has one short leg. There’s a label on it, in Shen Lian’s writing: *One’s enough.* It’s been underlined twice, with a leech-jar ring for a full stop. “I sat in it,” says Ruoxi. “I thought about nothing. It threw me on the floor. It is a very good chair.” She walks round it with her hands behind her. “But it must *stand* somewhere. An order is no use without a place.”`,
              `The chair’s in the middle of the guardroom floor. It’s black, and broad in the arm, and it has one short leg. Shen Lian has tied her own footwarmer on underneath. She won’t be wanting it, she says; she’s going to be in bed, with her feet on nobody. “I sat in it,” says Ruoxi. “I thought about nothing. It threw me on the floor. It is a very good chair.” She walks round it with her hands behind her. “But it must *stand* somewhere. An order is no use without a place.”`,
            ],
          },
        ],
        ask: "“Where people can see that it is taken,” says Bai Ruoxi. “So they look, and they go to bed. You say where.”",
        answers: [
          {
            label: "“By the sickroom door.”",
            tone: "righteous",
            reply: `She has it on her shoulder before you’ve finished. It goes down on the clinic flags with one leg on a flat stone. “First watch, Healer,” says Ruoxi. “Second, Physician. Third, me.” She’s got it by heart. Lin Yue’s in it already, very upright, holding on to both arms. “I’ve *got* it,” she tells you both. “You can go. Go on, I’m here!” You’re halfway across the yard when Bai Ruoxi stops, and cocks her head. There isn’t one boot to be heard on the whole mountain. “That,” says Ruoxi, “is a good quiet.” And she yawns like a horse.`,
          },
          {
            label: "“Here, by the fire. Door open.”",
            tone: "neutral",
            reply: `“You can see the clinic from here,” says Ruoxi slowly. She tries it, with one eye shut. “And the still-room. And the road.” She puts it down in the doorway, half in the warm and half out, and turns it a finger’s breadth to the left. Lin Yue comes over at a run to have her turn, with a shawl and half a biscuit. She sits. She listens, right across the yard. She holds up six fingers, one by one. “Go to bed, Ruoxi,” says Lin Yue. It’s quite a small voice. Bai Ruoxi salutes it, turns about, and walks into the doorpost, fast asleep.`,
          },
          {
            label: "“Outside my door. First watch is mine.”",
            tone: "demon",
            reply: `“You,” says Ruoxi. She looks at the list, and there’s nothing in it against you. So the chair goes up the hill. It’s an exceedingly hard one. By the second hour you know that the well drips, that somebody in the barracks sings in his sleep, and that there are six people breathing in the clinic, if you hold your own. No lamp’s lit on the step. The still-room’s dark. At the turn of the watch a pair of boots comes up the path, in no hurry, with their owner yawning in them. “I relieve you,” says Bai Ruoxi. “Was it good?” You tell her that it was.`,
          },
        ],
      },
    ],
    mark: {
      at: ["alchemy_hall", "grand_gate", "abode"],
      name: "The Night Chair",
      glyph: "椅",
      look: [
        `A midwife’s chair, black with age, with broad arms and one leg a thumb short. If you nod it tips you out. One person sits up in it every night, and everybody else may go to bed.`,
        {
          by: 3,
          say: [
            `It stands by the sickroom door, with its short leg on a flat stone. The clinic step’s been empty ever since, except for the cat.`,
            `It stands in the guardroom door, half in the warm and half out. You can see the whole yard from it, and they can all see you.`,
            `It stands outside your own door. People look up the hill last thing at night to see that it’s taken.`,
          ],
        },
        {
          by: 2,
          say: [
            `Bai Ruoxi’s drawing is pinned on the back: a circle, three small people, and arrows.`,
            `The list hangs over one arm, ruled in red, for a year ahead. People have begun to ask if they can be on it.`,
            `There’s a board beside it: *NOBODY IS TO BE KIND UNTIL SUNRISE.* In smaller letters: *Except the chair.*`,
          ],
        },
      ],
      seen: [
        { who: ["hanfeng"], line: `Han Feng has the chair. He isn’t on the list; he swapped a jar of plums for it. “I’d be up anyway,” he says. “Now it’s a job.” He’s whittling something, and he hasn’t nodded once.` },
        { who: ["sutang"], line: `Su Tang’s in the chair, with a tray. It’s the most that she’s ever heard in one night, and she’s made a rule that she’ll forget it at sunrise. She has got as far as “Did you KNOW” three times.` },
        { who: ["shenlian"], line: `It’s Shen Lian’s turn. Whoever goes by gets told to sit up straight, or go to bed, or both. She’s got her shoes off. She looks like a queen with a stall.` },
        { who: ["xiuyin"], line: `Xiu Yin’s put her name down for the hour before dawn, that nobody wants. She’s writing out the breathing in the clinic, in six parts. Bed four comes in early.` },
        { who: ["ruoxi", "linyue"], by: [3, 0], line: `Bai Ruoxi goes by on her round. There are four again. She looks at the chair, sees Lin Yue in it with her chin up, and gives her a nod, like one sentry to another.` },
      ],
      art: "An old black midwife's armchair with broad worn arms, a straight back and one leg a little too short, propped on a flat stone in a doorway at night. A folded shawl over one arm, a footwarmer under the seat, half a biscuit on a saucer, a small lamp on the ground beside it, a red-ruled list hanging from a string. Around it a dark quiet courtyard under stars with every window unlit, and a cat asleep on a stone step. No people. Deep blue night, one warm pool of lamplight, very still.",
    },
    ends: [
      "It was found that three women had been sitting up for nineteen nights on one another’s account. A chair was put by the sickroom door, with room in it for one. The Sovereign records that the quiet, afterwards, was a good one.",
      "It was found that three women had been sitting up for nineteen nights on one another’s account. A chair was put in the guardroom door, with room in it for one. General Bai Ruoxi slept until noon, by order of the healer.",
      "It was found that three women had been sitting up for nineteen nights on one another’s account. A chair was put outside the Sovereign’s own door, with room in it for one, and the Sovereign took the first watch.",
    ],
    later: [
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_ti_chair",
          line: `I slept. Eight hours. I woke up and thought that I had been *captured*. *She’s still a little indignant about it.* I went to the squad. I said, “What happened?” They said, “Nothing, General.” It is a very strange feeling. I would like it again.`,
          replies: [
            { say: "And nobody sat on you?", back: `The sparrow came back. It waited on the rail. *She looks at her own shoulder, sidelong.* I was awake, and it could tell. I felt that I had let it down. I stood very still for a while, to be polite. It did not take long.` },
            { say: "Is there an order for it now?", back: `Yes. Page nine, after poets. “If a person is awake, find out who for.” I did not know how to end it. *She frowns over that.* So I just put, “Then sit.” I showed Shen Lian. She said that she had written whole books that were worse.` },
          ],
        },
      },
      {
        who: "shenlian",
        talk: {
          id: "shenlian_ti_chair",
          line: `I’ve lost a night’s takings, child. I used to do a roaring trade in sleeping drops, and it turns out half of my customers were only lying there wondering if somebody was up. Now they look out, see the chair, and roll over. It’s ruin.`,
          replies: [
            { say: "Do you miss your window?", back: `I go and look, now and then. There’s nothing whatever on that step. *She pats her own chest, as if she were settling a cat there.* Best view I ever had. I’ve kept the rings on the sill. I tell the boys that it’s an astronomical instrument.` },
            { say: "You never told her.", back: `She told *me*! She came over with a poultice and said, “You mustn’t sit up for me, I was only sitting up for you.” *Her voice goes, and she covers it with a cough that wouldn’t deceive a child.* I’ve had husbands say less.` },
          ],
        },
      },
      {
        who: "linyue",
        talk: {
          id: "linyue_ti_chair",
          line: `I’ve found out what it is, Senior Brother! It’s that you can put it *down*! At the end of your turn somebody comes, and you say, “All six, and the well’s dripping,” and it isn’t yours any more. I didn’t know you could do that with things.`,
          replies: [
            { say: "And then you sleep?", back: `Like a log! I’m told that I snore! *She’s radiant about it.* Old Fu in bed two says that he heard me through the wall, and he thought, well, if SHE’S asleep there can’t be much the matter with me. He went home on Friday.` },
            { say: "Does anybody cheat?", back: `I did, once. I came out on the step at third watch. And it was Ruoxi’s turn, and she didn’t say a word, she only pointed at the board. *She goes pink.* So I went back in. But she’d seen that I’d no slippers on. They were by my bed in the morning, warm.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the other queue */
  {
    id: "tie_goose_queue",
    title: "The Boy Who’s Next",
    hook: "One of the juniors has been queueing for eleven days",
    cast: ["ruoxi", "sutang", "huaqian"],
    from: { made: "ruoxi" },
    steps: [
      {
        who: "ruoxi",
        place: { art: "halls/grand_gate_3", name: "Under the Big Goose" },
        wait: "A boy won’t leave the goose’s queue",
        pages: [
          `There’s a board at the foot of the gate stair, in Bai Ruoxi’s lettering. *AFRAID OF THE WALL? LEAN ON THE GOOSE. ONE AT A TIME.* It was meant for one or two. This morning there are thirty-four juniors on the stair, and a smell of buns; and over their heads the Big Goose hangs from her beams, with her kind face, and a small girl with both arms round her. “Time,” says Ruoxi. The girl lets go, breathes out, and marches up on to the wall like an old campaigner. “It works,” Ruoxi tells you. “I do not know why. She is only *wood*.” She pats the wood.`,
          `Then she gets you behind the door. “That one. With the ears.” He’s twelve or so, and he’s next. The goose comes free. He bows to the girl behind him, gives up his place, and goes all the way down to the end. “Gan,” says Ruoxi. “Eleven days. Dawn, until I shut the gate. He has never once leaned.” She moved him up to the front, and he said, “No, thank you, General.” She told him there was no shame in it, and he said that he knew. “So I said, what do you *want*? And he went red. He asked if he might please go on queueing.”`,
        ],
        ask: "“He is so afraid that he cannot even be afraid in the right place,” says Bai Ruoxi. “I could carry him up there. It is four strides. Is that wrong?”",
        answers: [
          {
            label: "“Yes. What does he do all day?”",
            tone: "righteous",
            reply: `“He stands,” says Ruoxi. “He talks to the one in front. When there is a new one in front, he talks to that.” You can see her begin to hear it. “He has a bun. He has two. I do not know what he does with two.” She glares through the crack of the door at the back of a small neck. “Su Tang sells them. She has a hatch at the bottom of the stair. She knows what everybody has for lunch, and who they are cross with. You go to Su Tang. I will stand here, and look as if I had not noticed anything.”`,
          },
          {
            label: "“Four strides, and he’d never come back.”",
            tone: "neutral",
            reply: `“No,” says Ruoxi. “They would not, would they.” She has been carried up to things herself. She uncrosses her arms. “Not You was like that. He would not get in the water. Six went in, and he stood there on the edge and shouted at them. I thought it was fear. It was that nobody had *asked* him.” She thinks. “I have asked this one. He was very polite.” She jerks her chin towards the smell of buns. “Su Tang has the hatch. Nobody can be polite to Su Tang for eleven days. Go and see what she has got out of him.”`,
          },
          {
            label: "“I’ll queue. I’ll stand behind him.”",
            tone: "demon",
            reply: `You do. The whole stair goes rigid. “Morning,” says the boy with the ears. He tells you it’s about an hour from here, and that the third step’s the warm one. He’s got five sisters. He offers you half of a bun. When you reach the front he bows, and says “After you, sir,” and there you are, nose to nose with a goose. You lean. It’s surprisingly good. “*Well?*” hisses Ruoxi through the door. You tell her he isn’t afraid of anything that you could see. “Then what is it for?” says Ruoxi. “Ask Su Tang. She has the bun hatch. He goes there every noon.”`,
          },
        ],
      },
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_4", name: "The bun hatch, foot of the gate stair" },
        wait: "He buys two buns from her, every noon",
        pages: [
          `“Two,” says Su Tang, before you’ve opened your mouth. “One plain, one red bean. Eleven days! He eats the plain one.” She’s doing splendid business down here, and she’s a bit pink about it. “It’s a long queue, they get hungry! And I may have said...” She begins to put the buns in order of size. “I may have told one or two people that if you lean on her long enough she’ll tell you something. The goose. In your EAR.” So that’s where the thirty-four came from. “Don’t tell Ruoxi! She thinks it’s MORALE!”`,
          `“But I never said it to Gan,” she says. “I can’t get hold of him, Sect Master! I’ve had three goes, and all I’ve got is five sisters, and that he likes the smell of rope. Me! THREE GOES!” She hangs right out over the hatch, and lowers her voice. “It’s the red bean one I lie awake over. He doesn’t eat it. He doesn’t take it home. He puts it up his sleeve, and he goes up to the front with it, and when he comes back down it’s gone. I’ve been through the BINS.”`,
        ],
        ask: "“And there’s nobody up there!” says Su Tang. “There’s only the goose, and then it’s just beams. Who’d live in a lot of BEAMS?” Then she hears what she’s said.",
        answers: [
          {
            label: "“I can think of one person.”",
            tone: "neutral",
            reply: `“Hua Qian!” whispers Su Tang. Both her hands are over her mouth. “She’s not been to supper since the new moon! I thought she was off somewhere being mysterious! And she’s been up THERE? On one BUN?” She’s filling a basket already: four red bean, a boiled egg, a flask, a clean hanky. “You go up and see her. I can’t, I’d scream. Ask her if they’ve been too sweet.” She sees your face. “I want to KNOW! It’s eleven days of somebody eating my buns, and I’ve not had one single word back!”`,
          },
          {
            label: "“Shh. Not a word to anybody.”",
            tone: "righteous",
            reply: `You see it go down like a fishbone. “Not even...” “No.” “Not if I don’t say a NAME?” She takes hold of the counter. “All right,” says Su Tang. She’s watering at the eyes. “It’s Hua Qian. It’s got to be. She’s had no supper since the new moon, and I put it down to her being mysterious.” She gives you four more, hot, in a cloth. “You go up there, and you ask Hua Qian what she’s playing at. And then come back and don’t tell me. No! Tell me. No. Oh, just GO.”`,
          },
          {
            label: "“I’ll send Hua Qian the bill.”",
            tone: "demon",
            reply: `“You think it’s HER?” says Su Tang. She counts back on her fingers to the last time anybody saw Hua Qian at supper, and runs out of hands. “It’s paid for, though! He pays! Out of his own pocket! He gets a copper a day for sweeping, and he’s been giving it to me for her BUN.” She has taken eleven coppers out of the box, one after another, and she’s put them in your palm and shut it. “I can’t have that. You get up there, Sect Master. You ask Hua Qian if she’s any idea who’s been feeding her.”`,
          },
        ],
      },
      {
        who: "huaqian",
        place: { art: "halls/grand_gate_4", name: "The beams, above the goose" },
        wait: "She’s in the rafters. She has been for days",
        pages: [
          {
            by: 1,
            say: [
              `You go up by the ropes, past the goose’s ear. “Left foot,” says Hua Qian. “Not that one. That one’s rotten.” She’s lying along the top beam with her chin on her arms. There’s a blanket. There’s a row of paper bun cases, smoothed out flat, with a brick on top.\n\nYou put the basket down between you. She takes out the egg, listens to it, and puts it in her pocket. “They’re not too sweet,” she says, before you’ve asked. “She talks loud.” Then she says, “Came for one night. To see the knots held. Then he turned up.”`,
              `You go up by the ropes, past the goose’s ear. “Left foot,” says Hua Qian. “Not that one. That one’s rotten.” She’s lying along the top beam with her chin on her arms. There’s a blanket. There’s a row of paper bun cases, smoothed out flat, with a brick on top.\n\nYou unwrap the four hot ones. She looks at them, and then at the hatch far below, where somebody’s busily not looking up. “She’s guessed,” says Hua Qian. “She’s got her apron in her mouth.” She takes a bun. “Came for one night. To see the knots held. Then he turned up.”`,
              `You go up by the ropes, past the goose’s ear. “Left foot,” says Hua Qian. “Not that one. That one’s rotten.” She’s lying along the top beam with her chin on her arms. There’s a blanket. There’s a row of paper bun cases, smoothed out flat, with a brick on top.\n\nYou count eleven coppers out on the beam in front of her. She puts one finger on them. “What’s that for?” Buns, you say. She doesn’t follow, and you leave it there for now. “Came for one night,” says Hua Qian. “To see the knots held. Then he turned up.”`,
            ],
          },
          `She points with her chin. There’s a gap in the planking, and you can see straight down past the goose’s beak to the bottom of the stair, and a pair of ears. “He’s scared,” says Hua Qian. “Eleven days. Can’t lean on a wooden bird. Can’t go home. Somebody had to stay with him.” She’s never said a word to him. She hasn’t slept in a bed since the new moon. “I drop a bit of straw now and then. So he knows. And he leaves a bun on her head. It’s for the goose. I’ve been eating it. I didn’t want him to find out that she doesn’t.”`,
        ],
        ask: "Far down, the boy’s got to the front. He looks up at the gap. He can’t see in. He bows to somebody, and goes round to the end again. “You see?” says Hua Qian. “I can’t leave him.”",
        answers: [
          {
            label: "“He thinks you can’t get down.”",
            tone: "righteous",
            reply: `She doesn’t say anything. A piece of straw goes round and round in her fingers. “I’ve been over walls with sixty men on them,” says Hua Qian. “Nobody saw me. He’d been here one morning.” She looks at the bun cases. You can see her count them. “He thinks I’m *stuck*,” she says. “He’s been standing there so I’d not be by myself.” Something small and rusty comes out of her nose. Then it stops. “If I go down, he’ll go,” says Hua Qian. “That’s the end of it, then.” She isn’t looking at you. “Tell Ruoxi. It’s her stair. Tell her I’ll come. In a bit.”`,
          },
          {
            label: "“Did you ever think of asking him?”",
            tone: "neutral",
            reply: `“You don’t *ask*,” says Hua Qian. “It’s a watch.” But she’s frowning at the gap. She’s still got today’s bun by her. She holds it over the hole, thinks, and lets go. It’s a long way. It lands in his hands as if they’d been practising. He looks at the bun. He looks up. “IS IT THE BUNS?” shouts a cracked voice from the bottom of the stair. “DON’T YOU LIKE RED BEAN? ARE YOU STUCK, MISS?” She’s gone pink all the way to the collar. “Go and tell Ruoxi,” Hua Qian says to you. “Quick. Tell her neither of us is scared. She’ll need to sit down.”`,
          },
          {
            label: "“That bun’s been for you, you fool.”",
            tone: "demon",
            reply: `“For the goose,” says Hua Qian. She waits. She’s very quick with most things. “With red bean in it,” she says, more slowly. “She’s got no... no. She wouldn’t mind what was in it.” She takes the brick off the bun cases, and turns up the top one. There’s writing inside. She’d thought it was from the shop. *Don’t look down*, it says. *I’m still here. G.* She goes through all eleven. It takes her until the lamps are lit. “Tell Ruoxi,” says Hua Qian. “Say there was somebody stuck. He got her down.” And she puts one foot, the left one, on the rope.`,
          },
        ],
      },
      {
        who: "ruoxi",
        place: { art: "halls/grand_gate_3", name: "The gate stair, before dawn" },
        wait: "She has a blank board, and no order",
        pages: [
          {
            by: 2,
            say: [
              `“He is not afraid,” says Bai Ruoxi. She’s sitting on the bottom step. “I asked him if he had been up on the wall. He said, ‘Every night, General.’ To see if there was a way over to the beam from the other side. In the dark. In his *socks*.” She swallows. “And she has come down by the drainpipe, and told me that she was guarding him. And he says that he was guarding her. I have been guarding the two of them. From *each other*.”`,
              `“I sat down,” says Bai Ruoxi. “You said that I would.” She’s on the bottom step with her glaive across her knees. “She came out of the roof like a spider. He gave her a bun. He said, ‘There, that wasn’t so bad, was it, miss?’ To *her*. She has killed people with a spoon.” Ruoxi’s jaw is working. “And she said, ‘No.’ She let him take her hand for the last three steps. She said it was so that he would not trip.”`,
              `“He has made a report,” says Bai Ruoxi. She’s on the bottom step, and she’s got it in her hand. It’s written on a bun case. *Lady in roof. Brought down safe. She was very brave.* “I asked Hua Qian if she would care to add to that. She read it. She said, ‘It’s accurate.’ And she *signed*.” Ruoxi folds it up along the creases, and puts it in the inside pocket, the last of the seven. “I have had dispatches from generals,” she says, “that I thought less of.”`,
            ],
          },
          `“So I told them,” says Ruoxi. “Nobody is stuck. You may stop queueing.” She stares straight ahead of her. “You should have seen their faces. *Both* of them. He has five sisters. He says at home there is always a queue, for the tub, for the pot, and that is where you talk. And here it is all *do this* and *go there*. He could not find anywhere that people just stood.” She rubs her nose. “Then Su Tang came and shouted that the goose does not speak, and that it was all her fault, and burst into tears, and gave everybody a bun. It has been a very long night. I want it put on a *board*.”`,
        ],
        ask: "She has one ready, and a pot of red. “A second queue. Next to the first. It does not go anywhere,” says Bai Ruoxi. “But an order has to be for something. What do I put?”",
        answers: [
          {
            label: "“‘Standing about. All welcome.’”",
            tone: "righteous",
            reply: `“All,” says Ruoxi. She paints it. She leaves twice as much room for that word as it needs. By the time it’s dry there’s a person under it, with ears, and Hua Qian’s behind him, with her arms folded, looking at nothing. Neither says a word. They’re perfectly happy. You’ve a treaty at nine. Bai Ruoxi has an inspection. “I ought to see if it works,” she says gruffly. She goes round to the end, squares her shoulders, and stands about. It’s the first time she’s ever done it. “What happens now?” she asks you out of the corner of her mouth. You move up.`,
          },
          {
            label: "“‘Queue here for nothing.’”",
            tone: "neutral",
            reply: `She says that it’ll never be obeyed. She paints it all the same, very square, and nails it up opposite the other one, and the three of you withdraw behind the door to watch. The first is a carter. He reads it, puts down his load, and gets in line. “What’s it for?” says the next man. “Nothing,” says the carter. “Oh, good,” says the man. In a quarter of an hour it’s out past the bridge. “They *understand* it,” says Bai Ruoxi. She’s quite shaken. Beside her a hand comes down out of the dark, with a bun in it. “Told you,” says a beam.`,
          },
          {
            label: "“‘By order.’ That’s all.”",
            tone: "demon",
            reply: `“By order of *what*?” says Ruoxi; and then you see her get it, and that terrible grin begins. She paints it four feet wide. BY ORDER, with an arrow to a bare bit of stair. At dawn there are two people under it, a boy with ears, and Hua Qian. By second bell it’s nineteen. The Law Elder comes along at noon and wants to know what it’s in aid of. Nobody can tell him. He goes and stands at the end, to be on the safe side. He’s there until supper. “I had a very interesting talk,” says the Law Elder, “with a boy who has five sisters.”`,
          },
        ],
      },
    ],
    mark: {
      at: "grand_gate",
      name: "The Other Queue",
      glyph: "隊",
      look: [
        `On the left of the gate stair is the queue for the Big Goose. On the right there’s another one, which isn’t for anything. It has its own board, and a strip of worn stone, and it’s generally the longer.`,
        {
          by: 3,
          say: [
            `STANDING ABOUT, says the board, in red. ALL WELCOME. The ALL is twice as big as the rest.`,
            `QUEUE HERE FOR NOTHING, says the board. Travellers have been known to come out of their way.`,
            `BY ORDER, says the board, four feet wide, with an arrow. No one has ever asked whose.`,
          ],
        },
        {
          by: 1,
          say: [
            `There’s a basket on a cord, up to the beams. It goes up with a red bean bun in it, and comes down with an opinion: *Too sweet. Good.*`,
            `Su Tang’s hatch does buns for both. There’s one each day that she won’t sell, and won’t say who it’s for. It nearly kills her.`,
            `Eleven coppers are nailed in a row along the edge of the hatch. They’re Gan’s. He’s in credit until he’s an old man.`,
          ],
        },
      ],
      seen: [
        { who: ["huaqian"], line: `Hua Qian’s fourth from the front. When it’s her turn she steps out, walks round, and joins the end. “Went well,” she says to the man there.` },
        { who: ["ruoxi", "luchen"], line: `Lu Chen’s been in the other queue since breakfast. He’s got as far as the front twice, and cheered. “What do we GET?” he asks the woman behind him; and when she’s told him, he cheers again.` },
        { who: ["shenlian"], line: `Shen Lian’s got a patient in the queue. It was on his prescription: *Stand there, twice a day, and complain to whoever’s next.* She’s come down to see if he’s taking it properly.` },
        { who: ["qingxue"], line: `Su Qingxue has asked how the queue is ordered. By who came first, she’s told. “And if one has come for nothing?” She thinks it over, and goes and stands at the back, with an expression of careful enjoyment.` },
        { who: ["huaqian"], by: [2, 2], line: `There’s a row of bun cases pinned up along the lowest beam, where you’d have to be hanging by your knees to read them. Hua Qian’s hanging by her knees. She’s on the ninth.` },
      ],
      art: "The foot of a stone stair inside a mountain gatehouse at early morning, a huge kind-faced wooden goose hanging from the beams above. Two painted boards face each other: one beside a worn track that leads up to the goose, one beside a second worn track of polished flagstones that ends at a blank stretch of wall. A small wooden bun hatch with steam coming out, a basket on a cord hanging from the rafters, a few flattened paper bun cases. No people. Fresh gold light through the open gate, gently absurd.",
    },
    ends: [
      "General Bai Ruoxi opened a second queue at the Mountain Gate, for standing about in. It leads nowhere. She tried it herself that morning, with the Sovereign, and was late for inspection for the first time in her life.",
      "General Bai Ruoxi opened a second queue at the Mountain Gate, for nothing, and it said so. It was out past the bridge in a quarter of an hour. The idea had come from a boy named Gan, who’d been feeding someone in the roof.",
      "General Bai Ruoxi opened a second queue at the Mountain Gate, by order. The Law Elder stood in it from noon until supper to be on the safe side. He has since asked whether it will be open on rest days.",
    ],
    later: [
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_ti_queue",
          line: `I stood in the queue again. In my own time. A woman told me about her roof. All of it, every tile. Nobody was *attacking* the roof. I kept waiting for that part. It was only a roof that she liked.`,
          replies: [
            { say: "What did you tell her?", back: `I said that I had a goose. She said, “That one?” I said, “Yes.” She said that it had a kind face. *She has to look away at the wall.* I had written “kind” on the plan. With an arrow. She could not have known.` },
            { say: "And Gan?", back: `He is on the wall watch. He asked for it. He takes the end that nobody likes, where it is ninety feet, and he *chats*. *She shakes her head.* The rest used to be done in ten minutes. Now I have to go and fetch them down for supper.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_ti_queue",
          line: `I stood on a box and I told the lot of them that the goose can’t talk! Thirty-four people! And this tiny girl put her hand up, and she said, “She did to me, though.” What do you DO with that, Sect Master? I gave her a bun.`,
          replies: [
            { say: "What did the goose tell her?", back: `She wouldn’t say! It was PRIVATE! I’ve been and leaned on that bird for twenty minutes, after dark, and all I got was a splinter! *She holds up the finger.* I did feel better, mind. I felt a lot better. Don’t you say a word.` },
            { say: "Were they too sweet?", back: `She came down! To the hatch! In the daytime, by the FLOOR! And she stood there, and she said, “Too sweet. Don’t change it.” *She’s hugging herself.* Eleven days I’d waited for that. I’m having it done over the door.` },
          ],
        },
      },
      {
        who: "huaqian",
        talk: {
          id: "huaqian_ti_queue",
          line: `Gan asked what I do. I said, I sit in high places. Keep an eye on people. He said, “So do I.” Then he said it’s easier with two. *A pause.* I’ve worked by myself for eighteen years. Nobody mentioned that it was easier.`,
          replies: [
            { say: "Do you still sleep up there?", back: `No. Got a bed. *She thinks it over fairly.* I left the blanket. In case somebody else gets stuck. And I told him which plank’s rotten. He’d known since the second day. He’d been worried about my left foot.` },
            { say: "Does he still bring you a bun?", back: `Every noon. I bring him one. So they’re the same bun. We swap. *Something’s going on at one side of her mouth.* It’s stupid. Neither of us is going to be the one who says so.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the sugar stable */
  {
    id: "tie_false_sugar",
    title: "Four Legs Each",
    hook: "Someone in town sells sugar animals, and they’re better than Lin Yue’s",
    cast: ["linyue", "zhaolinyu", "hanfeng"],
    from: { made: "linyue" },
    steps: [
      {
        who: "linyue",
        place: { art: "halls/alchemy_hall_3", name: "The clinic, by the Sugar Cabinet" },
        wait: "Someone else is making her animals",
        pages: [
          `There are two sugar pigs on the dispensary table. One’s Lin Yue’s. It has five legs, and a look of surprise. The other came off a tray in Fourth Lane, for two coppers, and it’s the finest pig you ever saw: four small neat trotters, a curl to the tail, and it’s plainly just about to sneeze. “It’s got EYELASHES,” says Lin Yue. She has her chin on the table, so as to be level with it. “One of the boys brought it in to show me. He was ever so kind about it.”`,
          `“I don’t mind, Senior Brother,” she says. “I do mind, a bit, about the trotters.” She turns hers round, so that it needn’t look at the other. “It’s Ping, in the end cot. Her arm’s set crooked, and I’ve got to do it again, and she won’t let me near her. She wants a sugar one first. She says a proper one. I told her that they’re for afterwards, for when you’ve been brave. It’s the rule. It was *their* rule! And she said, ‘But it’s NOW that I’m frightened.’” Lin Yue has sugar on her sleeve, and she’s picking it off. “I hadn’t got anything to say to that.”`,
        ],
        ask: "“I’d like to know how he does the legs,” says Lin Yue. “And I’d like to know what he thinks they’re for. Do you suppose that he’d tell us?”",
        answers: [
          {
            label: "“If he’s kind to pigs, he will.”",
            tone: "righteous",
            reply: `“He is, isn’t he?” says Lin Yue. “You couldn’t do that nose if you weren’t.” She wraps the strange pig up in lint, with only its face out, and gives it to you to carry. “Nobody in Fourth Lane will say who it is. They only say he doesn’t like it talked about. But Zhao Linyu knows everyone who’s ever sold anything! She once told me what my shoes had cost, and who’d had them first. Would you ask Zhao Linyu? And you’ll keep him out of the sun, won’t you?”`,
          },
          {
            label: "“I like the one with five.”",
            tone: "neutral",
            reply: `“You’re only saying that.” But she’s pleased, and she moves it an inch nearer to you. “He came out that way. I’d thought he was finished, and then there was a bit left over.” She thinks about the end cot, and it all goes out of her face again. “Ping doesn’t want one that’s come out any way. She wants one that knows what it’s *doing*.” She hands you the other pig, done up in lint. “Zhao Linyu will know who makes them. She knows about everything with a price on. Do ask her. She doesn’t frighten me nearly so much when it’s you.”`,
          },
          {
            label: "Bite the rival pig’s head off.",
            tone: "demon",
            reply: `“You’ve KILLED him!” cries Lin Yue. All six beds sit up. You chew. It’s good malt, properly boiled. There’s a pinch of salt in it, too, such as nobody would put in for children; it’s how you’d make it for a man on a long march. “Is it nice?” she says in spite of herself. She tries an ear, and shuts her eyes. “Oh, bother,” says Lin Yue. “It’s *much* nicer.” She wraps up what’s left of the pig, as evidence. “Zhao Linyu will know who it is. She can tell you who made a thing from the crumbs. Take her the crumbs, Senior Brother.”`,
          },
        ],
      },
      {
        who: "zhaolinyu",
        place: { art: "realmplaces/jade_merchant_city_golden_ledger", name: "The Golden Vault, the valuations counter" },
        wait: "She knows everyone who sells anything",
        pages: [
          `“Not you as well,” says Zhao Linyu. She has eleven of them lined up on green velvet, each with a ticket on its toe. “I bought the whole tray. I’ve had my glass on them since Tuesday. There’s no seam, so it’s not a mould. It’s none of the nine confectioners, I’ve had them all in, and two of them cried.” *Click.* “And he’s a lunatic, Sect Master! Two coppers! There’s three coppers’ worth of malt in that goat! He loses one on every single animal; and there’s a queue, so he’s losing it FASTER!”`,
          `She’s written to him, naturally. She offered a stall in nine cities, and his name on the tin. The boy with the tray brought her letter back, with *Respectfully, get stuffed* on the bottom of it, in very decent spelling. “Nobody’s refused me so nicely in months,” says Zhao Linyu. “I’ve pinned it up. But that isn’t what’s been keeping me awake. Look along the row. Go on, take the glass. The goat. The cat. The *duck*, Sect Master.” You look. You go along it twice. “They’ve got withers,” says Zhao Linyu. “Every one. They’re horses. He’s just put a pig on top.”`,
        ],
        ask: "She sits back on her stool, with the glass pushed up into her hair. “I can price the malt,” she says. “I can’t price that. Who do you know that can’t make anything but a horse?”",
        answers: [
          {
            label: "Look at the knot on the tray.",
            tone: "neutral",
            reply: `“I’d thought that was just a knot,” says Zhao Linyu. You’ve seen it before, though. It’s on every tent rope behind the barracks, on the kit of any recruit who’s been taught by one man. It’s a picket hitch; you’d use it to tie up something large that you didn’t want to hurt. “Oh,” she says. “Oh, it’s not. It’s *Han Feng*? With those HANDS?” She’s taken all the tickets off the animals before she knows that she’s doing it. “Go and see him. Don’t say I’m out by nine cities. Say...” *Click.* “Say that the duck’s perfect.”`,
          },
          {
            label: "“Somebody who used to have some.”",
            tone: "righteous",
            reply: `She doesn’t click. She picks up the goat by its stick, and tilts it until the light comes through, and there it is, underneath: long in the leg, with its ears forward. “My father had a clerk who’d been at sea,” says Zhao Linyu. “If you asked him to draw you a tree it had a keel.” She sets it down. She’s thinking. “That tray comes in on *your* bread cart, before light. And it’s tied up with a cavalry hitch. Bai Zhan says there’s one man left who still teaches it.” It’s Han Feng. “You’d better go by yourself,” she says. “I’d only make him an offer.”`,
          },
          {
            label: "“Sell me the letter.”",
            tone: "demon",
            reply: `“It’s not for sale,” she says. “It’s one of my favourites.” But she takes it down for you to look at. *Respectfully, get stuffed.* You know that hand. You’ve seen it on the punishment roll. “That’s *Han Feng*,” you say, and the abacus goes off like a dropped tray. “The Captain? He’s got thumbs like doorstops! He mended my shutter, and I had to buy another WALL!” She’s putting the letter back exactly where it was. “You’ll have to go and see him,” says Zhao Linyu. “Find out what a man *wants*, who sells at two. I shan’t sleep.”`,
          },
        ],
      },
      {
        who: "hanfeng",
        place: { art: "halls/martial_arena_3", name: "The shed behind the arena, before light" },
        wait: "He can’t make anything but a horse",
        pages: [
          {
            by: 1,
            say: [
              `The shed’s full of steam. In the middle of it there’s a very large man with a very small straw in his mouth, going cross-eyed. He’s blowing a duck. He sees you, and the duck gets a bit bigger than a duck ought to, and pops. “It’s for the rust,” says Han Feng, with sugar in his beard. “It’s a sort of a varnish.” You put the string from the tray down on the bench, with the hitch still in it. He looks at that. “I *told* that lad to cut it,” says Han Feng. “Well. You’d best shut the door, kid. They go cloudy in a draught.”`,
              `The shed’s full of steam. In the middle of it there’s a very large man with a very small straw in his mouth, going cross-eyed. He’s blowing a duck. He sees you, and the duck gets a bit bigger than a duck ought to, and pops. “It’s for the rust,” says Han Feng, with sugar in his beard. “It’s a sort of a varnish.” You say that the duck had lovely withers. There’s a silence, with a pot bubbling in it. “You can see that?” says Han Feng. “I thought I’d got it to look like a duck.” He seems more upset by this than by being caught. “Shut the door, kid. They go cloudy in a draught.”`,
              `The shed’s full of steam. In the middle of it there’s a very large man with a very small straw in his mouth, going cross-eyed. He’s blowing a duck. He sees you, and the duck gets a bit bigger than a duck ought to, and pops. “It’s for the rust,” says Han Feng, with sugar in his beard. “It’s a sort of a varnish.” “‘Respectfully,’” you say. He goes red from the neck up. “She’d put a *ribbon* on it,” says Han Feng. “The letter. You can’t just say get stuffed to a ribbon.” He looks at the ceiling. “Shut the door, kid. They go cloudy in a draught.”`,
            ],
          },
          `It was the knee. She’d strapped it up for him, and she’d said he’d been very good, and given him one out of the cabinet. “It had *six legs*, kid,” says Han Feng. “I couldn’t sleep. Poor little sod. How’s he meant to trot?” So he’d had a go at one himself. It turned out that there was only the one thing his hands knew the shape of. He had the horse lines, his first years in the Guard. He takes a cloth off the back shelf, and there’s no pig on top of these. They’re standing shoulder to shoulder, amber, thirty-one of them. “That’s Soot,” he says. “That’s Left Boot. That’s Madam. She bit.” He doesn’t say where they are now.`,
        ],
        ask: "“I can’t take ’em up to a sickroom,” says Han Feng. “I’ve done sickrooms. And she’d be *nice* about it.” He puts the cloth straight. “What’s she want, anyhow? Does she want me to stop?”",
        answers: [
          {
            label: "“There’s a girl who’s frightened now.”",
            tone: "righteous",
            reply: `You tell him about Ping, and the arm, and before and after. He hears it out with his big hands hanging. Then he goes along the shelf. He passes over Soot. He stops at one with a white foot, and lifts it down by the stick. “Left Boot,” says Han Feng. “Scared of everything, he was. Bridges. Hats. He’d stand there shaking like a wet dog; and then he’d go over.” He wraps it up himself. “Give him to Lin Yue. Tell her it’s a loan. Tell the kid he won’t mind if she squeezes.”`,
          },
          {
            label: "“She wants to know how you do legs.”",
            tone: "neutral",
            reply: `“Do ’em *first*,” says Han Feng. “That’s all it is! You pull your four legs, and then you’ve only to work out what’s standing on them!” He shows you. He shows you twice, with your sleeve stuck to his hand, and there’s a horse at the end of it. He goes a bit quiet, and turns it round by the stick to face you. “This one’s nobody yet,” he says. “She can have him. You take it to Lin Yue, and tell her about the legs. Don’t say who. Say it was some old fool in a shed.”`,
          },
          {
            label: "Take Madam. “I need one that bites.”",
            tone: "demon",
            reply: `“Oi. Put her *down*. She doesn’t go to just any...” He’s got as far as that with his arm out. Then you tell him about the end cot, and what’s to be done in there before noon, and he lets it drop. “She had a general’s hat, once,” says Han Feng. “In the middle of a review. Ate it. Looked him in the eye.” He goes round you, and dusts off her nose with his little finger. “All right. She’s the one I’d want. You take her up to Lin Yue. And tell the kid to keep her fingers flat. She’ll know what it means when she sees the ears.”`,
          },
        ],
      },
      {
        who: "linyue",
        place: { art: "halls/alchemy_hall_3", name: "The clinic, that evening" },
        wait: "You can show her how the legs go",
        pages: [
          {
            by: 2,
            say: [
              `It’s done. It’s straight. Ping’s asleep with her new splint on top of the blanket, and Lin Yue’s on the floor beside the cot with her legs stuck out in front of her. “I gave her Left Boot,” she says, “and I told her about the bridges. And she looked at him, and said, ‘He’s shaking.’ It was *her* hand, Senior Brother, it was only that she was holding the stick. She said to him, ‘It’s all right. We’ll go over on three.’” Lin Yue wipes her eyes on her knee. “And she counted. *She* counted. All I had to do was pull.”`,
              `It’s done. It’s straight. Ping’s asleep with her new splint on top of the blanket, and Lin Yue’s on the floor beside the cot with her legs stuck out in front of her. “I told her that he hadn’t got a name yet,” she says. “I said, someone would have to think of one, and quickly. And I pulled. And she yelled, ‘THUNDERBUM!’” She’s laughing, and it’s mostly the other thing. “They all want him now. They keep on asking me, is Thunderbum free? And I did the legs first, Senior Brother. Look. *Four*. I’ve been counting them all afternoon.”`,
              `It’s done. It’s straight. Ping’s asleep with her new splint on top of the blanket, and Lin Yue’s on the floor beside the cot with her legs stuck out in front of her. “I said, keep your fingers flat, she bites,” she tells you. “And Ping took one look at those ears, and she sat up. She didn’t so much as glance at me. She was watching *Madam*. I pulled, and she shouted, ‘She’s got the DOCTOR!’” Lin Yue shows you her thumb. There’s a small, neat, sticky ring of tooth marks on it. “It wasn’t the horse,” she says with admiration.`,
            ],
          },
          `She has it in her hand; it’s lost an ear, and it’s otherwise sound. “She gave it back,” says Lin Yue. “I’d said she could eat it. And she looked at me as if I were mad. She said, ‘It isn’t for *having*. It’s for the next one.’” She’s cleared out the bottom shelf of the cabinet. It used to be lint. “I only ever had something for afterwards. I never thought about before.” Then she takes you by the elbow and turns you to the window. It’s raining. There’s an extremely large man out there with a covered tray inside his coat, taking a close interest in the gutter. “He’s been mending that since noon,” whispers Lin Yue.`,
        ],
        ask: "“He won’t come in,” she says. “I waved. He dropped the hammer. What would make him, Senior Brother?”",
        answers: [
          {
            label: "“Ask him to teach you horses.”",
            tone: "righteous",
            reply: `She opens the window and asks. She says that she’s got the legs now, but hers have all turned out like dogs. “It’s the *withers*,” says Han Feng, stung; and he’s got one knee over the sill, the bad one, before he’s thought. By suppertime there are thirty horses along the bottom shelf, in his order, and he’s on a stool made for a child of five, breathing down a straw. “Slow,” he’s telling Lin Yue. “Like you’re trying not to wake him.” All the beds have turned round to see. He hasn’t noticed yet where he is. No one’s going to tell him.`,
          },
          {
            label: "“HELP! There’s a horse down!”",
            tone: "demon",
            reply: `The door hits the wall. “Where?” says Han Feng, with rain running off his nose. Six beds look at him. Lin Yue holds up a small sugar horse with one ear gone. He looks at you, and you’ll be hearing about this. But he’s got the thing on his palm already. “That’s nothing,” he says. “That’s a warm knife and a bit of patience. Who’s been riding her?” A splinted arm goes up out of the end cot. “You did all right,” says Han Feng to it gruffly. Then he sits down on the bed, since his knees have gone.`,
          },
          {
            label: "Open the window. Hold out your arms.",
            tone: "neutral",
            reply: `“Pass them in, then,” you say. He looks at the rain, and the gutter, and you. And he does. They come in over the sill by their sticks, one after another, and Lin Yue stands them along the shelf, and Han Feng tells you each name as it goes by. “And who’s that?” says a voice from the third bed. “That’s Radish,” says Han Feng through the window. “He used to lean on people.” “Why?” “Couldn’t tell you, son. He liked it.” He stays out there in the wet, with his elbows on the sill, till they’re all asleep. The next day he comes in by the door.`,
          },
        ],
      },
    ],
    mark: {
      at: "alchemy_hall",
      name: "The Sugar Stable",
      glyph: "馬",
      look: [
        `The bottom shelf of the Sugar Cabinet, where the lint used to be. It has thirty-one stalls, made out of splints, with a sugar horse in each. The ones upstairs are for having been brave. These are for before. You hold one by the stick, and you give it back.`,
        {
          by: 2,
          say: [
            `Left Boot’s wanted most. He’s been over a good many bridges by now, and his white foot’s been licked, though only by accident.`,
            `A thirty-second stall’s been added on the end. THUNDERBUM, it says on the door, in crooked chalk. A matron has rubbed it out twice, and it’s come back.`,
            `Madam has a stall to herself, and a notice: *Fingers flat.* Somebody’s been and put a very small hat in with her. It’s got a bite out of it.`,
          ],
        },
        `The ears get broken. A large man comes on Fridays with a warm knife.`,
      ],
      seen: [
        { who: ["zhaolinyu"], line: `Zhao Linyu is on her knees with her glass, looking at stall nine. “Not for sale,” she tells a man behind her, who hasn’t asked. She sounds immensely satisfied. “None of them. There’s no price on it at all.”` },
        { who: ["luchen"], line: `Lu Chen’s having a tooth out. He’s got a horse in each fist, and he’s neighing. Out in the yard they think that it’s gone very well.` },
        { who: ["ruoxi"], line: `Bai Ruoxi has a splinter. She’s been told that she may have any one she likes. She walks up and down the stalls with her hand behind her back, as she would for a real one, and stops, and bows to it.` },
        { who: ["hanfeng", "linyue"], by: [3, 0], line: `Lin Yue’s made a horse. It’s really a horse. She’s counted the legs three times. “What’s he called?” says Han Feng, and she looks at him, and goes scarlet. “Captain,” she says.` },
        { who: ["qingcheng"], line: `Gu Qingcheng has come about a headache. She hasn’t got one. She’s heard that there are thirty-one horses down there that somebody still knows the names of, and she’s asking to be introduced.` },
      ],
      art: "The lowest shelf of an open camphor-wood cabinet in a sunny infirmary, divided into thirty-one tiny stalls made of wooden splints and bandage tape, each holding a small blown-sugar horse on a purple bamboo stick, amber and glowing, every one different: one with a white foot, one with laid-back ears, one missing an ear tip. On the shelf above stand funny misshapen sugar pigs and goats with too many legs. A warm knife, a reed straw and a pinch of straw on a cloth. No people. Honey morning light, tender and exact.",
    },
    ends: [
      "The best sugar animals in Fourth Lane were traced to a shed behind the Martial Arena. They were all horses. Han Feng brought thirty-one of them to the clinic, by the window, and taught the healer Lin Yue about withers.",
      "The best sugar animals in Fourth Lane were traced to a shed behind the Martial Arena. They were all horses. Han Feng was got into the clinic by a false report of one lying injured. The Sovereign had made the report.",
      "The best sugar animals in Fourth Lane were traced to a shed behind the Martial Arena. They were all horses. Han Feng passed them in at the clinic window by name, in the rain, and the Sovereign took them from him.",
    ],
    later: [
      {
        who: "linyue",
        talk: {
          id: "linyue_ti_stable",
          line: `I had to have a boil lanced, Senior Brother. Me! And I was being ever so sensible about it. And then little Ping came down the ward in her nightshirt, and put Left Boot in my hand, and said, “He’s for before.” I went to pieces.`,
          replies: [
            { say: "Did it help?", back: `It DID! You’ve got to hold him level, you see, or he looks unhappy. And while you’re seeing to that somebody’s gone and lanced you. *She’s awed.* It’s so simple. I’ve read forty books on pain, and there isn’t one that says to give them somebody to look after.` },
            { say: "How are your legs coming on?", back: `Four! Every time! And do you know, the children don’t like it. They say the upstairs ones have got to be mine. *She holds up a goat. It has seven, and it’s cross-eyed.* So I have to put them in on PURPOSE now. It’s much harder.` },
          ],
        },
      },
      {
        who: "zhaolinyu",
        talk: {
          id: "zhaolinyu_ti_stable",
          line: `I sent your clinic an invoice, Sect Master. For the malt. Then I worked out what it does, and I sent another cancelling that one. Then I thought, that’s charity, he’ll be insulted. So I’m buying one lame sugar duck a month. At three coppers.`,
          replies: [
            { say: "So that he breaks even.", back: `*Click.* To the copper. He hasn’t caught on. He says that some fool down in the Metropolis is mad for ducks. *She’s so pleased that she has to bite a coin.* It’s the only account I’ve got that comes out at nothing. I look at it when I’m low.` },
            { say: "And the nine cities?", back: `I’ve had it valued. He’d have made forty thousand. *She turns the little abacus over, and lays it on its face.* I told him. He said, “What’d I do with that?” And I opened my mouth, and I’ve been trying to think of the answer since the festival.` },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_ti_stable",
          line: `Nipper up at the clinic asked me what became of ’em. The horses. Nobody’s ever asked. I said, we had to leave ’em at a river. And he thought about it, and he said, “Well, they’re here now.” So that’s me told.`,
          replies: [
            { say: "Is that all right?", back: `Yeah. *He turns his cup about.* Yeah, I reckon it is. I’d had it down as thirty-one things I did wrong. And now it’s Madam, and she’s had two doctors this week. She’d have loved that. She’d have been *vile*.` },
            { say: "You go in by the door now.", back: `Fridays. It smells the same as they all do. *He wrinkles his nose.* But there’s a kid’ll shout, “It’s the vet!” and they all sit up, and I’ve got the knife to warm. You don’t notice a smell so much, when you’ve got a queue.` },
          ],
        },
      },
    ],
  },
  /* ------------------------------------------------------------------------------------------------ the other kettle */
  {
    id: "tie_low_whistle",
    title: "The Next Note",
    hook: "Someone went by the clinic, humming what the kettle doesn’t know",
    cast: ["linyue", "xiuyin", "mingyue"],
    from: { favour: "linyue_vf_kettle" },
    steps: [
      {
        who: "linyue",
        place: { art: "halls/alchemy_hall_3", name: "The clinic, second watch" },
        wait: "Someone knows the rest of the tune",
        pages: [
          `The kettle’s going, low and brown, on the whistle that you made for it. The whole ward’s asleep but Lin Yue. She’s at the door in her stockings, with one hand on the frame. “Somebody did the next bit,” she whispers. “Just now, Senior Brother! They went by outside. The kettle was doing its note, and they hummed the one that comes AFTER.” She has hold of your sleeve. “There ISN’T one that comes after. I never told you there was.”`,
          `She pulls you down on the step. “It was my mother’s, that note. You know that. It’s how she went about the house of a night, when she’d lost her spectacles.” She looks over her shoulder at the row of beds. “But there was another. When she’d got them on her nose again, and she could see. It only went up a little.” She does it for you, with hardly any breath. It goes up as you’d put a lamp on a shelf. “I was four. I’d thought that I made it up. I’ve never told anybody in the *world*. So who’s walking about with it?”`,
        ],
        ask: "“I want to run after them,” says Lin Yue. “And I don’t. What if it’s only somebody with a cough?”",
        answers: [
          {
            label: "Look at the doorpost with the lamp.",
            tone: "neutral",
            reply: `There’s a mark on it at about shoulder height: four fingers and a thumb, in chalk. Someone’s stood here with a hand against the wood, to listen. “It’s been done very *neatly*,” says Lin Yue. So it has. The fingers are evenly spaced. There’s only one person on the mountain who’s got chalk on her at the second watch, and leans on a door as though it might be asleep. “Xiu Yin!” breathes Lin Yue. “But she’s from the Sanctuary. She couldn’t have... Would you ask her? You go. If I ask Xiu Yin she’ll apologise, and then I’ll apologise, and we’ll neither of us find out.”`,
          },
          {
            label: "“You’d know a cough.”",
            tone: "righteous",
            reply: `“I would,” she admits. “It wasn’t one.” She’s sitting on her hands. “It was a girl, I think. She’d a very light step. And she stopped, Senior Brother; she was there for a good while, I could see her shadow under the door. I thought that she was working up to asking me for something.” She sniffs. “There was a smell. Ink, and pencil shavings.” You both think of the same tower. “Will you go to Xiu Yin?” says Lin Yue. “Ask her where she got it. Only be ever so gentle. She once said sorry to me for being *behind* me.”`,
          },
          {
            label: "“I’ll have her arrested.”",
            tone: "demon",
            reply: `“For HUMMING?” says Lin Yue. But you’ve made her laugh, and there’s some colour in her again. “All right. She’s got a light step, and soft shoes, and she drops things.” There’s one on the sill: a pencil, sharpened to a point like a needle, with small neat teeth marks. “Oh,” she says. “Oh, that’s *Xiu Yin’s*. She chews them when she’s happy.” She puts it in your hand. “You’ll have to go. Take her the pencil. And don’t arrest her, Senior Brother. She’d go quite quietly, and it’d break my heart.”`,
          },
        ],
      },
      {
        who: "xiuyin",
        place: { art: "halls/scripture_tower_3", name: "Her corner of the Tower, very late" },
        wait: "It was her on the path",
        pages: [
          {
            by: 0,
            say: [
              `You hold your hand up to hers, finger to finger. There’s chalk on all five. “I leaned on your door,” says Xiu Yin. Her ears have started. “I’d meant to wipe it off. I’m so sorry. Was it straight?” There’s a strip of ruled paper on her desk as long as a bed, with one note on it, the same one, some four hundred times, and the hour beside each. She tries to put a map over it. “It’s… mm. It’s a survey. It comes in at the north window, about the second watch. I thought that it was a draught. I got up to look for the gap; and then I found that I was hoping I wouldn’t find it.”`,
              `“You stopped outside the clinic,” you say, as gently as you know how. Xiu Yin puts down her ruler. “I didn’t cough,” she says. “I thought of it. I thought that a cough would be more usual.” Her ears have started. There’s a strip of ruled paper on her desk as long as a bed, with one note on it, the same one, some four hundred times, and the hour beside each. She tries to put a map over it. “It’s… mm. It’s a survey. It comes in at the north window, about the second watch. I thought that it was a draught. I got up to look for the gap; and then I found that I was hoping I wouldn’t find it.”`,
              `You give her back the pencil. She looks at the point, and at the tooth marks, and at you. “I’ll come quietly,” says Xiu Yin. Her ears have started; but there’s something going on at the corners of her mouth. There’s a strip of ruled paper on her desk as long as a bed, with one note on it, the same one, some four hundred times, and the hour beside each. She tries to put a map over it. “It’s… mm. It’s a survey. It comes in at the north window, about the second watch. I thought that it was a draught. I got up to look for the gap; and then I found that I was hoping I wouldn’t find it.”`,
            ],
          },
          `She’s never slept well. She mentions it as you’d mention rain. She does now, if the kettle’s on. “Only it’s just the one note,” says Xiu Yin. “It’s like a stair without a landing. I lay underneath it for a month, and I was very good about it. And on Tuesday I was walking back by the clinic, and it… got out.” You tell her whose it was. She puts down the map. “I didn’t know her,” she says after a time. “I don’t know anything about it. I only thought, if I were that note, and it was late, and I’d been looking for something. Where would I go?” And she hums it. It’s the one.`,
        ],
        ask: "“I’ve trespassed on somebody’s mother,” says Xiu Yin. “I’d better write and apologise. I’ve… already ruled the lines.”",
        answers: [
          {
            label: "“She’d want to hear it again.”",
            tone: "righteous",
            reply: `“She would?” Xiu Yin looks at the long strip, and at the empty place after the last note, where she’s very lightly drawn a small box. “I could have it wrong,” she says. “There are fifty places that it might go. Ming Yue knows. She was up here on Wednesday. She climbed all those stairs, and told me I wasn’t to *dare*, and lay down on the floor until she’d got her breath back. I’d like to know why. Would you ask Ming Yue? I’m a little afraid of her. She’s always right, and she does it lying down.”`,
          },
          {
            label: "“There’s no law against finding your way.”",
            tone: "neutral",
            reply: `“No,” says Xiu Yin. “I suppose that if two people both walked to the same… mm.” She’s begun to draw it: a small spiral stair, and somebody at the top, with spectacles. She sees what she’s done, and puts her sleeve on it. “But Ming Yue came,” she says. “She came all the way *up*. She said that if I ever put that note on that kettle she’d never forgive me. And then she asked if I’d got a cushion.” She looks at you over the sleeve. “Would you ask Ming Yue what she meant?”`,
          },
          {
            label: "“Hum it to her face.”",
            tone: "demon",
            reply: `“I’d faint,” says Xiu Yin, quite matter-of-fact. “I’d get as far as the breath.” But she stands up, and faces the coat stand, and shuts her eyes; and she does it, a little louder than before. The window hums along. She opens one eye. “That wasn’t so bad,” she tells the coat stand. Then she remembers, and sits. “I was told not to, though. Ming Yue came up here specially. She said there are things that ought to be let alone with one foot in the air. I wrote it down, but I didn’t follow it. Would you go to Ming Yue, and ask? I think that she was *upset*.”`,
          },
        ],
      },
      {
        who: "mingyue",
        place: HER_ROOF,
        wait: "She doesn’t want it finished",
        pages: [
          `“Hush,” says Ming Yue. “It’s on.” She’s got her ear against a roof tile. You can’t hear a thing but frogs. She holds up a finger for as long as it takes, and then she lets out her breath. “There! Isn’t it *lovely*? It just stands there with one foot in the air.” She rolls over and looks at the stars. “I’d give both my good shoes to have written something that doesn’t arrive. Everything I do arrives, darling. They clap. They look for their coats. And then that dear girl wants to go and put a *landing* on it.”`,
          `So you do Xiu Yin’s note for her, as well as you’re able. You go up as you’d put a lamp on a shelf. Ming Yue has both eyes open. “Do that again,” she says. You do it. “Oh, *bother*,” says Ming Yue. She sits up. “I’d have gone down. I’ve been lying here for a month, going down. It’s so beautifully sad.” You tell her about the spectacles, and she listens with her chin upon her knees. “Well, of course,” she says crossly. “She could *see* again. It isn’t the end of a tune at all. It’s only somebody who can get on.”`,
        ],
        ask: "“But it’s not to go on the same kettle,” says Ming Yue. “It can’t say both. They’d squabble. It has to come from somewhere else, from someone who’s heard. What is it that answers a kettle, darling?”",
        answers: [
          {
            label: "“Another kettle.”",
            tone: "neutral",
            reply: `She looks at you with real affection. “That’s so *stupid*,” says Ming Yue. “Of course it is.” She’s working it out in charcoal on the tiles: purple bamboo, a finger’s breadth shorter than yours, and a hole for the thumb. “And you don’t have it going all night. You’d have it cold, and wait. And when you’re awake, and you hear hers, you put on yours.” She blows on the drawing. “Then she’d know that there was somebody else about. Take it to Lin Yue. Tell her I was going to go *down*. I should like her to know that I can be wrong.”`,
          },
          {
            label: "“Whoever else is awake.”",
            tone: "righteous",
            reply: `Ming Yue doesn’t answer for a bit. She does her own private count: one lamp in the Tower, one at the gate, someone walking up and down in the barracks with a stone in his boot. “There are such a *lot* of us,” she says. “All lying there being quiet, so as not to wake the others.” It should be a kettle too, then, on somebody else’s stove, with a whistle a finger’s breadth shorter. Whoever hears the first can put on the second. She draws it on your cuff. “Take that to Lin Yue, darling. Say that I’d got it wrong. I’d thought it was a *sad* tune.”`,
          },
          {
            label: "“A very brave teapot.”",
            tone: "demon",
            reply: `It makes her laugh so much that she slides down the roof as far as the gutter, and has to be fetched. “But that’s *right*,” she says, holding on to your belt. “It’s got to be something on a stove. Somebody else’s stove, with somebody else there in their nightshirt, not able to sleep. And hers goes, and they put on theirs.” She’s drawing it already, on the back of your hand, in charcoal: a whistle like yours, and shorter by a finger. “Go and show your hand to Lin Yue. Don’t wash it. And tell her that I’m not cross about her mother. She had the better ear.”`,
          },
        ],
      },
      {
        who: "linyue",
        place: { art: "halls/herb_terrace_3", name: "The herb terrace, under the stars" },
        wait: "There’s a second kettle to try",
        rest: 6,
        pages: [
          {
            by: 1,
            say: [
              `The second kettle’s squat and black, and it came from the kitchens. You’ve cut the whistle. Xiu Yin measured it, eleven times, and sent it back with a card tied to the handle. *I’d like her to hear it again. If it’s wrong, please tell me it was the bamboo.* Lin Yue has read that card so often that it’s gone soft. “I went to thank her,” she says, “and she said sorry, and I said sorry. And then neither of us said anything, and we had a biscuit. It was so nice. I think that we’re friends.”`,
              `The second kettle’s squat and black, and it came from the kitchens. You’ve cut the whistle. Xiu Yin measured it, eleven times, and tied a drawing to the handle: a small winding stair, with somebody at the top in spectacles. Lin Yue’s been looking at it all day. “She’s given her the right hair,” she says. “I never told her about the hair. It was always coming down on that side.” She folds it up along its creases. “I expect that she just thought, where would it go, if you were busy?”`,
              `The second kettle’s squat and black, and it came from the kitchens. You’ve cut the whistle. Xiu Yin measured it, eleven times; and then she did a thing that nobody was expecting. “She came to the clinic,” says Lin Yue. “She stood in front of me, and shut her eyes, and she *did* it. Out loud. And then she sat down on the floor, and Old Fu gave her his salts.” She’s laughing, with her knuckles against her mouth. “It was perfect. I cried on her map. It’s all right, she says that there ought to be a lake there.”`,
            ],
          },
          `You’ve set up a brazier in the lee of the drying-shed, to try it. Lin Yue’s sitting next to you with her knees drawn up. From down at the clinic, through all that dark, you can hear the first of them begin. It’s low and brown, like a cat in another room. The black kettle ticks. It mutters. Then it takes a breath, and goes up over the other, only a little, and they stand there in the air together, one a bit above the other, not quite steady. “She’s got them on,” says Lin Yue. “She can see.” She’s feeling for your hand. “She’s coming to find out if I’m asleep.”`,
        ],
        ask: "By and by you both have to breathe. “It ought to live with somebody who’s up at night,” says Lin Yue. “So they can answer. Where shall we put it, Senior Brother?”",
        answers: [
          {
            label: "“Here. Someone’s always minding seedlings.”",
            tone: "righteous",
            reply: `“When there’s a frost!” says Lin Yue. “They’re up here for hours, the poor things, with a blanket. They’d never think that anybody knew.” She finds a hook for it, by the drying-shed door, and a tin for the tea. She writes a label. *If you hear the other one, put me on.* You go down through the terraces with one lamp between you. You’re nearly at the clinic when it comes from behind you, up in the dark. Some child with a blanket has read the label. She stops on the path with her face turned up. “Good night,” says Lin Yue to it.`,
          },
          {
            label: "“Xiu Yin’s window. She found it.”",
            tone: "neutral",
            reply: `You take it over between you, on a pole. Xiu Yin opens the door in her second-best shawl. It’s plain that she cleared a place for it some days ago, and has been dusting round that ever since. “I’d thought… only if it wasn’t wanted,” she says. That night you sit up with Lin Yue in the clinic, and hers starts, low and brown. You wait. Then it comes, from the north side, across two courtyards, very exactly on pitch. “*There* she is,” says Lin Yue, and she puts another cup out, without thinking, next to yours.`,
          },
          {
            label: "“Ming Yue’s roof. Let her suffer.”",
            tone: "demon",
            reply: `“You *beast*,” says Ming Yue, when she sees what you’ve carried up ninety-four stairs. But she’s got her arms round it. She gives it a cushion. She says that she’ll never use it, it’s a landing, she’s a serious artist; and at second watch, with you and Lin Yue lying flat on the tiles on either side of her, the first one starts up in the clinic, low and brown. She holds out for eleven breaths. You count. “Oh, the poor thing,” says Ming Yue. “It’s only standing there. Somebody ought to *say* something.” And she leans over, and puts hers on the coals.`,
          },
        ],
      },
    ],
    mark: {
      at: ["herb_terrace", "scripture_tower", "jade_pavilion"],
      name: "The Other Kettle",
      glyph: "壺",
      look: [
        `A squat black kettle with a purple bamboo whistle, a finger’s breadth shorter than the one at the clinic. It’s kept cold. When you’re awake, and you hear hers, you put on this one.`,
        {
          by: 3,
          say: [
            `It hangs by the drying-shed door on the terraces, over a tin of tea. The label says: *If you hear the other one, put me on.*`,
            `It has a stand on Xiu Yin’s north sill, ruled off in chalk, so that it always goes back to the same place.`,
            `It lives on a cushion of its own on Ming Yue’s roof. She calls it *that landing*, and won’t have it moved.`,
          ],
        },
        {
          by: 2,
          say: [
            `Ming Yue’s first drawing for it is still on the roof tiles. It’s been varnished over.`,
            `Your cuff’s been cut off and framed, with the charcoal on it.`,
            `Your hand took nine days to come clean. The drawing had to be copied in a hurry before supper.`,
          ],
        },
      ],
      seen: [
        { who: ["hanfeng"], line: `Han Feng’s been walking about with a bad knee since midnight. He hears the one, and stops. He hears the other. “Huh,” he says to the dark, and he turns round, and takes himself back to bed.` },
        { who: ["yunxi"], line: `Fairy Yun Xi has come from Azure Mist for the night. She hears both notes, one after the other. She raised that child, and had never known there were two. She stands a while with her tea going cold.` },
        { who: ["sutang"], line: `Su Tang’s come running with a cloth, because there’s a kettle on. It isn’t for tea, she’s told; it’s only for saying that you’re there. “Can’t it do BOTH?” says Su Tang, and she’s fetched the cups.` },
        { who: ["qingcheng"], line: `Gu Qingcheng’s people have noted two signals, at irregular hours, between fixed points. She’s read the report. She has written on it, *Personal. Leave it alone.* She keeps her own window open, all the same.` },
        { who: ["xiuyin", "mingyue"], line: `Xiu Yin and Ming Yue have the lid off. They’re arguing in whispers about a hair’s breadth of bamboo. “It’s flat,” says Xiu Yin. “It’s *tired*,” says Ming Yue. They leave it as it is.` },
      ],
      art: "A squat old black iron kettle with a small whistle of polished purple bamboo in its spout, on a little charcoal brazier outdoors at night, a thin curl of steam rising from it against a sky full of stars. A paper label tied to the handle, a tea tin, two cups, a pair of old round spectacles lying beside them. Far below in the dark, one small lit window with a second thread of steam going up from it. No people. Deep blue and ember orange, hushed, intimate.",
    },
    ends: [
      "The healer Lin Yue’s kettle has one note, and Xiu Yin was found to have guessed the next. It was put on a second kettle, up on the terraces, for whoever’s awake there. The Sovereign walked down between the two of them.",
      "The healer Lin Yue’s kettle has one note, and Xiu Yin was found to have guessed the next. It was put on a second kettle, at her window. They haven’t exchanged above forty words since, and talk every night.",
      "The healer Lin Yue’s kettle has one note, and Xiu Yin was found to have guessed the next. It was put on a second kettle, and the Sovereign carried that up to Ming Yue’s roof. She held out against it for eleven breaths.",
    ],
    later: [
      {
        who: "linyue",
        talk: {
          id: "linyue_ti_kettle",
          line: `I’ve remembered some more, Senior Brother. It’s since there’s been the two. After she’d got her spectacles on, she used to come and look at me. And I’d have my eyes shut, and be ever so asleep. And she’d say, “I can see you.”`,
          replies: [
            { say: "And could she?", back: `Always! I had my eyes screwed up like *this*! *She shows you. A gate guard would have seen it.* I’d thought that was all gone. I’d only got the one end of it left, and it turned out that there was something tied on to the other.` },
            { say: "Does the second one always answer?", back: `Not always. Sometimes everybody’s asleep. *She thinks about that, and smiles.* I sit there and wait, and there’s nothing at all, and I’m so pleased. That’s the nicest thing it says.` },
          ],
        },
      },
      {
        who: "xiuyin",
        talk: {
          id: "xiuyin_ti_kettle",
          line: `I’ve stopped the survey. I’d got to four hundred and nineteen. I was filling in the hour, and it answered, and I… mm. I forgot to write it down. I looked for the pencil in the morning. It was in my hair. I’d slept on it.`,
          replies: [
            { say: "Did Ming Yue forgive you?", back: `She says that she’s going to steal it, and have it go *down*. I said that she might. I’d put mine underneath. *Her mouth goes in at the corners.* She was silent for eleven seconds. I believe that I’ve won something. I’d like to know what.` },
            { say: "How did you guess it?", back: `I didn’t think that I had. I thought I was only being tired, in a corridor. *She turns her cup until the handle points due north.* It’s odd. I’ve spent my whole life being careful to know things. And I got nearest to somebody by not knowing her at all.` },
          ],
        },
      },
      {
        who: "mingyue",
        talk: {
          id: "mingyue_ti_kettle",
          line: `I’ve had to throw out a finale, darling. It was going to be such a sad one. And I got to the last bar, and I thought, what if she’s only gone to look for her spectacles? And it was all up with me. It ends in the *pantry* now.`,
          replies: [
            { say: "Is it better?", back: `It’s dreadful. They stopped clapping. They just sat there. And then somebody’s husband said, “Do you want a cup of tea?” and off they all went, *talking*. *She looks thoroughly put out, and very happy.* I’ve never been so upstaged.` },
            { say: "Who’s awake, these nights?", back: `Fewer. I count them. There used to be nine, and somebody with a stone in his boot. *She yawns till her jaw clicks.* It’s down to four. It’s hard on me, darling, I’ve nobody to listen to. I’m going to have to take up sleeping.` },
          ],
        },
      },
    ],
  },
];
