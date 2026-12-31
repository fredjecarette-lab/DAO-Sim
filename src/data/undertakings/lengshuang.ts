// Queen Leng Shuang's undertaking: a wind harp in the north pass, for whoever is out in the white. Kept from her own files: the
// royal We that slips, no contractions, the question she never repeats, the lie she hears like a bell, the Book of Crossings that
// she reads from the back, Captain Ruan's still face and his grandmother the smith, Han's ingots, Old Dou, the hill called the
// Fat Widow. She can give back any sound exactly, and has no notion whether it is any good.
import type { Undertaking } from "./types";

const HALL = { art: "realmhall/frostveil_domain_hall", name: "The Throne Hall" };
const PASS = { art: "realmplaces/frostveil_domain_pass", name: "The North Pass" };
const WATCH = { art: "realmplaces/frostveil_domain_pass", name: "The Watch-House" };

export const UNDERTAKING_LENGSHUANG: Undertaking = {
  id: "lengshuang",
  title: "The Harp on the Pass",
  hook: "It is to be silent, except on the days when people die",
  place: PASS,
  nick: { by: "1c", say: ["Cowherd", "Mittens", "Hum"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Eleven Clerks",
      open: {
        place: HALL,
        pages: [
          `There are eleven clerks in the throne hall with flour sacks over their heads.\n\n“This is a whiteout,” says the Queen of Frostveil. She’s on the ice throne with a sand-glass. “It is not a good one. It lacks wind. Begin.” The clerks begin. They’ve been told to walk to the door. One of them walks into a pillar and begs its pardon. Two have found each other, and are holding on. “Every lamp in this hall is lit,” Leng Shuang tells you. “They cannot see one. Nor can they feel for it. In a true white the spirit sense goes out like the eyes. Old Lin says that it is the stars in the snow.” She turns the glass over. “Captain. The bells.”`,
          `Captain Ruan shakes a rack of starsteel bells. Eleven sacks lift, all together, and set off in eleven directions.\n\n“There are four hundred on the pass,” says the Queen. “They ring when it snows. They ring when it does not. They ring if a crow sits down. We asked the garrison what the bells sound like. They said, ‘What bells?’” A clerk goes past at a steady walk with his arms out, and falls quietly down the steps. “Continue,” she tells him.\n\nThen one of the sacks turns round. It’s Tao, who drops things. He crosses thirty paces of ice without a stumble, straight as a string, and arrives in the arms of the cook, who’s in the doorway, beating a ladle on a pan and wanting to know if anybody’s having lunch.`,
          `“He has done it six times out of six,” says Leng Shuang. “We do not yet know why.”\n\nShe comes down the steps and gives you a paper. It’s laid out like a warrant. *One harp. To stand in the north pass. To be played by the wind. To be heard at four li. To be silent, except on the days when people die.* Under that is a drawing, very exact, with measurements. There was a harpist in it, and she’s been crossed out.\n\n“We shall need your ear,” says the Queen. “We have none. We have two. You know what We mean.” She thinks. “We have been told that music is pleasant. We can tell that it is happening. That is all.”`,
        ],
        ask: "The clerks are being unbagged. There’s one sack left over, a clean one, and she’s holding it out to you by the corner. “It is customary,” she says, “to understand what one is building.”",
        answers: [
          { label: "Put the sack on", tone: "neutral", reply: `It smells of flour, and there isn’t any world. You walk. After a while you aren’t sure that you are walking. There’s somebody beside you, not touching you, quite close; you can hear her robe on the ice, and under that, hardly a sound at all, a number, and another number.\n\n“Fifty-two,” she’s saying. “Fifty-three. Fifty-four.” There she stops, though you’re sure the door’s a good way off yet.\n\n“What comes after fifty-four?” you ask the sack. “Nothing,” says Leng Shuang. “You are facing a wall.”` },
          { label: "Give it to the Minister of Tariffs", tone: "demon", reply: `He has just come in, with a scroll. He’s got as far as “Your Majesty will recall” when it goes over his head. There’s a muffled pause. “Will recall,” says the sack, and sets off, still reading out salt duties, in the direction of the kitchens.\n\n“We have wanted that done for ten years,” says the Queen. “That was a joke. It was also true.” But she has turned the glass, and she’s watching him in earnest. When he stops, and stands still, and puts out one hand in front of him, she says at once, quite sharply, “Somebody go and fetch him.”` },
          { label: "“Who’s it for?”", tone: "righteous", reply: `“For whoever is out.” “Is somebody out?” “Not at present.” But she’d looked at the north window before she said so, and it was quick, as you’d put a hand to your purse in a crowd.\n\n“We lose men to it every year,” says the Queen. “We know each name.” She has said that in front of this court so many times that it’s got into the almanac; a clerk by the pillar is moving his lips along with it. She folds the sack in half, and in half again, and lines up the corners. “It is not a figure of speech,” she says. That part isn’t in the almanac.` },
        ],
      },
      needs: [
        { kind: "resource", key: "starsteel", effort: 2, use: "strings. It rang when it fell" },
        { kind: "resource", key: "roc_feather", effort: 2, use: "to show where the wind goes" },
        { kind: "dish", key: "flameberry_ribs", qty: 3, use: "for eleven clerks, by way of apology" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "lengshuang_u1a",
          line: `We strike it, so. It says something. Han puts his ear to it and weeps, or throws it in the ditch. We have watched him do it for ten years. Was that one weeping, or ditch?`,
          replies: [
            { say: "Weeping.", back: `Then We put it here. *She sets it down with care, and hits the next. She gives you back the note of it, exactly, with her mouth shut.* That is the same as the last. It is not? How do you live, with all that going on?` },
            { say: "How did it sound to you?", back: `Like a piece of iron being hit. *She thinks about whether that’s all.* Rather small, for a star. I should have expected it to be more put out.` },
            { say: "Ditch.", back: `*It goes over her shoulder without a glance. There’s a yelp.* Tell the quarryman that We regret it. Tell him that it was flat.` },
          ],
        },
        {
          id: "lengshuang_u1b",
          line: `We asked for a harpist. The music school sent six. They bowed, and played, and looked at Us. We said, “Thank you. It had a beginning and an end.” Two of them have given up music.`,
          replies: [
            { say: "You might have said “lovely”.", back: `I could not tell whether it was. *She drives in the wedge.* I would have been guessing, in front of six people who knew. One would have heard it. I always do.` },
            { say: "What did they play?", back: `*She plays you all of it, through her nose: six harpists, one after another, with the coughs. It takes some time. Every note’s in its place, and so is a chair.* That. Was it sad? One of the ministers was wiping his eyes. He may have been thinking of something else.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "A small one, first",
        start: `It is to be a trial. Eight feet high, on the watch-house roof. You will hold, and We shall read out the measurements. Do not improvise.`,
        mid: [`Left. Our left. We are facing you.`, `That is a string. That is also a string.`, `Captain Ruan is holding the ladder. He does not trust the ladder.`, `You are humming. Is that part of it?`],
        splendid: `It is within a hair of the drawing, throughout. We measured it twice, since We did not believe it. You may be pleased. We are being pleased also. This is what it looks like.`,
        fair: `It leans by one finger. So does the watch-house. Captain Ruan says that they will be company.`,
        poor: `It is not the drawing. It is, We think, a relation of the drawing. It has strings, and it is upright. Let us hear what it has to say for itself.`,
      },
      close: {
        place: WATCH,
        pages: [
          `Evening on the pass. Two hundred of the Snow Guard are drawn up in the yard, because the Queen’s here, and because there’s nothing else to do on the pass in the evening. On the roof stands the harp, black against the last light. There’s hardly a wind. It comes up the throat between the glaciers, about as strong as a sigh, and finds the strings.\n\nYou’ve heard a good deal of music in your time. You’ve also been past a farm.`,
          `It’s one note. It’s long and low and wet, and it goes up a little at the end, as though it had asked for something and not been given it. It stops. You hope. It does it again.\n\n“Is it good?” says the Queen.\n\nNobody has ever stood so straight as those two hundred. “It’s loud, Majesty,” says Captain Ruan, with a face like a shut door. “Very... northern,” says a lieutenant. “Noble,” says somebody. “It’s got a lot in it,” says Drum-Corporal Yu, sweating.\n\n“That is five lies in one yard,” says Leng Shuang. “We do hear them, you know. We had only wished for a fact.”`,
          `She looks up at the thing on the roof. Then, since nobody will tell her what it’s doing, she does it herself, to see. It’s perfect. It has the length, and the wetness, and the disappointment. The Queen of Frostveil stands on the mounting block in her crown, with not a muscle moving in her face, and lows like a cow who’s been left out in the rain.\n\nTwo hundred soldiers look at the horizon. There are tears on some of them. In the dreadful hush a very young recruit at the end of the rear rank, whose name’s Nan, starts to hiccup, and can’t stop.`,
        ],
        ask: "“Well?” says the Queen. She isn’t asking them any longer. She’s turned round, on the block, and she’s asking you.",
        answers: [
          { label: "“It’s a cow, Majesty. An unhappy one.”", tone: "demon", reply: `The yard stops breathing. She considers it. “We have met cows,” says Leng Shuang. “Yes. That is what it is.” She turns to the two hundred. “The Sovereign has told Us a fact. It did not hurt. You may each of you try it, at some time.” And she gets down off the block, quite satisfied, because now there’s something that can be put right.\n\nIt goes through the garrison in about the time that it takes to boil an egg. By the night watch the harp’s the Cow, and it will never be anything else. “Evening, Cowherd,” the sentry says to you, without moving his lips.` },
          { label: "Climb up and stop it with your mittens", tone: "righteous", reply: `The ladder’s all ice, and it does it twice more while you’re on the way up. You push one mitten in behind the strings, and then the other. There’s a last strangled *moo*, and the pass is quiet. Somewhere below you a man says, “Oh, thank Heaven,” before he can help it.\n\n“That was the first true thing anyone has said,” says the Queen. She’s looking up at you with her head tilted. “You went up without gloves.” It’s a bitter night. “We see. It was as bad as that.” They’ve called it the Cow ever since. And all along the wall, as you go by with your hands under your arms, they say, “Evening, Mittens.”` },
          { label: "Hum with it, a little above", tone: "neutral", reply: `You can’t mend it. You can only keep it company. You find a note that it doesn’t mind, a third up, and lean on it, and for one breath it’s nearly a song: a cow, and somebody walking home beside her. Nan hiccups in the gap. A bass in the second rank slides in underneath. Then the wind drops, and you’re left there on your own, holding a long note in front of two hundred soldiers.\n\n“You have done something to it,” says the Queen. “It was a cow. Then it was not. Now it is you.” She thinks it over with great care. “Do it again,” she says. The garrison calls the harp the Cow. They call you Hum.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Nine Is Yaks",
      open: {
        place: WATCH,
        pages: [
          `It takes nothing to start it. A breeze does it. A door does it. For ten nights the Cow has mourned over the north pass from dusk to dawn, and nobody in the watch-house has slept. A sentry has challenged a bucket. Someone’s put salt in the tea and somebody else has drunk it. Captain Ruan’s face hasn’t moved, but this morning his boots were on the wrong feet.\n\n“Morning, {nick},” they say, in the voices of men at the bottom of a well.\n\n“They have not complained,” says the Queen. She hasn’t slept either. She’s come up every night, and walked the wall. “They have stopped finishing their”`,
          `You wait. “Sentences,” says Leng Shuang.\n\nIt mustn’t sound in every wind. It must sound in one. “Then We must know which,” she says. “At what wind does a person die?” She’s had the star-readers’ tables out, and Han’s, and they’re no help, since they were made by people who were indoors. So she asks the garrison, and it turns out that they’ve always had a scale of their own. It’s chalked on the back of the watch-house door. *Three, hats. Five, the washing. Seven, the washing and whoever’s holding it. Nine, the yaks sit down.*`,
          `“Why do they sit?” she asks.\n\nIt’s the old drover who tells her. A yak’s got more sense than you, Majesty, he says. She’ll walk through anything you like. But there comes a wind where walking’s no more use, and she knows it before you do, and she just folds up. “You look back along the line, and they’ve all sat down. And then you know.”\n\nNobody says what it is that you know. Leng Shuang goes over to the door, and draws a line in chalk under *Nine*. She draws it very straight. “There,” she says. “It is to wake at nine, and at nothing under nine.”`,
        ],
        ask: "So there’s to be a latch: a gate across the strings, held shut by a weight, that only a killing wind can lift. “It wants something exactly that heavy,” says Leng Shuang. She looks at you. “What do we have that nothing less than a nine could move?”",
        answers: [
          { label: "“Han’s ingots, with the winters on them.”", tone: "righteous", reply: `Han won’t send them down with a carter. He comes himself, with a sledge, and stands in the yard with his cap in his hands. Every bar’s got a spire and a year stamped on it. He’s chosen them. “These are out of the second ledger, Majesty,” he says. “The years we lost somebody.” He’d thought that perhaps they’d like to be of use.\n\nThe Queen reads each of the stamps before she lets them hang it. They come out at a nine almost to the feather. “You had weighed them,” she says. “No, Majesty,” says Han. “I’ve just carried them.”` },
          { label: "“You. Sit on it.”", tone: "demon", reply: `There’s a silence. “It is a sound method,” says the Queen, and has the gate laid flat, and gets on to it. For three hours, in a rising gale, she sits bolt upright on a plank in her crown, while Ying Xue calls out the wind and forty men write it down. At seven the plank creaks. At eight a corner lifts. At nine she goes up into the air, quite slowly, still sitting.\n\n“There,” says Leng Shuang from the height of the eaves. So a block’s cut that weighs what the Queen weighs. No one will say aloud what that is. In the record, where there ought to be a number, Captain Ruan has written *Adequate.*` },
          { label: "“Old Dou’s big pot. With the soup in it.”", tone: "neutral", reply: `“You’ll have it back Thursday?” says Old Dou. She’s had that pot for forty years; it feeds two hundred, and it takes four men to swing it. She comes up the pass to see it hung. She doesn’t kneel, and she stands over the carpenters with her arms folded, saying, “Mind the handle.”\n\nIt’s a nine to the spoonful. The Queen has it checked with the lid on and the lid off. “If it lifts that,” says Old Dou, “then I’d say it’s a night when somebody wants soup.” Leng Shuang looks at her. “That is what it is for,” she says slowly. “Yes. That is exactly what it is for.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "plugs, for four hundred ears" },
        { kind: "resource", key: "qilin_horn", effort: 1, use: "pegs that don’t slip in the frost" },
        { kind: "dish", key: "still_heart_tea", qty: 4, use: "for a garrison that has not slept" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "lengshuang_u2a",
          line: `I went to the stable to see one sit down. It would not. I said, “Sit.” It looked at me. We looked at each other for the whole of a watch. I believe I was found adequate.`,
          replies: [
            { say: "Did you tell it the joke?", back: `The one in the council chamber. Yes. *She parts the wool with great concentration.* It breathed out, through its nose. Ying Xue says that that is laughing. I have decided to believe her.` },
            { say: "They won’t do it to order.", back: `No. *She stops combing.* That is why I trust it. All day long there are people who sit when I say so. If I were lost in the white, I would sooner have that yak than any minister I possess.` },
          ],
        },
        {
          id: "lengshuang_u2b",
          line: `Hold still. There is wool in your hair. *She takes it out, and it takes her longer than you’d think.* We have asked for quiet for ten years. Now that they are too tired to be afraid of Us, they talk. It is very interesting.`,
          replies: [
            { say: "What do they say?", back: `The baker’s boy is in love. Lieutenant Ho hates turnips. Recruit Nan sends all his pay to an aunt. And they call Us “Herself”. *She tries it over.* “Mind, Herself is on the wall.” It is not in the list of styles. I have not corrected it.` },
            { say: "You haven’t slept either.", back: `We do not require it. *She hears that one herself, and looks annoyed.* I lie down. I hear it. I think, that is a cow. And then I think, but if it were not? And I get up, and put on my boots.` },
          ],
        },
      ],
      make: {
        kind: "bow",
        title: "A line across the pass",
        start: `The true harp will stand across the whole throat, from ice to ice. So the first string must fly. There is a ring on the far side, the size of a plate. Hit it.`,
        mid: [`The wind is at four. It wants your hat.`, `Breathe out. Then. Not before.`, `Ying Xue has wagered against you. She has wagered with Us.`, `Lower. The ice throws it up.`],
        splendid: `Through the ring. We have won a hawk’s hood and two weeks of Ying Xue’s silence. We do not expect to be paid the second.`,
        fair: `It is across. It is through a boot that somebody had left there, but the boot is on the correct side. We shall draw the line from the boot.`,
        poor: `The far glacier is now well provided with arrows. Ying Xue walked over with the string between her teeth, and has bowed to you from the other side. Do not look at her. It encourages her.`,
      },
      close: {
        place: WATCH,
        pages: [
          `That night it blows a seven. It has somebody’s shirt. The gate groans on its weight, and lifts by the width of a finger, and drops, and the strings behind it don’t make a sound.\n\nAll along the bunks people are lying with their eyes open, waiting. Nothing. Snow ticks at the shutter. A man laughs once, out loud. Then, all together, like a tree coming down, two hundred of them fall asleep.`,
          `You find her on the wall. She’s got her back to you. The snow has been settling on her shoulders for some time, and she hasn’t noticed it.\n\nHer lips are moving. There’s a beat in it, as steady as feet: seven beats, a breath; nine beats, a breath. You can’t catch the words. You think that they might be names. Then a board creaks under you, and she stops.\n\n“What were you counting?” “The stairs,” says Leng Shuang. There aren’t any stairs. You can both hear that. You can see it surprise her, how loud a thing it is, from that side.`,
          `“That was a lie,” says the Queen, “and it was Ours.” She seems about to go on. But down in the white, below the gate, where no one ought to be at that hour, somebody has begun to swear.\n\nIt’s a sledge. There’s no lamp on it. There’s a dog, and behind the dog there’s an old woman, wrapped in so many skins that she’s as broad as she’s high. “Who’s been hurting that wire?” she shouts. “I heard it four valleys off! I said to the dog, that’s starsteel, and some butcher’s drawn it cold!”\n\nBeside you there’s a clatter. Captain Ruan has dropped his spear. “Grandmother,” he says.`,
          `She’s ninety. She’s made every good blade in the highlands for seventy years. She’s brought her own stool, and she doesn’t kneel; she plants it in front of the Queen of Frostveil in the watch-house yard and sits down on it.\n\n“They say it’s a harp,” says Grandmother Ruan. “Who’s it for?” “For the lost,” says Leng Shuang. “Oh, them. Which ones?” The old woman’s got eyes like awls. “We lost one, out of our house. My great-grandson. He’s down in that Book of yours.” Nobody speaks. By the gate, the Captain’s picking up his spear, and he seems to be finding it difficult.`,
        ],
        ask: "The Queen has gone so still that the frost has started up the wall behind her. So it’s you the old woman turns to. She looks you over from the boots upwards. “And what are you for, then?” she says. “{nick}?”",
        answers: [
          { label: "“I hold the other end.”", tone: "righteous", reply: `“Of what?” “Whatever it is.” She grunts. She gets hold of your hand and turns it over, and runs a thumb like a rasp along the palm. “Bit soft,” says Grandmother Ruan. “But it’s been used.” She gives you the end of a coil of wire, there and then, and walks away with the rest; and you find that you’re leaning back with your whole weight against a woman of ninety, and losing.\n\nLeng Shuang lets out her breath. You’d hear it if you were close to her, and you are. “We would have said the same,” she says, for your ear only. “With fewer words.”` },
          { label: "“I’m the Queen’s ear. She’s mislaid hers.”", tone: "demon", reply: `It gets a bark of laughter. It’s like a hammer dropped on a stone floor. “Has she? Her mother couldn’t sing either. She came to my forge once, and sang at a horse, and it sat down.”\n\n“She sang?” says the Queen. It comes out in quite a different voice. Everybody looks somewhere else. “I did not know that. I had thought that I remembered...” She closes her mouth. “What did she sing?” “How should I know?” says Grandmother Ruan. “I was busy with the horse.” But she looks a little longer at the girl in the crown. “It’ll come to me,” she says. “Where’s this butchery of yours?”` },
          { label: "“Tonight, I think I’m for carrying your anvil.”", tone: "neutral", reply: `It’s on the sledge under the furs. It’s the size of a calf. “That’s right,” says Grandmother Ruan, and lights a pipe to watch.\n\nIt takes you a long time to get it across the yard. The Queen walks beside you with the lamp. She doesn’t offer to help, since she’d have to be asked; but at the doorstep, where the ice is worst, there’s suddenly a crust of rough snow under your boots that wasn’t there before. “You are welcome,” says Leng Shuang to the air in front of her. From the yard comes an old voice. “Mind the paint, {nick}!” There isn’t any paint.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Which Was Music",
      open: {
        place: HALL,
        pages: [
          `“It can’t be just any noise,” says Grandmother Ruan. She’s got her stool in the middle of the throne hall, and she’s eating a radish. “Wind can moan. Wind’ll do you a lovely chord. Put a man out in the white, half dead, and he hears a moan, and he thinks, that’s wind. And he’s right, and he lies down.” She points the radish. “But it can’t do a tune. It’s never had the patience.”\n\nShe’ll make you a wheel, then, with pegs in it, and five doors. The wind turns the wheel; the pegs lift the doors; and five strings speak one after another. Five notes, over and over. “So,” she says. “What tune?”`,
          `It’s remarkable how fast that gets about. By noon the garrison has split. The day watch are all for “The Fat Widow”. It’s about a hill. It isn’t altogether about a hill. The night watch have voted, to a man, for “Sleep, My Little Avalanche”, and several of them had to stop and blow their noses. And the kitchens say it’s perfectly simple, what does anybody walk towards? Drum-Corporal Yu has knocked a clerk’s hat off in the matter. There’s been a scuffle on the stairs, with ladles.\n\n“Then it will be heard,” says the Queen, “in the proper form.”`,
          `So they come before the ice throne, one faction at a time, and sing at her.\n\nIt lasts for an hour. The day watch stamp. The night watch hold hands. The kitchens have only got the five notes, *sup-per’s ON, you lot*, but Old Dou gives them everything she has, and a chandelier rings. Leng Shuang sits through it all with her hands on the armrests. When it’s over she’s silent for some time. Then she gives them back all three, from the beginning, without a slip: the stamping, the nose-blowing, the wrong entry in the second verse, and a man at the back who’d whispered, “I need to go.”\n\n“That is what We heard,” she says. “Which of it was the music?”`,
        ],
        ask: "Nobody laughs. They’ve begun to see that she means it. “We cannot judge this,” the Queen tells you, in front of all of them. It isn’t a thing you’ve ever heard her say. “You are Our ear. If you were lying in the snow, which would make you get up?”",
        answers: [
          { label: "“The Fat Widow.”", tone: "demon", reply: `The roar brings down two icicles. “It’s five notes that everyone in this country learned behind a barn,” you tell her, over the din. “Nobody could hear that and think it was the wind. And nobody could die to it. They’d be ashamed.”\n\nShe turns that over. “You would get up,” says the Queen, “out of embarrassment.” “I’d get up to see who was singing it.” “Hm.” She raises one finger, and there’s silence. “It is so decreed. ‘The Fat Widow’.” And then, as the clerk dips his pen: “We should be glad if someone would tell Us what it is about. We had thought that it was a hill.” Nobody will meet her eye.` },
          { label: "“The Little Avalanche.”", tone: "righteous", reply: `The night watch don’t cheer. They only go rather red. “It’s what you’d hear if you were four years old, and somebody was coming to see if you’d kicked off the blankets,” you say. “The wind never sounded as if it knew your name.”\n\n“It is a song for making people sleep,” says the Queen. “We wish them to wake.” She’s quite right, and it’s Captain Ruan who answers. He’s never been known to speak in council. “They don’t sleep, though, Majesty,” he says to the wall. “They get up for a drink of water. They always get up.” She looks at him for rather a long time. “It is so decreed,” says Leng Shuang.` },
          { label: "“Supper.”", tone: "neutral", reply: `“HA!” says Old Dou. “Tao had a sack on his head,” you say. “He had lamps and he had bells. And every time he walked straight to the ladle.” All the clerks look at Tao, and he drops his pen.\n\nYou see it go in. “It was somebody,” says the Queen slowly. “The bells are not anybody. He walked towards somebody.” She has got up from the throne; she doesn’t seem to know it. “It is five notes and it says that there is a table, and that you are late for it.” She says it over under her breath, *sup-per’s ON, you lot*, as grave as a prayer. “It is so decreed,” says Leng Shuang.` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 2, use: "five small doors that must not warp" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "bearings, so the wheel turns quietly" },
        { kind: "dish", key: "frostplum_stew", qty: 4, use: "to reconcile the choirs" },
      ],
      beside: { skill: "logging", minutes: 25 },
      asides: [
        {
          id: "lengshuang_u3a",
          line: `The harp must have a box to sound in. Han has nothing long enough. I have. It is twenty feet of spruce, three hundred years old, without a knot. My uncles sat round it. It was the council table.`,
          replies: [
            { say: "You’re going to saw it up?", back: `Down the middle. I have wanted to know for ten years whether there was anything in it. They sat at that table for my whole life and spoke about me as though I had been a bridge. *She tests the edge of the saw on her gauntlet.* I was under it. I had a book.` },
            { say: "What will the council sit at?", back: `They may stand. The meetings have already grown shorter. *She thinks.* I should have done it years ago. I believed that one had to have a table, to be a council. It turns out that one only has to have a door.` },
          ],
        },
        {
          id: "lengshuang_u3b",
          line: `Grandmother Ruan called me “girl” this morning. She said, “Hold that, girl.” The Minister of Rites fainted. I held it. It was hot. Nobody has told me to hold anything since I was twelve.`,
          replies: [
            { say: "What was it?", back: `The end of a wire. She pulls, and one is the wall that she pulls against. She said, “You will do.” *A chip flies.* I have been told by three archivists that I am the light of the north. I did not write that down. I wrote down, “You will do.”` },
            { say: "She doesn’t like you much.", back: `No. It is quite restful. She has some reason, I think, and she is waiting until she has found out what it is. *The saw has stopped in the wood.* She will. She is very thorough. Pull, please.` },
            { say: "Hold this, girl.", back: `*There’s a dreadful pause. Then she takes the end of the log from you, and holds it.* You are not ninety, and you do not have an anvil. We permit it once. *She’s still holding it.* That was the once.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "The council table",
        start: `From this end. It is where First Uncle sat. Keep to the line, and do not stop for anything that you may find in the drawers.`,
        mid: [`That is the place where I was betrothed. Saw on.`, `Someone has carved a yak here. It is quite good.`, `Second Uncle’s gum. Under the edge. All those years.`, `It smells of nothing. I had expected it to smell.`],
        splendid: `It opened like a book. There is not one split in it. Knock on it. *She does so herself, and it booms like a drum.* It never made so good a sound when they were talking.`,
        fair: `It is in two halves, and they are nearly the same half. Nothing useful was ever said at that table. We think it is relieved.`,
        poor: `It fought. It would. We have a good half, and a half that will need glue, and the Minister of Rites has asked whether he may keep the drawer.`,
      },
      close: {
        place: PASS,
        pages: [
          `They raise it on the first clear day: two masts of black ironwood, one on either glacier, and between them, across the whole throat of the pass, five wires that you could tether a dragon with. The box sits under them. You can still see the crest on it. There’s no wind at all; so forty of the Snow Guard take hold of the sail on ropes, and walk backwards, and be the weather.\n\nThe gate rises. The wheel ticks round. Five little doors go up, one after another.`,
          {
            by: "3o",
            say: [
              `And it’s “The Fat Widow”. It’s enormous. It goes out over the snowfields as clear as a trumpet, filthy and magnificent, and comes back off the Spires a moment later, as if they knew it too. Down the valley, one after another, the windows of the upper city are opening. You can see them flash. Somebody’s grandmother has started clapping.\n\nThe Queen isn’t looking at the harp. She’s watching the faces, all along the wall, to find out what it does.`,
              `And it’s the lullaby. You wouldn’t have thought that anything so big could be so gentle. It goes out over the snowfields like a hand smoothing a sheet, and the Spires say it over again, a moment later, further off. Down the valley, one after another, the windows of the upper city are opening. You can see them flash. No one’s calling out. They’re only standing there.\n\nThe Queen isn’t looking at the harp. She’s watching the faces, all along the wall, to find out what it does.`,
              `And it’s supper. It’s supper for the whole of the north, forty feet high, in starsteel. *SUP-per’s ON, you lot.* It goes out over the snowfields, and the Spires shout it on to somebody else. Down the valley, one after another, the windows of the upper city are opening. You can see them flash. A long way off, on the ice road, a line of ore-sledges has stopped, and turned round.\n\nThe Queen isn’t looking at the harp. She’s watching the faces, all along the wall, to find out what it does.`,
            ],
          },
          `So she sees it when you do. Captain Ruan has the gate. His watch has got three hours to run. He listens to it, once through. Then he sets his spear in the rack, and squares it off, and walks away down the steps without being relieved. He’s never done that in his life.\n\nOn her stool in the lee of the wall, Grandmother Ruan takes the pipe out of her mouth. “That Book,” she says. “Our Lei’s in it. ‘Lost on the pass.’ His father wrote it in himself.” She’s looking at the Queen. “I’ve always thought that was a short way to say it.”\n\n“Yes,” says Leng Shuang. “It is short.” And that’s all that she says.`,
        ],
        ask: "She walks back along the wall beside you, and she doesn’t speak until you’re out of hearing. “That was not a lie,” says the Queen. “I listened. It was quite silent.” Her gauntlets are locked behind her back. “I think that it was something worse.”",
        answers: [
          { label: "“What ought the Book to say?”", tone: "neutral", reply: `“A number,” she says straight away. Then nothing. You go the length of the wall and back again.\n\n“You have been told why We read it from the last page,” says Leng Shuang. “They think it is because of you. It is because of you. That is true.” She stops at the head of the stair. “If one begins at the back, and reads until the bell goes, one need not ever arrive at the front.” She goes down the stairs in front of you, one hand on the ice of the wall, and at the bottom she says, without turning round, “It is on the third page.”` },
          { label: "“You owe her a longer answer.”", tone: "righteous", reply: `“Yes,” says the Queen. You’d braced yourself for more than that. “I know what I owe. I can tell you to the day. It is another person’s, also, or half of it is, and he has not said that I may.” She looks along the wall to the rack, where one spear’s standing straighter than the rest.\n\nHer jaw works. “You are thinking that I might order him.” “No,” you say. “No,” says Leng Shuang. “You were not. That was me.” The wind’s getting up; it’s nothing, it’s a two. All the same, she stands and listens until it has gone by.` },
          { label: "Say nothing, and walk her round again", tone: "demon", reply: `You turn her about by the elbow, as if she’d been anyone, and set off again the way you came. A sentry salutes twice, not knowing what else to do. You go round four times. On the fifth she says, “You have not asked.”\n\n“You’d tell me.” “I would,” says the Queen. “I would tell you now, on this step. I can feel it, here, like a bone.” She touches the steel at her throat. “Do not ask me today. Ask me when I have done one thing in that pass that worked.” So you go round again. It’s dark by the time she lets you stop.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "Fifty-Four Cups",
      open: {
        place: HALL,
        pages: [
          `The grandmothers of the three clans have come to the throne hall, and they’ve sat down on the floor. There are eight of them. They’ve got their knitting. In the highlands that’s a siege.\n\n“You’ve hung a tune over the pass, girl,” says the eldest. “On the killing wind.” “Yes.” “Who d’you think is out on a killing wind?” She doesn’t wait. “THEY are. All of them that never came in. You leave the wind be, and they walk about, and they don’t trouble anybody. But you play them a tune, and they’ll come. They’ll come right up to the gate, and they’ll knock.”\n\nThe ministers have all found something to look at. It’s cold in there, even for there.`,
          `“We have considered this,” says the Queen. She has, too. She’s got notes. “If they come, then they come. They are Ours. They were on Our business.” The needles go on clicking. “And who’s to open the gate?” “We will.” “And what’ll you say to them?” That isn’t in the notes. You see her look down for it.\n\n“You can’t have folk in out of the snow, and not give them something,” says another of the old women. She isn’t being unkind. “You can’t stand a dead man in a doorway with his hat in his hand. It isn’t manners. How many’s it for?”`,
          `“Ma’am, I’ll have to go and look it up,” says Tao, scrambling for the ledger.\n\n“Fifty-four,” says the Queen.\n\nIt’s so quick that it’s as if somebody else had said it. Tao’s got his finger on the column. It moves down, and turns the page, and goes on, and stops. “Fifty-four,” he whispers. “In ten years.” He looks up at the throne, and so does everyone else. They’re all thinking of what it says in the almanac. *We know each name.* You can watch it stop being a figure of speech, from one end of the hall to the other.`,
        ],
        ask: "Click, click, go the needles. The eldest hasn’t taken her eyes off the Queen, but it’s you she speaks to. “And you, {nick}? There’s a knock on the gate, and it’s them. What do you do?”",
        answers: [
          { label: "“Open it, and move up on the bench.”", tone: "righteous", reply: `“And if there’s no room on the bench?” “Then I’ll stand.” The needles stop. The eight of them look along the row at each other, and whatever it is that passes down it, it takes some time. “He’s been brought up,” says one of them.\n\nSo it’s to be done properly. Fifty-four cups on the wall, filled, on the longest night; and whoever comes can have a drink, and go home easy, and not have to follow the tune about for ever. “And if nobody comes?” says the Minister of Rites. “Then it’ll be cold tea,” says the eldest, “and you can wash up.”` },
          { label: "“Ask them what kept them.”", tone: "demon", reply: `There’s a gasp from the ministers. Then the eldest lets go of her wool, and wheezes, and beats on her knee. “That’s what I’d say! That’s what I’ve been saying to that man of mine for thirty years. ‘What time d’you call this?’” All eight are at it now. One’s crying. “He’d have some story,” she says. “He always had.”\n\nThe Queen’s looking from one to another of them. She’s got the expression that she had for the harpists. “They would be scolded,” she says to you, low. “They would like that. I had not thought of it.” So there are to be cups, fifty-four, on the longest night. The scolding will be left to the families.` },
          { label: "“I’d want to know their names first.”", tone: "neutral", reply: `“You would,” says the eldest. “And who’s to tell you?” Nobody answers. Up on the ice throne a pair of gauntlets have closed on the armrests, and frost is running down the steps like something spilt.\n\n“There will be a cup for each,” says the Queen. It’s perfectly level. “Fifty-four, on the longest night, on the wall. Each will have the name on it. We will write them.” “You’ll want the ledger, Majesty,” says poor Tao, holding it up. She looks at it as though he’d offered her a map of her own hand. “No,” says Leng Shuang.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ash_obsidian", effort: 2, use: "cups that will not crack in frost" },
        { kind: "resource", key: "ember_thistle", effort: 2, use: "for the tea. They will be cold" },
        { kind: "scroll", key: "spec_frostveil_steppe", qty: 2, use: "so that the grandmothers can sleep" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "lengshuang_u4a",
          line: `Ying Xue gave me this patch. She says that the thistle grows where something warm once lay down. I asked whether that was true. She said, “It’s nice, though.” I have been thinking about it since we came.`,
          replies: [
            { say: "It might be true.", back: `It might. *She works her knife round the root as if it were asleep.* I do not hear a lie in it. I do not hear anything. I had not known that there were things of that kind.` },
            { say: "Is it a help?", back: `I should like it to be a fact. I would put up a marker. *After a time:* It is a help. I looked at that slope for ten years, and what I saw was a place where one could be out of the wind and did not know it.` },
          ],
        },
        {
          id: "lengshuang_u4b",
          line: `One of the old women came back last night, by herself. She had brought me these. *She pulls up her sleeve. She’s wearing wrist-warmers, mustard yellow.* They were for her husband. She had been knitting them for thirty years, and undoing them.`,
          replies: [
            { say: "What did you say to her?", back: `I said, “Is this the correct way up?” It was all that I could find. She turned them round for me. She has very rough hands. *She pulls the sleeve down over them, and then up again.* She said that he had always felt it there.` },
            { say: "They suit you.", back: `They do not. They are the colour of a warning. *She holds one wrist against the snow and looks at it with something like greed.* I have worn them to council. I intend to be buried in them.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Tea for the longest night",
        start: `It must be so hot that it is still hot when they find it. Old Dou will not have me near the stove. You stir. I shall write the names, and I shall not look up.`,
        mid: [`Tan. He took four sugars. Put four.`, `It is boiling. Is it supposed to say that?`, `Not that cup. That cup is for someone left-handed.`, `Nineteen. Twenty. I am not going fast.`],
        splendid: `It was still steaming at the third bell. I went and looked. In the morning they were all full. The one at the end was a little less full. I have not mentioned it to the Minister of Rites.`,
        fair: `It tasted of thistle, and of pot. The clans say that that is right. They say that one should not make it so nice that they stay.`,
        poor: `It stood up by itself, like glue. The eldest tried it, and said, “Well, they’ll not come back for seconds.” Then she patted me. I was not prepared for it.`,
      },
      close: {
        place: PASS,
        pages: [
          `The morning after the cups, somebody has killed the harp.\n\nAll five wires are down, coiled on the snow like things asleep. Grandmother Ruan crouches over the ends with her lamp. “Clean,” she says. “Good shears. He’s done it at the peg, so as not to spoil the wire.” It isn’t the clans; the Queen has asked them, and listened. It isn’t the ministers. She has the harp restrung. Three nights later it blows an eight, and in the morning they’re down again.\n\n“Tonight,” says Leng Shuang, “it will blow an eight.” She looks at you sidelong. “It will be necessary to lie in wait.”`,
          `So you’re lying in the sound-box, on what was once a council table, under one yak-skin. There’s about as much room as there’d be in a coffin made for somebody thinner. Her crown’s off. It’s in your ribs.\n\n“This is practical,” says the Queen, some way below your chin. “Yes.” “One skin is warmer than two.” “It is.” The wind’s feeling at the lid. After a while she says, “I can hear your heart. It is going at a five.” You can hear hers. You’d put it at seven: the washing, and whoever’s holding it. Neither of you says so. Her hair smells of cold and, faintly, of butterscotch. It’s a very long watch, and you’re in no hurry at all.`,
          `It’s past the fourth bell when the ladder takes a weight. There’s no lamp. He knows which rungs talk. A gloved hand comes down on the peg above you, and finds the place without feeling for it, and there’s a small cold sound of shears.\n\nThe Queen puts back the skin and sits up. He doesn’t run. He stands there against the snow-light with his face perfectly still, as it’s been for ten years, and there’s water running down it as if it were a rock in a thaw. “Captain,” she says. Ruan looks at the wire in his hand.\n\n“It’s the wind, Majesty,” he says. “On an eight. It gets in at the gate, and there’s a sort of a knock.”`,
          `You’ve seen Leng Shuang face an army. You’ve never seen her go that colour.\n\n“You have said that to Us before,” she says.\n\n“Yes, Majesty.” Nobody moves. The gate lifts by a finger’s width on its weight, and drops, and lifts, and drops: *tock*. *Tock*. *Tock*. And you see that the two of them aren’t looking at the harp at all, or at each other. They’re both of them looking out over the wall, at the same bit of dark. Then he turns the shears round, and holds them out to her by the blades.`,
        ],
        ask: "She doesn’t take them. You don’t think that she can. She’s shaking, very slightly, all over, like the wire.",
        answers: [
          { label: "Take the shears yourself", tone: "righteous", reply: `He lets you have them. His fingers have to be told, one at a time. You shut the blades and put them inside your coat, and then, since he’s still standing there with his hand out, you put the end of the yak-skin into it.\n\n“Sit down, Captain,” you say. He sits. There’s no room, so he’s practically in the Queen’s lap. The three of you stay there with your backs against the old crest, and look at the snow coming down out of nowhere. No one says a word till it’s light. Then Leng Shuang says, “Go and fetch the Book, Ruan,” quite gently, and he goes.` },
          { label: "“What did it say, Captain, the first time?”", tone: "neutral", reply: `He opens his mouth. It’s a while before there’s anything in it. “Three,” says Ruan. “And then it stops. And then three.” “Ruan,” says the Queen. “I told her Majesty that it was the wind.” “RUAN.” “I’d the watch, sir,” he tells you, earnestly, as if this were a report. “I was asked, and I’d the watch, and I said.”\n\nShe has got to her feet in the box. She’s in her socks. They’re orange. She puts out one steel hand, and takes the Captain of the Snow Guard by the sleeve, like a child at the edge of a road. “Bring the Book,” she says to him. “Not you alone. We shall both bring it.”` },
          { label: "Stop the gate with your boot", tone: "demon", reply: `*Tock*, it goes, and *tock*, and then you’ve got your heel jammed in under it, and it stops. The weight comes down on your foot. It’s a good heavy weight. It would take a nine to lift it.\n\nAnd in the quiet they both of them breathe in, as though they’d had their heads held under water. “Leave it there,” says the Queen. “Please.” You’ve never heard her use that word. “I need only a moment. I shall want to say something, and I have not ever said it.” So you stand on one leg in a gale, and you’d stand there till spring. “Get the Book, Ruan,” says Leng Shuang.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "Three Hundred Paces",
      open: {
        place: WATCH,
        pages: [
          `It’s the third page. There are seven names on it in red, and after each of them, in a sergeant’s careful hand, *Lost on the pass.* She doesn’t look at it. She looks at the lamp.\n\n“I had been Queen for nineteen days,” says Leng Shuang. “The Ninth Patrol was due at dusk. It was white. So I said that I would hold the lamp. I thought that that was what one did. I stood on that wall, there, and held it up. All night. I changed hands.” She holds out her right arm, a little above the shoulder, to show you; and you see that it knows the height. “They could not have seen it from as far as you are from that door. No one liked to tell me.”`,
          `“At the fourth bell I heard something. It was small. It came, and stopped, and then it came again. I said to the sergeant next to me, ‘What is that?’”\n\n“And I said, ‘It’s the wind, Majesty,’” says Ruan. He’s at the end of the table, at attention.\n\n“It did not ring,” she says. “When people lie to me, it rings. He was not lying. He was tired, and it was the wind for all that he knew. But I had heard it. And I thought: I am twenty-two, and they are all looking at me to see if I am a girl who hears things. A queen does not ask twice. My uncles had taught me that. So I did not ask twice.”`,
          `Outside it’s blown itself out. You can hear the yaks breathing in the stable.\n\n“Old Lin found them in the thaw,” says the Queen. “They had put the youngest in the middle. They were three hundred paces from the gate. Sergeant Hu Da. Shi Bo. Shi An, his brother; they shared a blanket. Tan. Gou, who was sixteen. Wen, who whistled. And Ruan Lei, who kept the rear. He had a mess tin on his knee, with the bottom beaten in.” She isn’t reading it. It has a beat, as steady as feet. “He was the Captain’s boy.”\n\nRuan says, to the wall, “I wrote ‘the pass’. I ought to have written how far.” “I signed it,” she says.`,
          `“I say them at night,” says Leng Shuang. “All fifty-four, in the order that they marched. I have never told anyone. It would have sounded as if I wanted something for it.” She pulls the lamp a little nearer, and the flame shakes and gets hold of itself. “I still have it. The sound. I can keep one for years, if I say it over. There is a voice that I ought to have said over, and I did not know it in time. But I have this. I do not know what music is. I know that one. I could give it to you now, as it was. And I never have.”`,
        ],
        ask: "The three of you look at the page. It’s got very little on it. From the yard comes the tap of a hammer: an old woman, up before it’s light, mending what somebody cut.",
        answers: [
          { label: "“You could tell her tonight.”", tone: "righteous", reply: `“Yes,” says the Queen, and shuts the Book. And that’s all, for a bit. You’ve noticed that about brave people; they’re slow to stand up.\n\n“I have rehearsed it,” she says. “I had a version with the weather in it.” “I’d one where I’d got a cold,” says Ruan. It’s the nearest thing to a joke that anybody’s ever had from him. They look at one another, and then quickly away. “We shall do it when the wire is finished,” says Leng Shuang. “Not before. She would only say that we had come to get out of the work.”` },
          { label: "“Say the rest of them. I’d like to hear.”", tone: "neutral", reply: `She does think of refusing. Then she takes a breath, as you would before cold water, and says them. Ruan stands with his head bent. It takes about as long as it takes to walk round the wall. There’s a Pang in it, who was afraid of the dark. There’s a woman called Seven who wasn’t anybody’s seventh. Two of them had quarrelled that morning.\n\nAt “fifty-four” she stops. You’ve heard her stop there before. This time her voice goes on a little by itself, with nothing to say. “It is different,” says the Queen, when she can. “It is a good deal louder, with people in the room.”` },
          { label: "“You asked. He answered. Then you both stopped.”", tone: "demon", reply: `It lands like a slap. Ruan’s head comes up. “Sir,” he says, “she was only...” “Let him,” says the Queen.\n\n“You’ve each been guarding the other’s half of it for ten years,” you say, “and he’s cutting wires in the dark, and you’re telling me that you count stairs. What’s it for? Who’s it kept warm?” It’s very quiet. She’s got two spots of red, high up on her face. “No one,” says Leng Shuang. And then, in a voice that’s got a crack right across it, “Captain. I should have asked you if you had slept.” “No, Majesty,” says Ruan. “Not a lot.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "nether_silver", effort: 2, use: "to splice what was cut" },
        { kind: "resource", key: "dreamshade", effort: 1, use: "one night’s sleep, for the Captain" },
        { kind: "dish", key: "frostfin_sashimi", qty: 3, use: "Grandmother Ruan must not be told fasting" },
      ],
      beside: { skill: "scribing", minutes: 30 },
      asides: [
        {
          id: "lengshuang_u5a",
          line: `I am making a map. Where each of them was found. Han’s ledger gives it, and Old Lin remembers the rest. One puts a dot. I have always had it as a list. It is quite another thing, as a place.`,
          replies: [
            { say: "What does it show?", back: `Look. *Her pen goes round the gate in a half ring, without touching the paper.* All these. Forty-one. If one stood on the wall and dropped a pan, they would have heard it. They were not lost. They were nearly home, and it was very quiet.` },
            { say: "Take your time over it.", back: `I am. This one is Pang. *A dot, very small and round.* I find that I do not want to put him so close to the crevasse. I have moved him a little. Then I moved him back. It must be right, or it is of no use to the next.` },
          ],
        },
        {
          id: "lengshuang_u5b",
          line: `Captain Ruan slept for fourteen hours. I sat outside the door. I had a report to read. The lieutenants came past on their toes, and I said to each of them, “He is asleep,” as if I had done it myself.`,
          replies: [
            { say: "How is he?", back: `He came out with a crease on his face, from the pillow. I had not known that it could take a mark. He said, “Was it a quiet night, Majesty?” I said that it was. *She rules a line.* He said, “Good.” That was the whole of it. It was a long conversation, for us.` },
            { say: "And when did you last sleep?", back: `*She goes on inking.* You are not to use the dreamshade upon Us. We have counted the leaves. *Later, not looking round:* If I were to put my head down here, on this end of the table. For the time that it takes the ink to dry. You would stay?` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Where they were found",
        start: `I shall read it out, and you will find the place. The bearing first, then the paces. We will do them in order. They are used to it.`,
        mid: [`North by a hand. Two hundred and ten.`, `He was sitting down. Mark it so.`, `No. Further. He had got further than that.`, `That one had taken off her boots.`],
        splendid: `It is exact. One could walk by it. *She keeps both her hands flat on the paper, to either side of the pass.* I had thought that I could not look at it. It is a small valley, with people in it.`,
        fair: `There are two of them that I am not certain of. I have put them as near to one another as I dared. They were friends.`,
        poor: `We have blotted the east side. Old Lin came and drew it again, with his thumb, in flour, on the bread board. I copied that. He did not need the ledger either.`,
      },
      close: {
        place: { art: "halls/artifact_forge_3", name: "Grandmother Ruan’s Forge, on the Pass" },
        pages: [
          `The wire’s finished. It’s midnight. Grandmother Ruan is wiping her hands on her apron when they come in, side by side: the Queen of Frostveil and the Captain of the Snow Guard, like two children who’ve broken a window. You stay by the door.\n\nThey’ve agreed that he’ll begin. He can’t. So it’s Leng Shuang who tells it, standing up, with her hands behind her. She doesn’t put any weather in. She says the lamp, and the fourth bell. She says, “I heard him.” She says, “It was three hundred paces.” When she’s finished there’s only the fire.\n\nThe old woman puts down the rag. She walks up to the Queen, and hits her across the face with her open hand.`,
          `It isn’t much of a blow. She’s ninety. She has to reach. Then she does the same to Ruan. He’d bent down for it.\n\n“Ten YEARS,” says Grandmother Ruan. She’s breathing hard. “I’ve had him wandering about on that glacier for ten years! I thought, did he fall? Did he lie there? I’ve been out on it with the dog!” She sits down on the anvil, all at once, like something being put down. “He was at the gate,” she says. “He’d got to the gate.”\n\nNobody goes to her. Nobody knows if they’re allowed. The dog gets up, and turns round, and lies down across her feet.`,
          `“What did it sound like?” she says by and by.\n\nThe Queen’s cheek is red. She takes off one gauntlet. She has to try twice to find the catch. Then she bends down to the edge of the bench and knocks on it with her bare knuckles. It’s three, quite light, and a stop. It’s as long as a breath. Three, and a stop. It’s so exact that you’d swear there was tin in it.\n\nThe Captain makes a sound. But it’s the grandmother you’re watching. Her whole face has come open. “Oh, you daft boy,” she says. “That isn’t a signal. That’s my DOOR.”`,
          `“That’s how he always did it. From so high. I’d say, ‘Who’s that?’, and he’d say, ‘It’s only me, Gran.’ But he’d knock and then he’d wait. He’d lovely manners. He never knocked over the top of a person.” She wipes her nose along her arm. She’s looking out of the door, to where the wheel stands black above the wall. You see the tears stay where they are, and the smith come up from underneath.\n\n“It doesn’t wait,” says Grandmother Ruan. “Your harp. It goes round and round, like a fool at a wedding, and never draws breath. He could be out there now, knocking his heart out. How’d you ever HEAR him, girl, with that row on?”`,
        ],
        ask: "Leng Shuang’s lips have parted. Ten years, a flour sack, a wall and four hundred bells; and it’s so simple. The old woman jerks her head at the pair of them. “Look at that,” she says to you. “Like two wet cats. What would you do with them, {nick}?”",
        answers: [
          { label: "“Give them each a file.”", tone: "righteous", reply: `“Hm!” says Grandmother Ruan. She gets down off the anvil. She slaps a file into the Queen’s hand and another one into the Captain’s, and hauls the great peg-wheel into the light. “There’s five pegs,” she says. “Then there’ll be a gap, the same again, with nothing in it. You’re going to cut me a hole in the tune, the two of you. Neat. And if I see one burr on it, you’ll start over.”\n\nThey sit down on the floor, on either side of it. It’s a long time before either of them looks up. When you leave she’s standing over them with her pipe. “Not like THAT, girl,” she’s saying. “Shove up, I’ll show you.”` },
          { label: "“Feed them. Then shout some more.”", tone: "neutral", reply: `“I’ve not finished, either,” she says. “Don’t think I have.” But she gets out bread, and the fish that you brought, and a knife. She gives Ruan the biggest bit, without looking at him. Then she’s stuck. She stands there holding the next, with her mouth working. She holds it out.\n\nThe Queen of Frostveil takes it in her bare hand. She eats every crumb of it, standing up, with a palm-print on her cheek. “When you’ve swallowed that,” says Grandmother Ruan, “there’s a wheel wants a hole cut in it. Five pegs, and then five of nothing. So as we can hear.” She blows her nose. “He didn’t like fish,” she says.` },
          { label: "“They’ve been out there ten years. Let them in.”", tone: "demon", reply: `She doesn’t answer you. She goes on looking. The fire falls in on itself. Then she leans over, with a grunt, and raps on the side of the anvil, three, not hard. She waits.\n\nIt’s Ruan who sees it first. He puts out his hand to the bench. He knocks, three. His boy must have sounded like that. “Who’s that?” says Grandmother Ruan. “It’s only me, Gran,” says the Captain of the Snow Guard. And then the three of them are all in a heap by the anvil, with the dog on top, and somebody’s crown goes rolling away across the floor and fetches up against your foot. You go outside, and hold it for a while.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "What Is That?",
      open: {
        place: WATCH,
        pages: [
          `“Dusk, tomorrow,” say the star-readers. They’ve never been so unhappy to agree. The Third Patrol went out on Monday to the far cairns, seven of them. They’re due back at dusk, tomorrow.\n\nThe Queen has the roster in front of her. She wrote it. “Sergeant Mu,” says Leng Shuang. “Kang. The two Liangs. Medic Qiu. Bo Yue, who has a bad knee and thinks We do not know. Recruit Nan has the rear.” It’s got a beat to it already. You see her hear that, and stop, and put her hand flat over the paper as if she could keep it from joining on to the rest.\n\nYing Xue’s hawk has gone up twice, and been blown back. So she’s taken her skis, and gone to look along the east ice.`,
          `So there’s a night and a day. Grandmother Ruan’s up on the wheel with a lamp in her teeth, seating the last peg next to the gap. In the kitchens Old Dou’s got every stove lit and isn’t speaking. Captain Ruan’s checking rope. He’s done it four times. “Six hundred paces, sir,” he tells you. “That’s all the good rope there is in the north.”\n\nDrum-Corporal Yu has asked whether the choirs ought to stand down. The Queen says that they may do as they please. They’ve all gone up on the wall. They’re standing about up there in the cold in two groups, not looking at each other, clearing their throats.`,
          `The Minister of Rites has come through the snow in his slippers to say that it’s out of the question. “A queen doesn’t go out on a rope, Majesty! There are two hundred men here. If anything were to... the realm...”\n\n“Yes,” says Leng Shuang. She’s taken off the crown. She’s looking about for somewhere to put it that isn’t the floor. “We held the lamp,” she says to him. “It was correct. Everybody told Us so.” In the end she gives it to Tao. He stands there with it in both arms, and you can see that for once in his life he isn’t going to drop something.`,
        ],
        ask: "“We shall try it now,” says the Queen, “so that it is not strange to Us tomorrow.” She ties the rope on. It’s a good knot. Then she turns to you with the rest of the coil across her two palms. She doesn’t ask. She hasn’t been taught how, but she’s holding it out.",
        answers: [
          { label: "Tie on, two paces behind her", tone: "righteous", reply: `“Two paces,” says the Queen. She checks your knot, and pulls it tighter, and goes on holding the end when there’s no more need to. “If I fall, you will be pulled. If you fall, I shall be. It is a poor arrangement. A sensible person would send two people who did not mind so much about each other.”\n\n“Shall I fetch one?” “No,” says Leng Shuang. She pulls your hood forward, and does up the top button, which nobody ever does up. “It is so decreed,” she says to the button.` },
          { label: "Tie on in front", tone: "demon", reply: `“You do not know the ground,” she says. “No. But I’m bigger, and I’ll break the wind.” “You will walk into the crevasse.” “Then you’ll know where it is.” There’s a sort of shiver at the corner of her mouth.\n\n“That is the worst plan that has ever been laid before Us,” says the Queen, “and We have had three uncles.” But she lets you go in front, and she takes a turn of the rope round her own fist, close up, so that there’s hardly an arm’s length between you. “Left,” she’ll say, “when I say left. You will not argue.” You promise. She listens to it, and seems content with the sound.` },
          { label: "Tie on beside her, and take her hand", tone: "neutral", reply: `Side by side is wrong. Every drover knows it. If one goes in, you both do. She opens her mouth to tell you so, and looks down, and your glove’s round her gauntlet.\n\n“We shall have only one free arm each,” says Leng Shuang. “Which would you like?” She gives it some thought. She’s left-handed when nobody’s watching. “The left,” she says. So you change over. Behind you Captain Ruan ties the end of the rope round the gatepost, and then round himself. He looks at the two hands, and his face doesn’t move at all. “Very good, Majesty,” he says.` },
        ],
      },
      needs: [
        { kind: "resource", key: "storm_iron", effort: 1, use: "cleats, for two pairs of boots" },
        { kind: "resource", key: "kui_hide", effort: 2, use: "a coat, big enough for one more" },
        { kind: "dish", key: "ember_heart_roast", qty: 3, use: "stays hot against the ribs all night" },
        { kind: "pill", key: "flameCorePill", qty: 2, use: "one each, if it comes to that" },
      ],
      beside: { skill: "forging", minutes: 35 },
      asides: [
        {
          id: "lengshuang_u6a",
          line: `Recruit Nan sang for the night watch. He was asked to stop. He hiccups upon the beat, whether there is one or not. I put him at the rear because he walks well. I have been looking at the word “rear” since this morning.`,
          replies: [
            { say: "You’d put him there again.", back: `I would. He is the best walker of the seven. It is the right place. *The hammer comes down.* It was the right place for Lei. I do not find that it helps. Hit that, please. On the glowing part.` },
            { say: "What’s he like?", back: `Nineteen. He sends his pay to an aunt. He dropped his spear on my foot in the spring and said “Bless you”. *Her mouth starts to do something, and doesn’t.* You see? I know a great deal about him. I would rather not have to know it by heart.` },
          ],
        },
        {
          id: "lengshuang_u6b",
          line: `It is at a five. Grandmother Ruan has stopped calling me “girl”. She called me “Shuang”, and told me to mind my fingers. I do not know when that happened. I would like to go back, and be listening.`,
          replies: [
            { say: "What does it sound like?", back: `*She gives it to you: an old voice, cross, with smoke in it. “Mind your fingers, Shuang.” You’d swear that there was someone behind you. She stands with her head bent, hearing it.* My mother used to put it in that part of the sentence. At the end. I had forgotten where it went.` },
            { say: "Mind your fingers, Shuang.", back: `*She does hit her thumb, then. She stares at it.* You did that on purpose. *She puts the thumb in her mouth, gauntlet and all, like anybody, and says round it:* Again. When this is over. Not now, I am holding a hammer.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "The gap in the wheel",
        start: `Five pegs, and after them the same again with nothing in it. She says that the nothing must be as well made as the rest. You hold it, and I shall count.`,
        mid: [`Three. Four. Five. And now, wait. Good.`, `It is at a six. Do not look at the window.`, `She says there is a burr. There is always a burr.`, `This is the first time that I have made a silence on purpose.`],
        splendid: `It turns, and it speaks, and it stops, and one leans forward. Even the dog did. Grandmother Ruan has gone outside. She says that it is the smoke.`,
        fair: `The gap is a little long. We were about to correct it. Captain Ruan said, “Leave it, Majesty. They’ll be slow, with the cold.” So We have left it.`,
        poor: `It limps. It sings, and it stops, and starts again as if somebody had trodden on it. “They’ll know it’s us, then,” says Grandmother Ruan. It is at a seven. There is no more time.`,
      },
      close: {
        place: PASS,
        pages: [
          {
            by: "3o",
            say: [
              `“Majesty,” says the old drover. He’s come up from the stable, and he’s got his hat in his hands. “The yaks have sat down.”\n\nAnd there isn’t a pass any more. It’s gone, the masts and the wall and your own arm. Then, somewhere over your head, the weight goes up with a groan; and out of all that howling, huge and brazen, come five notes of “The Fat Widow”. And then they stop. Two hundred people lean out over the wall, and hold their breath, and listen. There’s nothing. Five notes. Stop. Nothing. You don’t know how many times. You’ve never heard anything so loud as that gap.`,
              `“Majesty,” says the old drover. He’s come up from the stable, and he’s got his hat in his hands. “The yaks have sat down.”\n\nAnd there isn’t a pass any more. It’s gone, the masts and the wall and your own arm. Then, somewhere over your head, the weight goes up with a groan; and out of all that howling, clear and slow, come five notes of a lullaby. And then they stop. Two hundred people lean out over the wall, and hold their breath, and listen. There’s nothing. Five notes. Stop. Nothing. You don’t know how many times. You’ve never heard anything so loud as that gap.`,
              `“Majesty,” says the old drover. He’s come up from the stable, and he’s got his hat in his hands. “The yaks have sat down.”\n\nAnd there isn’t a pass any more. It’s gone, the masts and the wall and your own arm. Then, somewhere over your head, the weight goes up with a groan; and out of all that howling, as big as a house, somebody calls you to supper. And then it stops. Two hundred people lean out over the wall, and hold their breath, and listen. There’s nothing. Five notes. Stop. Nothing. You don’t know how many times. You’ve never heard anything so loud as that gap.`,
            ],
          },
          `“What is that?” says the Queen.\n\nThe sentry next to her is a kind man. He’s got children. “It’s only the wind, Majesty,” he says.\n\nFive notes go by. They stop. And Leng Shuang, who has never in ten years put a question twice to any living soul, says, “What is that?”\n\nEvery head on the wall comes round. Captain Ruan has pulled off his helmet. The snow’s going into his ears. The harp speaks, and it stops; and there, down in the bottom of the white, so small that you might have thought it, is a tin. Three, and a wait. Three, and a wait. “That’s somebody’s supper things,” says Ruan, and his voice breaks clean in half. “That’s a mess tin, Majesty!” But she’s already over the wall.`,
          {
            by: "6o",
            say: [
              `She doesn’t look for them. There’s nothing to look with. She walks for five notes and stands for five, turning her head, and you walk and stand behind her. Two paces off she’s only a tug on a rope. Then the tug says, quite calmly, “Here,” and you fall over Sergeant Mu.\n\nThey’re all on one string. It’s wool. She has unravelled everything she’d ever knitted, socks and shawls and somebody’s hat, and tied them together by the wrists, and beaten a tin with a spoon for two hours. “I heard it stop,” says Mu. Her lips are blue. “I thought, that’s manners. That’s someone who wants telling.” The Queen’s going down the line with her hand out. She touches each face, and says the name. She says six.`,
              `“Left,” says the rope, and you go left. You walk for five notes and you stand for five, and you’re the prow, with the whole weight of the wind on your chest; and she steers you from behind with one fist, turning her head, listening. “Left. Again. Stop.” You put your foot down on something that says “Ow.” It’s Sergeant Mu.\n\nThey’re all on one string. It’s wool. She has unravelled everything she’d ever knitted, socks and shawls and somebody’s hat, and tied them together by the wrists, and beaten a tin with a spoon for two hours. “I heard it stop,” says Mu. Her lips are blue. “I thought, that’s someone who wants telling.” The Queen’s going down the line with her hand out. She touches each face, and says the name. She says six.`,
              `You walk for five notes and stand for five. You can’t see her. You’ve only got the hand. It’s how she talks to you: a pull, a stop, two quick squeezes that mean *did you hear?* And then it clenches so hard that the steel bites, and drags you down on your knees in the snow, among a lot of legs. It’s Sergeant Mu.\n\nThey’re all on one string. It’s wool. She has unravelled everything she’d ever knitted, socks and shawls and somebody’s hat, and tied them together by the wrists, and beaten a tin with a spoon for two hours. “I heard it stop,” says Mu. Her lips are blue. “I thought, that’s someone who wants telling.” The Queen’s going down the line with her free hand. She touches each face, and says the name. She says six.`,
            ],
          },
          `The end of the wool’s in the snow. It’s got a loop in it, the size of a wrist.\n\nAnd over your heads the harp says three notes, and grinds, and stops, and doesn’t begin again. The wheel’s iced up. There’s nothing now but white. You couldn’t say which way’s the gate. Six people look at the Queen. You feel her take a breath to say “Seven” again.\n\nThen, a long way off, behind you, out of tune, somebody takes up the fourth note, and the fifth. It’s Captain Ruan. He’s never sung in his life. It’s frightful. And then it’s the day watch and the night watch, two hundred of them on that wall, bawling into the storm with everything they’ve got. Five notes. And they stop. And they WAIT, the whole two hundred. And in the gap, off to the right, something goes “*hic*”.`,
        ],
        ask: "She lunges for it, and is jerked back off her feet. It’s the rope. That’s six hundred paces; that’s all the good rope in the north. She lies there in the snow at the end of it with one arm stretched out, and turns her face to you. “Tell me,” says Leng Shuang.",
        answers: [
          { label: "“Untie us. Go by the singing.”", tone: "righteous", reply: `It’s against every law of the ice. She has the knot off before you’ve finished. Sergeant Mu takes the end. And you walk off the edge of everything, holding on to each other’s coats, with that terrible choir at your backs. As long as it’s behind you, you know where behind is.\n\nForty paces out he’s sitting bolt upright in a drift with his spear across his knees. “I couldn’t feel the wool, Majesty,” says Recruit Nan. “So I thought I’d better st... *hic*... stay where I was put.” The Queen gets down in front of him. She takes his face in her two hands. “Nan,” she says. “Seven,” and then she can’t say any more. You put him between you, in the big coat, and turn round, and go home towards the worst singing in the world.` },
          { label: "“Stand still. Make him come to us.”", tone: "neutral", reply: `“He is nineteen, and he cannot feel his feet,” she says. “He’s got ears.” She stares at you. She gets up on her knees, at the very end of the rope. The choir stops; and into the gap, into the teeth of it, the Queen of Frostveil sings.\n\nShe has it exactly. It’s Drum-Corporal Yu, stamp and all. “*Hic*,” says the dark. She does the night watch. She does Old Dou. “*Hic*,” it says, nearer. She does his aunt; you’ve no idea where she got his aunt. And a shape comes wading up out of the white with its spear at the slope, and walks straight into her, and stops. “Recruit Nan reporting, Majesty,” it says. “Is that... were you ALL there?” She’s got both arms round him. “Seven,” says Leng Shuang into his hat. “Yes. We were all there.”` },
          { label: "Lie down, and be the rest of the rope", tone: "demon", reply: `You go out past her, flat on your belly, and get your fingers under the edge of a buried stone. “Hold my boots.” She holds your boots. Mu takes hers. There’s wool round somebody, and a belt, and Medic Qiu; and the whole Third Patrol pays itself out over the snow, hand to ankle, an arm’s length at a time, towards a hiccup.\n\nYour hand closes on a foot. It kicks you. “Who goes there?” squeaks the foot. “It’s only me,” you say, and hear, from behind you, the length of a woman away, a noise like ice going out of a river. She’s laughing, or else it’s the other thing. “PULL, Captain!” shouts Leng Shuang down that long, long line. “Seven! I have SEVEN! PULL!” And from the other end two hundred people stop singing, and do.` },
        ],
      },
    },
  ],
  evening: {
    title: "Wind at Nought",
    place: { art: "realmplaces/frostveil_domain_pass", name: "The North Pass, a Still Night" },
    pages: [
      `Nothing’s moving in the north tonight. The chalk on the watch-house door says *Nought*, and somebody has drawn a yak beside it, standing up.\n\nThe harp stretches from ice to ice with its gate shut, five black lines ruled on the stars. It hasn’t made a sound for a fortnight. “It is what I like best about it,” says Leng Shuang. You’re sitting on the wall underneath with your backs against the box. There’s a yak-skin. There’s only the one, because one’s warmer than two. Beside her there’s a pot of ink, thawing over a candle, and it’s blue.`,
      {
        by: "6c",
        say: [
          `“Nan has asked if he may keep the rear,” she says. “I said, ‘You untied Us from the only rope in the north.’ He said, ‘Sorry, Majesty.’ I said that he might keep it.” You can hear him now, below, on the gate. He’s stopped hiccuping. He says that he misses it. “I had thought that I should be afraid,” says the Queen, “with no rope. I have gone over it since. There was a great deal of noise, and it was all from one side, and I had hold of your coat.” She considers. “I believe that I was having rather a good time.”`,
          `“They will not leave it alone,” she says. “They stop me on the stairs. ‘Do Yu, Majesty.’ ‘Do Old Dou.’ I did the Minister of Rites for the laundry, and one of them had to be helped out.” She’s trying to be severe about it. “Nan wishes to know how I had his aunt. She came to the gate in the spring with a pair of socks, and said, ‘Tell him they’re to be WORN.’ I did not know that I had kept it. I have all of them, it seems. I thought that it was only the one.” Below you somebody on the gate is humming. “It was so full in there, when I opened my mouth,” says Leng Shuang.`,
          `“They have measured it,” she says. “From the gatepost to Nan’s left foot. Six hundred paces, and nine people. It has gone up on the watch-house door.” It has. They’ve chalked it under *Nine, yaks*. It says, *Over nine: hold somebody’s boots.* “I have also had a letter from Medic Qiu,” says the Queen, “who begs to be excused for having had his face in Our...” She stops. “It was dark. We have excused him.” You feel her start to shake, against your shoulder, and it isn’t the cold. “I have never been any part of a rope before,” she says at last, wiping her eyes. “It is really very simple. One has only to not let go.”`,
        ],
      },
      {
        by: "3o",
        say: [
          `The Book’s open on her knee. *Third Patrol*, she writes, in blue. *Seven.* She blows on it. “They told me what it was about,” she says. “The song. Grandmother Ruan did. With gestures.” She dips her pen. “I had decreed it. It is in the annals. In four hundred years some scholar is going to ask what kind of hill that was.” And she hums it, all five notes, under her breath, filthy and correct; and then she tips her head, as though somebody’d spoken. “Is that a good tune?” she says. “I think that it is. I think I LIKE it.” You’ve never seen anyone so astonished.`,
          `The Book’s open on her knee. *Third Patrol*, she writes, in blue. *Seven.* She blows on it. “Grandmother Ruan has told me something about the lullaby,” she says. “My mother came to her forge once, and sang it to a horse.” She dips the pen. “It sat down. So it does work.” And she hums it, all five notes, under her breath, quite slowly; and then she tips her head, as though somebody’d spoken. “I had it all the time,” says the Queen. “I can hear her not getting the third one. I thought that that was how it went.” Her eyes are very bright. “It is a good tune,” she says. “That is not a report. I think so.”`,
          `The Book’s open on her knee. *Third Patrol*, she writes, in blue. *Seven.* She blows on it. “Old Dou has written to the clans,” she says. “She wishes it known that when it goes, there IS supper. She will not be made a liar of by a harp. So there is to be a pot on, here, every nine, for whoever comes.” She dips the pen. And she hums it, all five notes, under her breath; and then she tips her head, as though somebody’d spoken. “I was walking down to dinner tonight,” says the Queen, “and I heard her shout it, and I went faster. My feet did it. I like that tune.” She looks quite shaken. “I LIKE it,” she says.`,
        ],
      },
      `Then she turns back, a long way back, to the third page. She doesn’t cover it with her hand. Under *Lost on the pass* there’s a new line, in red, in two different writings, hers and a sergeant’s. *Three hundred paces from the gate. Heard. Not answered.* And beneath that is a third hand, like something done with a chisel: *He knocked nicely.*\n\n“I said them again last night,” says Leng Shuang. “I got as far as Wen, who whistled. And then it was morning. I had gone to sleep.” She shuts the Book. “I think that he would not have minded. I shall begin with him tonight.” She’s quiet. “You might do the second Shi,” she says. “I always leave too short a time between those two.”`,
    ],
    ask: "She has corked the ink. “There is a sixth wire,” she says, looking straight ahead of her. “You will not have noticed it. It is behind the others, and it is quite thin. Grandmother Ruan drew it for me. I gave her the note. It is not in the plans.”",
    answers: [
      { label: "“What does it play?”", tone: "neutral", reply: `“You,” says the Queen. “When you come up to the study late, and see the lamp, and think that I am asleep over the salt accounts. You say, ‘Shuang?’ Quite low. It goes up, at the end.” She gives it to you, and it’s the oddest thing to have handed back; you’d no idea that you’d put so much into it. “It has its own small door. It would open in a wind of about two. I am the only person who would know what it was.”\n\nShe’s bright red, by starlight. “If you were a long time away,” says Leng Shuang. “I thought that I might have it open.” A breath of air comes up the pass. It’s barely a one. High overhead, so faintly that you might have thought it, something asks if she’s there. “Yes,” she says.` },
      { label: "Reach up, and touch it", tone: "demon", reply: `It’s fine as a hair, and it hums right down your arm. You know that voice. It takes you a moment, because you’ve only ever heard it from the inside. It’s you, in a doorway, late, saying her name to see if she’s awake.\n\n“You were not supposed to TOUCH it,” says the Queen of Frostveil. She’s got her face in the yak-skin. “It was for if you were away. It was to be a private matter between Us and the wind.” You touch it again. *Shuang?* “Stop that,” she says into the wool. *Shuang?* From down at the gate, in a scandalised whisper, comes the voice of Recruit Nan: “Should we ANSWER it, Captain?” And Ruan’s, perfectly level: “It isn’t for us, lad.”` },
      { label: "“Is there a gap after it?”", tone: "righteous", reply: `She turns right round to look at you. “Yes,” says Leng Shuang. “It is as long as the other. I cut it myself. How did you...” She doesn’t finish. It’s your own voice, she tells you, when you’ve badgered her enough: it’s how you say her name, late, at the study door, when you can’t tell if she’s awake. And after it there’s the time that it takes to answer.\n\n“I practised what to put there,” she says. “I had several decrees.” There isn’t any wind. So you say it for her, quite low, the way it goes; and you stop, and you wait. The whole north’s as quiet as a held breath. She doesn’t knock over the top of you. She lets the gap go all the way to its end. “I am here,” says the Queen. “Come in.”` },
    ],
  },
  thing: {
    name: "The Harp on the Pass",
    glyph: "琴",
    look: [
      "Five wires of starsteel across the whole throat of the north pass, over a sound-box that was once a council table. There’s a yak carved on the underside. The garrison calls it the Cow.",
      { by: "2o", say: ["The gate over the strings is held shut by Han’s ingots, each stamped with a winter that cost somebody.", "The gate over the strings is held shut by a block that weighs what the Queen weighs. The record says: Adequate.", "The gate over the strings is held shut by Old Dou’s big pot. She still wants it back on Thursday."] },
      { by: "3o", say: ["When the yaks sit down it plays “The Fat Widow”: five notes, and then it waits.", "When the yaks sit down it plays “Sleep, My Little Avalanche”: five notes, and then it waits.", "When the yaks sit down it calls the whole of the north to supper: five notes, and then it waits."] },
      "Behind the five there’s a sixth wire, as fine as a hair. It isn’t in the plans, and Captain Ruan has advised the garrison that they can’t hear it.",
    ],
    lifts: ["mining", "hunting"],
    art: "A colossal wind harp spanning a snowbound mountain pass between two blue glaciers: two black ironwood masts, five gleaming starsteel wires strung from ice to ice, a great peg-wheel with five small wooden doors and a sail, a sound-box made from a carved spruce council table with a faded crest. Below it a wall of blue ice hung with bells and a squat stone watch-house with one warm window. A still, starry night. Queen Leng Shuang in white and silver, crownless, wrapped in one yak-skin on the wall beneath the box, an open book and a pot of blue ink beside her.",
  },
  ends: [
    "In that winter a harp was hung in the north pass of Frostveil that sounds on a killing wind, and stops, and listens. The Third Patrol came home by it, seven of seven. The Queen went out for them, with the Sovereign. It is said that in a light wind it asks a question.",
    "In that winter a harp was hung in the north pass of Frostveil that sounds on a killing wind, and stops, and listens. The Third Patrol came home by it, seven of seven. The Queen went out for them, with the Sovereign. He has been asked not to touch the sixth string.",
    "In that winter a harp was hung in the north pass of Frostveil that sounds on a killing wind, and stops, and listens. The Third Patrol came home by it, seven of seven. The Queen went out for them, with the Sovereign. Since then the Queen has been heard to answer.",
  ],
  later: [
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_opinions",
        line: `We have begun to have opinions about music. It is most inconvenient. A quartet played to Us at dinner, and the second flute was dull, and I KNEW it. I could think of nothing else through the fish.`,
        replies: [
          { say: "Did you tell him?", back: `I said, “That part was dull.” He went white. Then he said, “It’s dull to play, Majesty.” We spoke for an hour. *She’s still marvelling at it.* He is writing another. I am to be told when it is dull.` },
          { say: "What do you like?", back: `The song about the hill. A thing that Nan’s aunt hums when she counts stitches. You, on the stairs. *She counts them off on her fingers, and stops, and looks at the hand.* It is a short list. It was no list at all, last winter.` },
        ],
      },
    },
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_twice",
        line: `I have asked six questions twice this week. The court has not recovered. The Minister of Tariffs said that the salt accounts were in order. I said, “Are they?” That is all that I did. He has confessed to a summer palace.`,
        replies: [
          { say: "You ought to have started sooner.", back: `Yes. *She sets a piece down very exactly.* I had thought that asking twice was weakness. It is only that the first answer is what people have ready. One waits, and there is generally another one behind it.` },
          { say: "Are you well?", back: `We are well. *You wait. She looks at you, and sees what you’re doing.* ...I have a headache, and I am tired, and Old Dou has hidden my boots. That is a very low trick. I taught it to you.` },
        ],
      },
    },
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_door",
        line: `Grandmother Ruan has gone home. She said that the wire had settled. She has left me the dog. No. She has left the dog, and said that he would need to be brought to see her. Every month. By me. “I’m not having him sent.”`,
        replies: [
          { say: "Will you go?", back: `I went on Tuesday. I stood outside her door, and I did not know the correct form. I knocked three times. And I waited. *Her voice is not quite even.* She said, “Who is that?” I had prepared a sentence. I said, “It is only me.”` },
          { say: "What’s the dog called?", back: `Dog. She does not hold with names for them. *A sidelong look.* I call him Corporal, when we are alone. He has very good judgement. He sat upon the Minister of Rites.` },
        ],
      },
    },
    {
      who: "yingxue",
      talk: {
        id: "yingxue_ul_harp",
        line: `I was fourteen li out with a broken ski. Got the first five notes and thought, that’s the Cow. Then it stopped. Never heard anything so rude. I stood there in the snow and shouted, “WHAT?”`,
        replies: [
          { say: "And then?", back: `Then it did it again. Bit louder. So I went and saw what it wanted. *She pulls her scarf up over her grin.* Six years I’ve found my own way home. Turns out I like being shouted for.` },
          { say: "Did you see her go out?", back: `Missed it. I’ll never forgive the ski. Had it from Ruan. He told it me in four words. “She went. They came.” Then he had to sit down. I’ve bought him a hat.` },
        ],
      },
    },
    {
      who: "qinshuang",
      talk: {
        id: "qinshuang_ul_harp",
        line: `I sang on that wall! Did anybody tell you? I’d only come up with a dispatch! And everyone else had to keep on breathing in, and I DIDN’T! Drum-Corporal Yu says that they could’ve hung the harp up and just used ME!`,
        replies: [
          { say: "Which watch did you sing for?", back: `BOTH! I didn’t know there were sides! I just stood in the middle and went! And when it came to the stopping bit... *Her voice drops, for once, to something like a voice.* I’ve never been that quiet in my life. There were two hundred of us. You could hear the SNOW.` },
          { say: "I heard you, out there.", back: `You DID? *She grabs you by both arms.* I knew it! I said to Lieutenant Ho, “He’ll hear me!” and he said, “They’ll hear you in the Wastes.” They did, too! We got a letter!` },
        ],
      },
    },
    {
      who: "fengling",
      talk: {
        id: "fengling_ul_harp",
        line: `Ice-face has got herself a harp the size of a mountain, and it goes off in the middle of the night, right over MY border! I had four hundred riders in the saddle in their nightshirts! I thought that we were being invaded by a cow!`,
        replies: [
          { say: "Did you send a complaint?", back: `Nine pages! She sent me back one line. “It was seven people. They are home.” *She scratches the back of her neck.* So then I felt a proper fool. I’ve sent her a drum. A big one. For when the wheel ices up. Don’t tell her I said it was a present.` },
          { say: "Did it wake the horses?", back: `They all got up and started walking north! Every one of them! Bao had to stand in front with a carrot. *She thinks about it.* I’ll tell you what it is. It’s that bit where it stops. You can’t just lie there. You feel as if somebody’s looked up.` },
        ],
      },
    },
  ],
};
