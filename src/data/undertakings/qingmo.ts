// Qing Mo's undertaking: a forged pot, buried for a rival to find, with one mistake in it that a child could catch. Kept from
// her own files: the Annals, the star-dust ink she has given up, her cool footnotes. Emperor Jing is an old joke of hers.
import type { Undertaking } from "./types";

const TOWER = { art: "halls/scripture_tower_3", name: "The Scripture Tower, after closing" };
const RUINS = { art: "zones/relic_ruins", name: "The diggings at the Relic Ruins" };
const ACADEMY = { art: "cities/inkstone_academy", name: "The Inkstone Academy" };

export const UNDERTAKING_QINGMO: Undertaking = {
  id: "qingmo",
  title: "The Ninth Year of Emperor Jing",
  hook: "The most truthful woman in two realms has bought some clay",
  place: TOWER,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "An Unworthy Idea",
      open: {
        pages: [
          `Qing Mo has sharpened eleven brushes. A brush isn’t a thing that one sharpens. You take the twelfth away from her, and she looks at her empty hand, and then at you.\n\n“Academician Pei has brought out a book,” she says. “It concerns the Third Dynasty. On page forty he is good enough to correct me. I put the Great Flood in the second year of Emperor Jing. He puts it forty years later, on the authority of a poem.” She squares the brushes. “He calls my date ‘charming’. It has been changed in the schools.”`,
          `She has written to him, naturally. She’s written eleven times, with references. He has written back once. He was delighted to hear from her, and he’d always admired how neat the handwriting was in the ladies’ department.\n\nShe tells you this quite evenly. Then she goes to the door, looks along the gallery, shuts it, and turns the key. When she comes back there’s a spot of pink on each cheekbone. “I’ve had an idea, Sect Master,” says the Chronicler of the Upper Court. “It’s unworthy, and it’s childish, and I have already bought the clay.”`,
          `Each spring Pei digs at the Relic Ruins with forty students, a tent, and a man to paint his portrait. This spring he’s going to find a pot. It will be magnificent. He’ll announce it to six hundred scholars. And beneath the foot, under the glaze, it will say, *Ninth year of Emperor Jing.*\n\nShe waits. You wait, too. “He reigned EIGHT,” says Qing Mo. Something has gone wrong with her mouth. She turns to the window, and her shoulders shake, and it’s some time before you understand that she is giggling. “Any child could catch it,” she gets out. “It’s in the *rhyme.*”`,
        ],
        ask: "“It wants an inscription,” she says, wiping her eyes. “Something that a potter might have said. I’m too close to the period.”",
        answers: [
          { label: "“‘Do not put this on the fire.’”", tone: "neutral", reply: `She takes it down. “That’s very sound. They all cracked, you know, and there’s always one uncle.” She tries it in the old script, with her head on one side, and it looks as if it had been carved on a mountain. “How curious,” says Qing Mo. “It has gone quite solemn. It might almost be scripture.” Neither of you pays any attention to this at the time.` },
          { label: "“‘Pei is a goose.’”", tone: "demon", reply: `“I couldn’t possibly.” She has already written it. In the old script it takes four strokes and a flourish, and the goose looks extremely well. “He’ll read it, you realise,” she says. “He’s dreadful, but he can read.” She gazes at it with her chin on her fist. It’s plain that she’s never in her life been so fond of a sentence. “Strictly speaking,” says Qing Mo, “that’s the only true thing on it.”` },
          { label: "“‘For one who was late to supper.’”", tone: "righteous", reply: `Her brush stops. “Late to supper,” she says. She looks round at the pot of rice by the stove, which has been there since you came up, and which has a plate on it. It isn’t the first time.\n\n“I see that my sources have been talking,” says Qing Mo. She writes it out fairly, all the same. She takes a good deal more trouble with it than a joke would need.` },
        ],
      },
      needs: [
        { kind: "resource", key: "cinnabar_ore", effort: 1, use: "the red of the Third Dynasty" },
        { kind: "resource", key: "cave_sulphur", effort: 2, use: "to age it a thousand years by Friday" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "qingmo_u1a",
          line: `I ought to say that I have gone into the ethics of it. I wrote out the case against. It came to nine pages and it’s unanswerable. Then I noticed that I had written the entire thing while wedging clay with my feet.`,
          replies: [
            { say: "How does it feel?", back: `Cold. And then less cold. It comes up between the toes. *She strikes the rock, thoughtfully.* I have described some forty potters in the course of my career, and I never mentioned it. I see now that I left out the point.` },
            { say: "May I read the nine pages?", back: `They’re under the kiln. It wouldn’t catch. *She has soot on her forehead, and doesn’t know it.* I regret to say that they burned beautifully.` },
          ],
        },
        {
          id: "qingmo_u1b",
          line: `The error had to be fair. I considered an anachronism in the glaze, but he’d have missed it, and that would be cruelty. So I have put it into the date. It’s as if one were to hide behind a curtain, and leave one’s feet out.`,
          replies: [
            { say: "You want him to catch it.", back: `I should be very much surprised. *A pause, and a good deal of dust.* I’d have to write to him and say that it was well spotted. I’ve drafted it, in case. It is rather a nice letter.` },
            { say: "What’s the rhyme?", back: `“Eight for Jing, who drowned his shoes.” One learns it at five. *She says it with a little bounce at the end, and then looks severely at the wall.* There’s a skipping game. I am told.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Firing the pot",
        start: `Slowly, and then not slowly. I’ve read every authority. They disagree completely, and all of them had beards. I suggest that we watch the colour.`,
        mid: [`Cherry. I’ve written that word nine hundred times. So THAT is cherry.`, `Was that a crack? Tell me that it was my knee.`, `Kindly don’t breathe on the Third Dynasty.`, `I’ve burned a cuff. Enter it as a source.`],
        splendid: `Oh. *She walks all round it with her hands behind her.* I would have believed in it. I’d have given it a chapter. Sect Master, I may have been in the wrong profession.`,
        fair: `One side has slumped. Third Dynasty ware does slump. I once wrote four pages about why. It was clearly because they’d gone to supper.`,
        poor: `It’s cracked, it is singed, and it leans. It looks a thousand years old. We might have saved ourselves the sulphur.`,
      },
      close: {
        place: RUINS,
        pages: [
          `She has brought string. It’s midnight in Academician Pei’s second trench, with a quarter moon, and the Chronicler of the Upper Court has pegged out a perfect square, and is digging it with a trowel. She has mud to the thighs. You’ve never seen her enjoy anything so much.\n\nThere’s something in the way. You work it loose, a little crooked black thing with a dent in the side, that looks as if it had been trodden on by a cow. Qing Mo gives it half a glance. “Kitchen ware,” she says. “Somebody’s bad day.” You throw it over your shoulder on to the spoil heap, and she lowers in the masterpiece.`,
          `She’s patting down the earth, and has got the giggles again, when a light comes bobbing along the edge of the trench. Qing Mo claps a hand over your lantern. A moment later you are both of you flat on your faces in the bottom, in two inches of water, with her elbow in your ear.\n\n“Who’s there?” It is a girl’s voice. By the sound of it she’s about fourteen, and is carrying too many bags. “Is that somebody? I’m not cross. Only he makes me count the trowels.” Qing Mo’s face is six inches from your own, striped with mud, and there’s a laugh shut up inside it that is going to get out. She puts her muddy hand across your mouth, when it’s her own that wants it.`,
        ],
        ask: "“I can see your feet,” says the girl, apologetically. Someone will have to say something.",
        answers: [
          { label: "“We’re courting!”", tone: "neutral", reply: `“Oh!” says the girl. “In THERE?” There’s a pause for thought. “It’s dryer in the fourth trench,” she tells you kindly, and the light goes off along the bank.\n\nNeither of you moves for some time. It’s perfectly quiet, apart from the frogs. “That was a falsehood,” Qing Mo says in the end, very low, with her nose nearly against yours. “It wasn’t altogether,” you say. She reflects. “No,” she says. “It wants a footnote.” Then the side of the trench falls in on you both.` },
          { label: "“Drains!”", tone: "righteous", reply: `“At midnight?” says the girl. “That’s when they’re worst,” comes a cool, muffled voice from under your shoulder. It carries such absolute authority that you very nearly believe it yourself. The girl says oh, yes, she sees; and would you mind the trowels? And the light goes bobbing away.\n\nQing Mo rolls over on to her back in the mud and looks up at the moon. “‘That’s when they’re worst,’” she repeats. “Six hundred years of accuracy, Sect Master. And it was simply lying there in me, ready to go.”` },
          { label: "Make a noise like a badger", tone: "demon", reply: `It’s a good badger. There’s a silence above. “There aren’t any badgers in the Third Dynasty,” says the girl, uncertainly; and then, since she is tired, and it’s late, and nobody pays her to have opinions, the light goes off along the bank.\n\nQing Mo has her whole sleeve in her mouth. Tears have cut two clean lines down through the mud. “Again,” she says, when she’s able to speak. “Do it again. I wish to make a note of it.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Errata",
      open: {
        pages: [
          {
            by: "1o",
            say: [
              `He found it on the first morning. It has been in all the gazettes. DO NOT PUT THIS ON THE FIRE: Academician Pei wept as he read it out. It’s a commandment, he says. He has discovered the Cult of the Cold Hearth. A temple has been identified, and there’s been a gift of money.`,
              `He found it on the first morning. It has been in all the gazettes. PEI IS A GOOSE: the Academician wept as he read it out. He had always suspected it. He’s descended in the direct line from the Goose Kings of the Third Dynasty, and has ordered new visiting cards.`,
              `He found it on the first morning. It has been in all the gazettes. FOR ONE WHO WAS LATE TO SUPPER: Academician Pei wept as he read it out. It’s an elegy, he says. It’s the greatest line in the literature of the period. People have been having it put on graves.`,
            ],
          },
          `“And the date?” you ask. Qing Mo is sitting very straight. She hasn’t sharpened anything. “He noticed it,” she says. “I’ll give him that. The pot says nine years, and the Annals say eight. So the Annals are wrong.”\n\nShe passes you a slip of printed paper. It’s an erratum. If Jing had nine years then his son came to the throne a year later, and so did everybody after him. Four provinces have already adopted it. In Reed Hollow they’ve put off a wedding, because it turns out to be last year. There’s a man in Stonecrop who’s been informed that he is fifty-nine again, and he has gone back to work.`,
          `“I used to do that with star-dust,” says Qing Mo. “I would write a thing down, and it had been so. It took a vow, and an ink that cost a province. I gave it up. I was so very pleased with myself for having given it up.” She’s looking at her fingernails. There is still some red in them. “I have just moved the whole of history by one year, Sect Master, with a bucket of mud.”`,
        ],
        ask: "“It will have to be stopped,” she says. “I’d welcome a suggestion.”",
        answers: [
          { label: "“Confess to it.”", tone: "righteous", reply: `“I did. This morning. I enclosed the recipe.” She hands you the reply. *Dear lady,* writes Academician Pei. *How like you to be modest! But no living hand could have done that glaze.*\n\nShe reads it again, over your arm, and you see that a small, disgraceful, delighted part of her has stopped at the word *glaze.* She shuts it up in a drawer. “It must be something that nobody could possibly believe in,” she says. “Another pot.”` },
          { label: "“A second pot. A ridiculous one.”", tone: "demon", reply: `“More?” She’s shocked. She is shocked for as long as it takes her to find a pencil. “It would have to be past all bearing,” she says. “The Emperor himself, say, out in the rain. Upon a duck.” She’s drawing it. “With an umbrella. They hadn’t got umbrellas. They had not, strictly speaking, got ducks of that size.” She turns the page round. The duck has a great deal of character. “No one could swallow that,” says Qing Mo.` },
          { label: "“Stand up and ask him about the rhyme.”", tone: "neutral", reply: `“I have. I went on Tuesday, and I put up my hand.” She holds it up now, to show you, a pale hand with a silver thumbnail. “He said that nursery rhymes were a charming source.” She puts it down. “Eighty people laughed. He isn’t cruel. He only can’t hear anything that is said from the back.”\n\nShe’s silent a moment. “It must be something they’re able to see from the back, then,” she says slowly. “Something very large. And very stupid.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "heaven_jade", effort: 1, use: "a glaze that they never had" },
        { kind: "resource", key: "heron_plume", effort: 2, use: "brushes, for an emperor’s moustache" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "qingmo_u2a",
          line: `The duck is giving me trouble. I’ve drawn it from the best authorities, and it looks like a councillor. Would you mind walking across the room? No. More from the hips.`,
          replies: [
            { say: "Quack.", back: `*Her brush gives a jump, and there it is, on the page, a duck.* Do not move. Do not ever tell anybody how I got that line. They’ll be writing about it when we’re dust.` },
            { say: "Must it be a good duck?", back: `It must be an absurd one. I keep on improving it. *She adds a highlight to its eye, and then sits looking at it.* That’s the difficulty in a sentence, Sect Master. I can’t seem to do him badly.` },
          ],
        },
        {
          id: "qingmo_u2b",
          line: `I’ve signed it. It’s there on the umbrella, among the ribs. “Qing Mo made this.” It’s in the old script, and it’s an inch high. If they’re able to overlook that then I shall take up gardening.`,
          replies: [
            { say: "They might overlook it.", back: `You’re not to say that. *She goes on in silence for some lines.* I have put my name to nine hundred volumes. I’ve never signed anything that had a face on it. I did it twice, to see how it looked.` },
            { say: "What would you grow?", back: `Beans. They go up a stick, and there’s no controversy. *A pause.* I’ve just thought of four controversies. There is one about the stick.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Painting the Emperor",
        start: `First the Emperor, then the duck, and the rain last of all. Remember the order. If we rain on him too early then his face will run.`,
        mid: [`He looks worried. I would be. It’s a long way down.`, `More umbrella.`, `That line’s very good. I am not at all sure that I approve.`, `Is it hot in here? I have been smiling. It uses different muscles.`],
        splendid: `It’s preposterous, from every side. I can’t find one thing in it that could deceive a goat. *She turns it to the lamp.* Look at him, though. He’s so pleased to be out.`,
        fair: `The duck came out larger than the Emperor. I’m going to leave it. In my experience it’s generally so, and nobody will put it in writing.`,
        poor: `He’s got three hands. I’ve given the third one a bun. If a single person takes this seriously, then I’ll resign from the human race.`,
      },
      close: {
        place: ACADEMY,
        pages: [
          `Six hundred scholars rise to their feet for it. It’s unveiled in the Great Hall of the Inkstone Academy, on a velvet plinth: Emperor Jing in the rain, on a duck, beneath an umbrella that says who made it. You hold on to Qing Mo’s arm. You can feel her getting ready to stand up at the back.\n\nBut Pei doesn’t speak. He’s a big, soft man with a voice like a temple gong, and for once he is not using it. He turns the pot round in the light with the ends of his fingers. There are tears running down into his collar. “We were taught that he was a tyrant,” he says finally. “Look at the duck. Gentlemen, nobody was ever a tyrant who had that duck.”`,
          `The roof comes off. Hats go up. Qing Mo is on her feet, with her hand raised, saying quite clearly that it’s a forgery; and the man in front turns round and shakes the hand. She sits down again. She has an expression that you can’t place. “He looked at it,” she says beneath the din. “Did you see? He really looked. In forty years he’s never once looked like that at anything of mine.”\n\nOut on the stairs, in the quiet, there’s a girl on the bottom step with nine bags round her. She gets up as you come down. “It’s a lovely duck, madam,” she says. “But he only had eight years.”`,
          `You both stop. “It’s in the rhyme,” says the girl. Her name is Nian. She carries the Academician’s things. “And you signed it. I did tell him, but I’m only the bags.” She looks at your boots, and seems to know them. “I wasn’t going to say anything,” says Nian. “Only I wanted to ask you where you’d put the black one.”\n\n“What black one?” says Qing Mo. “The one that was there before. I saw it on the heap, when I was counting. It had a thumb in it.” She holds up her own, to show the size. “It isn’t like anything. It isn’t Third Dynasty, or Second. I think it’s from before there was anybody. I went back in the morning, and they’d put six more carts on top.”`,
        ],
        ask: "The cheering goes on over your heads. Qing Mo has not said a word. She has put out one hand behind her, and found the banister.",
        answers: [
          { label: "“Show us the heap.”", tone: "neutral", reply: `“Now?” says Nian. “It’s raining.” But she’s got her arms out of the straps already. The nine bags stay where they are at the foot of the great stair, in a neat ring with nobody in the middle, and it’ll be three hours before a big, soft man comes out into the lobby, and calls her by the wrong name, and gets no answer.\n\nQing Mo walks the whole way to the ruins in her lecture shoes. She doesn’t speak until the second milestone. “‘Kitchen ware,’” she says.` },
          { label: "“You tell her, Nian. Say it again, louder.”", tone: "righteous", reply: `Nian looks up the stairs at the noise, and then at Qing Mo’s robe with the nine dynasties sewn round the hem. She takes a breath. “It was the best thing in the trench,” she says, “and you threw it AWAY.” It rings in the stairwell. She’s horrified.\n\n“Yes,” says the Chronicler of the Upper Court. She undoes the silver pin of her office from her collar and gazes at it, and pins it on to the strap of one of the bags. “Go on,” she says. “What else did you see?”` },
          { label: "“What do you want, to keep quiet?”", tone: "demon", reply: `Nian turns it over. It’s plain that nobody has ever tried to bribe her before, and she would like to do it properly. She looks at your purse. She looks for a while at the brushes in Qing Mo’s hair. “I’d like to hold it,” she says. “When it’s found. Before he does. I want to put my thumb in.”\n\nQing Mo makes a sound as if she had been hit, not hard, under the ribs. “Done,” she says. They shake hands on it.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Kitchen Ware",
      open: {
        place: RUINS,
        pages: [
          {
            by: "2c",
            say: [
              `It’s the fourth night. The spoil heap is as high as a house, and it has been raining since the lecture. Qing Mo’s shoes gave out on the second evening, and she’s in a pair of the night porter’s boots, with a sieve.`,
              `It’s the fourth night. The spoil heap is as high as a house, and it hasn’t stopped raining. Nian gives the orders. She has the silver pin on her rain hat, and she says “Deeper, please, madam,” and the Chronicler of the Upper Court goes deeper.`,
              `It’s the fourth night. The spoil heap is as high as a house, and it hasn’t stopped raining. Each time that the sieve rattles Nian wipes her thumb on her skirt, and holds it ready; and each time so far it’s been a stone.`,
            ],
          },
          `They have nineteen pieces, laid out beneath the tarpaulin on a clean towel. You can see what it used to be. It was a cup, more or less. It was never glazed; it was pinched up out of river mud by somebody who’d only just had the idea, and it leaned. There is a dent in it, where it was held too hard while it was wet.\n\n“It’s four thousand years older than Emperor Jing,” says Qing Mo. The rain drips off her nose. “There wasn’t supposed to be anyone here. It’s not that we had lost them. Nobody had known that there was anything to lose. This is all there is of the whole lot of them, and I held it in my hand, Sect Master. And I made a remark.”`,
          `She wrings out her sleeve, to have something to do. “I was in such good spirits. That’s what I can’t get over. I was down there making fun of a man for not listening to the back of the room.” She sets a bit of black rim next to another, and they don’t meet. “It’s so easy to do it,” says Qing Mo. “One needn’t even dislike them.”`,
        ],
        ask: "Nian has gone to sleep sitting up, with the sieve on her knees. “What does one say to a person,” Qing Mo asks you, “whom one has thrown on a heap?”",
        answers: [
          { label: "“Sorry. And then you go on digging.”", tone: "righteous", reply: `“That’s all?” It seems to her to be very short. She clears her throat. She turns to the towel, and speaks in the voice that she keeps for heads of state. “I’m sorry,” says Qing Mo. “It’s a good cup.” The rain comes down. She remains like that a little while, in case there should be anything further.\n\nThen she picks up the lantern and goes back up the heap in the porter’s boots, and by dawn she has found the twentieth.` },
          { label: "“Whose bad day was it, do you think?”", tone: "neutral", reply: `She looks at you, and then at the nineteen pieces. “It isn’t recorded,” she says. And then, as though it had been drawn out of her with a hook, “Her mother’s. It was her mother’s good mud. She’d been told to leave it alone. She had watched a swallow doing it.” She puts her knuckle in her mouth. “I have no evidence for any of that.”\n\n“No,” you say. “She was left-handed,” says Qing Mo.` },
          { label: "“She’s waited. She can have one more night.”", tone: "demon", reply: `You take the sieve out of her hands and put a blanket round her, and she lets you, which shows how tired she is. She falls asleep in the middle of a sentence about river silt. It’s an odd thing to see. She frowns at it.\n\nAt some point toward morning you turn over a clod with your boot, and there it is, the twentieth, no larger than a fingernail. When she wakes it’s on the towel. She doesn’t say anything. She takes your cold wet hand, and puts it inside her coat.` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 1, use: "to dust off four thousand years" },
        { kind: "resource", key: "ice_whitefish", effort: 2, use: "a glue that can be undone again" },
        { kind: "dish", key: "millet_congee", qty: 3, use: "three people, and no supper since Tuesday" },
      ],
      beside: { skill: "fishing", minutes: 15 },
      asides: [
        {
          id: "qingmo_u3a",
          line: `Nian has been explaining her system to me. She’s got one. She has kept lists of everything that he’s thrown away for three years, on the backs of his laundry bills. I’ve been reading them, and I had to go and stand outside.`,
          replies: [
            { say: "Are they good?", back: `“Bone button. Somebody bit it.” That’s an entire entry. *She looks out over the water, with the line quite slack in her fingers.* I’ve written a million words, and I don’t think I ever noticed a bite.` },
            { say: "Offer her a post.", back: `I did. She asked if there would be bags. I said no. She was so quiet that I thought I’d offended her. Then she said, “What do I do with my arms?”` },
          ],
        },
        {
          id: "qingmo_u3b",
          line: `The glue must be such that somebody can take it apart after us, and do it better. It’s the first rule. It is the only thing in the whole of my profession, I think, that I could recommend to people generally.`,
          replies: [
            { say: "And if nobody comes after?", back: `Then it will hold. *She has a scale on her cheek, and her hair’s come down on one side.* You’ll have noticed that I don’t give you references any more when I say that sort of thing. I’m told that it’s called an opinion.` },
            { say: "Do that to my treaties.", back: `I have. It’s why they last. *She glances sideways at you.* You had supposed it was the wording. Everybody does. I have only ever left them somewhere to put a thumb.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Twenty pieces and a gap",
        start: `Don’t force it. If two of them belong you’ll feel it, like a step that you’d expected in the dark. Nian is going to do the rim. She has the smallest fingers.`,
        mid: [`Not there. It only thinks so.`, `Ah. Did you hear that? It clicked.`, `We shan’t fill in the gap. It’s hers.`, `It’s going to lean. It did lean. Let it.`],
        splendid: `There. *Nobody speaks. Nian blows on it, very lightly, as one would on a small child’s knee.* I’ve handled the regalia of eleven dynasties, and I never before wanted to say well done.`,
        fair: `One can see all of the joins. So one should. I’ve spent my career hiding them, and it occurs to me that they’re the only part that is ours.`,
        poor: `It’s got more glue than cup. Well, it comes off with warm water. We shall say that we were here, and that we did our best, and that it was raining.`,
      },
      close: {
        pages: [
          `She does it from the platform this time, so they’re obliged to hear. She reads out the recipe, all of it, down to the sulphur. She makes them sing the rhyme. Six hundred scholars gaze at the duck, and at the umbrella, and at the inch-high letters, and a groan goes through the hall. Academician Pei has turned the colour of putty. “The duck?” he says. “Mine,” says Qing Mo.\n\nHe sits down. He looks very old. “It’s a wonderful duck,” says Pei. Then Nian comes up the steps with no bags on, and puts a small black cup into his hands. And that vain, ridiculous man gets down on his knees on the platform, to have it level with his eyes. “Oh, my dear,” he says to it. After some time he turns to the girl. “I’m so sorry,” says the Academician. “What is your name?”`,
          `He still holds out for his flood. They’re writing to one another about it twice a week. But the man in Stonecrop is sixty, and in Reed Hollow they are married; and tonight, after closing, there’s only the lamp, and the two of you, and rain on the roof of the Scripture Tower. The great pot stands by the door with the umbrellas in it.\n\nThe black cup is on the table. It belongs to the Academy, in the care of Miss Nian, and has been lent out until the morning, against a signature. Qing Mo puts her thumb to the dent. It’s far too big. “Eleven, perhaps,” she says. “Or twelve.”`,
          `There’s a label to be done. She’s ruled it. It says, *Cup. River clay. Before the First Dynasty,* and then, *Maker,* and a line, and there her brush has been hanging for so long that the ink has dried on it. She used to be able to write a name on a line like that, and there would have been somebody.\n\nShe gets up. She pours some of the tea out of the pot into the cup, a thing that’s forbidden in every collection on earth, and the two of you bend down with your heads together, and watch. It holds. “It’s warm,” says Qing Mo, with her hands round it. She sounds as if she had been told a secret.`,
        ],
        ask: "She holds out the brush to you, handle first. “You had better do it,” she says. “I’d only put something true.”",
        answers: [
          { label: "Write: “Kitchen ware”", tone: "neutral", reply: `She reads it, and shuts her eyes; and then she begins to laugh, down in her chest, with the cup held steady in front of her so as not to spill it. “Yes,” she says. “Yes, all right. The very first.”\n\nShe has you put a capital on it. You drink it turn and turn about, and it tastes of tea and slightly of river. At the bottom, when it’s empty, there’s another mark, that none of you had seen; it’s quite small. Somebody had a fingernail. “Good heavens,” says Qing Mo softly. “She tried to do a duck.”` },
          { label: "Leave the line empty, and blot it", tone: "righteous", reply: `You blot it with care, as though there were something there. She takes the label from you and holds it to the lamp. *Maker,* it says, and then a good long line of nothing. “I’ve never let one of those go out before,” says Qing Mo. “It looks like a chair that’s been kept for someone.”\n\nShe passes you the cup. You have to turn it to drink, to get your lip clear of the dent, and it comes to you both that everyone must have had to. When it’s empty she doesn’t get up to work. She puts her wet shoes against yours, under the table, and listens to the rain.` },
          { label: "Press your own thumb on it, in ink", tone: "demon", reply: `“That isn’t a word,” says Qing Mo. She looks at the black whorl drying there upon the Academy’s best card. Then she takes hold of the inkstone, and puts her own thumb down in it, with its silver nail, and sets it next to yours. It’s a little crooked. She held it too hard.\n\n“They’ll be perfectly baffled,” she says, with deep content. “Four thousand years from now, some girl with a sieve.” She drinks, and gives you the cup. There’s an inky thumbprint on it. She sees it, and reaches for a cloth. Then she doesn’t.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Pot of the Ninth Year",
    glyph: "瓶",
    look: [
      `A very handsome red pot, in the best manner of the Third Dynasty, about as old as last month. It lives by the door of the Scripture Tower, and people put their umbrellas in it.`,
      {
        by: "1o",
        say: [
          `Round the rim, in the old script, it says, *Do not put this on the fire.* The Cult of the Cold Hearth still sends a candle every spring. They have been told.`,
          `Round the rim, in the old script, it says, *Pei is a goose.* He has asked if he might have it, when she’s finished with it. He’s grown fond of the line.`,
          `Round the rim, in the old script, it says, *For one who was late to supper.* She’s had a hook put up beside it for your coat.`,
        ],
      },
      `On the foot is the date, which is wrong. Any child could tell you.`,
    ],
    lifts: ["scribing"],
    art: "The entrance of a tall old library at night, book-lined walls and a stair, rain on the dark window, one warm lamp. By the door stands a large, handsome antique-looking red-glazed pot crammed with wet paper umbrellas, and beside it on a low stand a second pot painted with a small, delighted emperor riding an enormous duck in the rain beneath an umbrella. On the reading table in the lamplight sits a tiny, crooked black clay cup with a thumb-dent, steaming. No people. 16:9.",
  },
  ends: [
    "The oldest vessel in the realm was recovered from a rubbish heap by one Nian, aged fourteen. The Sovereign labelled it ‘Kitchen Ware’. The chronicler Qing Mo was responsible for its loss, and has recorded it.",
    "The oldest vessel in the realm was recovered from a rubbish heap by one Nian, aged fourteen. The maker is not known. The Sovereign left the line empty, and the chronicler Qing Mo has permitted it to stay so.",
    "The oldest vessel in the realm was recovered from a rubbish heap by one Nian, aged fourteen. Its label bears two thumbprints, the Sovereign’s and the chronicler Qing Mo’s, and there is a third on the cup.",
  ],
  later: [
    {
      who: "qingmo",
      talk: {
        id: "qingmo_ul_pot",
        line: "Academician Pei has come round by a year. The flood was thirty-nine years after Jing, he says, and not forty. At this rate we shall be in agreement by the time I am six hundred and eighty. I find that I’m not in any hurry.",
        replies: [
          { say: "You enjoy his letters.", back: "They’re pompous, evasive, and four pages too long. *She moves one of them, so that it doesn’t get tea on it.* He’s begun to put a duck at the bottom, under his name. They aren’t good ducks. One can see that he has been practising." },
          { say: "And how’s Nian?", back: "She has a desk, and a door that shuts. She keeps on holding it open for people. *She looks into her cup.* Yesterday a professor asked her to take his bag, and she said, ‘What’s in it?’ and wrote down the answer." },
        ],
      },
    },
    {
      who: "moqing",
      talk: {
        id: "moqing_ul_pot",
        line: "She got away with TWO, young master! Our Qing Mo! I’ve waited two hundred years for that girl to do something disgraceful. I saw a duck coming, you know. It was in the seventh house. I thought that it must be a spelling mistake.",
        replies: [
          { say: "You might have warned us.", back: "And miss it? I got up early. I had a seat at the back, and a bun. *He slaps the table.* When they threw up their hats, I threw mine. I’ve no idea where it came down. I’ve somebody else’s." },
          { say: "She was mortified.", back: "She was, she was. And she’d mud behind her ear, and she was laughing. Do you know when I last heard that? *He turns his blindfold to the warmth of the stove.* She was four hundred and six. It had been a very small joke, and there was an abbot present." },
        ],
      },
    },
  ],
};
