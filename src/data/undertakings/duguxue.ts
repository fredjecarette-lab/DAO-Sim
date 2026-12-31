// Dugu Xue's undertaking: a horse on a stick, for a grown woman with a sword. Kept from her own files: the Tomb at eleven, her brother
// Ning who hummed, the training hoods, horses that are “slow”, the school behind the Arena with its nine pupils, what she cannot do (sew, wait, whisper).
import type { Undertaking } from "./types";

const YARD = { art: "halls/martial_arena_3", name: "The School behind the Arena" };
const STORE = { art: "halls/martial_arena_4", name: "The Practice Yard, by Night" };
const HEARTH = { art: "halls/spirit_kitchen_3", name: "The Kitchen, after Hours" };
const WASTES = { art: "realmplaces/ashen_blade_wastes_empty_banners", name: "The Old Dugu Camp" };
const PASS = { art: "realmplaces/ashen_blade_wastes_ashfall_pass", name: "The Road Home" };

export const UNDERTAKING_DUGUXUE: Undertaking = {
  id: "duguxue",
  title: "A Horse Called Sir",
  hook: "Dugu Xue needs a horse. A small one. Don’t ask why",
  place: YARD,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "For Drill",
      open: {
        pages: [
          `She gets you by the belt outside the council room and walks you backwards into a cupboard. It’s full of spare lances. She shuts the door with her heel.\n\n“I need a horse,” says Dugu Xue.\n\nThis is news. Dugu Xue walks everywhere. She has walked to the sea. She says horses are slow, and she says it so often, and so loudly, that nobody has liked to ask. You tell her there are two hundred in the stables, and she can have her pick.\n\n“Not one of those. Smaller.” She holds her hand out flat at about the height of her hip. Then she lowers it a bit. “Thinner.”`,
          `“How thin?”\n\n“About like that.” She’s got a finger and thumb round one of the lances.\n\nIt’s dark in there, and she’s close enough for you to feel the heat coming off her face. “It’s for drill,” she says. “Cavalry drill. My lot have never fought cavalry. They’ve got to know what it looks like, coming at them. So somebody’s got to be the horse. I mean somebody’s got to have one. On a stick. With a head.” She takes a breath. “With a mane.”`,
          `“And it’s got to be the right one,” says Dugu Xue, faster now. “Not a shop one. I’ve looked at shop ones. They’re all smiling! He had teeth. He looked like he’d bite the landlord. And his eyes didn’t match, he’d a brass one and a blue one, so he was always sort of...” She does it for you. In the dark of a cupboard, among the lances, the last heir of the Sword Tomb screws up one side of her face and gives you a huge, slow wink.\n\nThere’s a silence.\n\n“For drill,” she says.`,
        ],
        ask: "Her hand’s still on the door. “If you laugh,” she says, “I’m going to have to move to another mountain.”",
        answers: [
          { label: "“What colour was the mane?”", tone: "neutral", reply: `“Red!” It’s out before she can stop it. “Bright red. Chicken feathers, all up the back of his neck. They got in the soup.” Then she hears herself, and hits the back of her head against the lances, twice.\n\n“I had one,” says Dugu Xue to the ceiling of the cupboard. “When I was small. Everybody had something. All right? It was a horse.” She kicks the door open. The light comes in and she’s scarlet. “Red,” she says over her shoulder. “NOT pink.”` },
          { label: "“Proper cavalry needs two. I want one.”", tone: "demon", reply: `She stares. You can see her looking you over for the joke, elbow and knee, the way she’d look at a stance.\n\n“You’d ride one,” she says. “You. In the yard.” You tell her you’d want a grey. The grin starts at one side and gets away from her altogether. “No,” she says. “Mine first. You haven’t got the seat for it.” She’s halfway down the passage before she turns round and walks backwards. “GREY,” she says. “Ha!”` },
          { label: "Don’t laugh. Measure her hip for the stick", tone: "righteous", reply: `You take a lance down and stand it against her, and scratch the shaft at the hipbone with your thumbnail. She holds perfectly still for it, looking straight ahead like a recruit being fitted for boots.\n\n“Bit lower,” she says presently. You scratch a new one, a hand’s breadth down. “I was shorter then,” says Dugu Xue. And then, as though somebody had accused her of something: “It’s for DRILL.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "heron_plume", effort: 2, use: "a mane. Red. NOT pink" },
        { kind: "resource", key: "camphor_wood", effort: 1, use: "a stick, and a head to bite with" },
        { kind: "resource", key: "cave_sulphur", effort: 1, use: "yellow, for the teeth" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "duguxue_u1a",
          line: `Those herons have been stood on one leg since we came. Who are they trying to frighten? *She’s doing it too. She’s been doing it for some time.* I could stand like this all night. I could fight like this. Push me.`,
          replies: [
            { say: "Push her.", back: `HA! *She hasn’t moved. She’s got you by the sleeve, though, and you’re the one in the water.* You telegraph. I saw it coming since breakfast. Up you get. You’ve got a frog.` },
            { say: "We only need what they drop.", back: `I know. I’m not going to pluck one. *She wades in with great stealth and a noise like a cattle market.* Excuse me. EXCUSE ME. Are you using that one? ...They’ve all gone. They were very rude about it. Look, though. Eleven!` },
          ],
        },
        {
          id: "duguxue_u1b",
          line: `A horse threw me when I was twelve. A real one. Everybody saw. So I hit it, and it threw me again, and I walked home. It was nine days. *She yanks a snare tight.* The stick one never threw anybody. That’s all. That’s all I’m saying about it.`,
          replies: [
            { say: "What did the horse do?", back: `Stood there. EATING. That’s what I can’t forgive. You throw somebody in a ditch, you look at them, at least. You don’t have a thistle.` },
            { say: "Nine days is a long walk.", back: `I’d blisters like plums. I was winning, though. I told the ditch, and I told every milestone. “Horses are slow.” I got home a week after the horse did. *She thinks.* You don’t have to tell anybody that bit.` },
            { say: "You could try again.", back: `On that? With a mind of its own and a leg at every corner? *She looks quite sick.* I’ll fight anything you like, Sovereign. I’m not going to SIT on it.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Whittling him a face",
        start: `Longer in the nose. No, crosser. He didn’t like anybody. He liked, sort of, two people. Give me that. Give it BACK, you do it, I’ve broken his ear.`,
        mid: [`Teeth! More teeth! He’d got more than that!`, `That’s him. That’s HIM. Don’t touch that side.`, `If somebody comes in, it’s a spear.`, `Leave the notch. He’d got a notch.`],
        splendid: `*She doesn’t say anything. She’s got him by the neck, and she’s looking into his face from very close, and she gives him a small, hard shove, the way you would an old friend.* ...You took your time.`,
        fair: `He’s got a bit fat. Well, he’s been away nineteen years. So have I. He’ll do! He’ll do. Don’t let anybody sit on him.`,
        poor: `He looks as though he’s already been in the war. GOOD. He always did. He looked like that when he was new. Where’s the glue?`,
      },
      close: {
        place: STORE,
        pages: [
          `He has red feathers, yellow teeth, a notch in one ear, one brass eye off a drawer and one blue bead. She says it’s nearly right. She says the brass one was smaller. She takes him away under her cloak without another word, walking like a woman with a stolen goose, and that ought to be that.\n\nIt’s past midnight when you hear the hooves. It’s a clop and a clop and a skid. You come round the end of the Arena wall, and there’s the yard, white with moon, and there’s Dugu Xue.`,
          `She’s going round it at a gallop. She’s got the stick between her knees and one hand in his mane, and she’s making the hooves herself, with her tongue. She takes the water butt on the left. She takes the bench. She clears the bench by about four feet, being who she is, and lands, and rears him up, and tells him in a hoarse sort of shriek that he’s a DEVIL, he’s a great red DEVIL, and off they go again. Her hair’s come down. You’ve seen her win a hundred fights, and you’ve never seen that face on her. It’s about nine years old.`,
          `Then you see the window. The pupils sleep above the tack room, nine of them, and in the end window there’s a very small girl in a nightshirt, with her chin on the sill. That’s Six. She came from the clan’s old camps in the Wastes, where they give the children numbers till they’ve earned something better. She’s seven. She never asks for anything, and she folds her blanket square.\n\nShe isn’t laughing. She’s watching her teacher ride the horse with a look of real dismay, as one might watch somebody go through ice.`,
        ],
        ask: "You’ve trodden on something. Below you the hooves stop dead. “Who’s there?” says Dugu Xue. “It’s DRILL!”",
        answers: [
          { label: "Get on behind her", tone: "demon", reply: `There isn’t room on a stick for two. It turns out that this has never stopped anybody. You take hold of her belt, and she says, “Hold ON, then,” in a voice that’s cracking down the middle, and the great red devil goes twice more round the yard with four legs too many.\n\nYou fall off at the water butt. She falls off on top of you, so as not to be beaten. She lies there with her elbow in your ribs, wheezing like a bellows. When you look up at the window again there’s nobody in it.` },
          { label: "“What’s your time, once round?”", tone: "neutral", reply: `She’s ready for almost anything except that. “I don’t know,” she says. “Nobody’s ever... Count!”\n\nYou count. Nineteen. It’s no good, she lost ground at the bench. She goes again. She does seventeen, and sixteen, and she’s going to do fifteen if it kills her or the horse. It’s gone two in the morning before she props him in the corner of the tack room, and scratches *15* on the wall next to him, and spreads her cloak over his back. When you look up at the window there’s nobody in it.` },
          { label: "Keep watch at the gate, and say nothing", tone: "righteous", reply: `You turn your back and stand in the gateway with your arms folded. It’s quiet behind you. Then there’s a click, very cautious, and another click, and they’re off.\n\nA night porter comes by with a lantern. You tell him it’s drill. He listens to it. “Yes, Sovereign,” he says. She comes and stands by you at the end of it, blowing, with the horse’s chin on her shoulder. “You’re a good gate,” says Dugu Xue. When you look up at the window there’s nobody in it.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Six Is Quick",
      open: {
        pages: [
          `You hear it from the far side of the mountain: one shout, and then nothing at all. When you get there the pupils are standing in a line against the wall, with their hands by their sides. Dugu Xue’s in the middle of the yard on one knee. She’s got her sword out. In front of her is the big iron brazier they dry the boots on.\n\nIt’s cold now. There’s a burnt stub in it about as long as your hand. There’s a brass knob off a drawer. She’s stirring the ash with the point of the sword, slowly, and she turns up something small. The blue has gone cloudy in the heat.`,
          { by: "1c", say: [
            `“Somebody’s come in here,” she says. “Over my wall. Past my children.” She doesn’t shout. It’s far worse than shouting. “He was ours. You’d been ON him. I’m going to find out who it was, and I’m going to...”\n\n“It was me, Teacher,” says a voice about as high as the brazier.`,
            `“Fifteen,” she says. “He did fifteen last night.” She doesn’t shout. It’s far worse than shouting. “Somebody’s come over my wall, past my children, and done this to a, to a HORSE. I’m going to find out who it was, and I’m going to...”\n\n“It was me, Teacher,” says a voice about as high as the brazier.`,
            `“You were on the gate,” she says to you. “Nobody got by you. So it’s somebody who was in here already.” She doesn’t shout. It’s far worse than shouting. “I’m going to find out who it was, and I’m going to...”\n\n“It was me, Teacher,” says a voice about as high as the brazier.`,
          ] },
          `Six has stepped out of the line. She’s white as salt. She’s folded her sleeves up, very neatly, and there’s soot to her elbows. “You’d got a thing,” she explains. “I saw. You’d forgotten to do it, and there wasn’t anybody to do it for you.” Nobody moves. “You go in with nothing you love,” says Six, in the voice you’d use for a counting rhyme. “Or it’ll find it, and use it on you. So you burn it the night before. I did it while you were asleep, so you wouldn’t have to watch.” She swallows. “I was quick, Teacher. I didn’t let him feel it.”`,
        ],
        ask: "She holds out her hands for the cane, palms up. Dugu Xue is staring at them. She’s gone a colour you’ve never seen on her.",
        answers: [
          { label: "Fold the small hands shut", tone: "righteous", reply: `They’re freezing. You close them, and hold them closed, and tell her that no one’s being caned, and no one’s going into the Tomb. Six looks politely past your arm at her teacher, to see whether this is true.\n\nDugu Xue opens her mouth. She tries twice. Then she puts the sword away. It takes three goes to find the scabbard. She walks out of the gate, and she forgets to walk like anyone at all.` },
          { label: "“What did you burn, Six?”", tone: "neutral", reply: `“Dog,” says Six. “He was a cloth one. I was five.” She thinks you may want the details. “He’d got one ear. I did cry, but it was only the first time, so they didn’t count it.”\n\nThere’s a sound behind you like somebody being hit under the ribs. By the time you’ve turned round Dugu Xue’s gone. The gate’s swinging. She has left her sword lying in the ash, and in all the years you’ve known her she’s never once put it down.` },
          { label: "Send the others in to breakfast. Wait", tone: "demon", reply: `They go, looking back. That leaves the three of you and the brazier. It’s up to her. It’s her school.\n\nDugu Xue gets down until her face is on a level with the little girl’s. “That,” she says. “That was. You did.” She’s never been any good with a sentence that had more than one thing in it. She reaches out one finger and wipes a smear of soot off Six’s nose, stands up again as if she’d been stabbed, and walks into the wall beside the gate, and then out through the gate.` },
        ],
      },
      needs: [
        { kind: "resource", key: "fog_hare_fur", effort: 2, use: "a coat you’d want to hold" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "one ear. ONE" },
        { kind: "herb", key: "goldmillet", qty: 6, use: "his insides" },
        { kind: "dish", key: "millet_congee", qty: 2, use: "Six isn’t eating" },
      ],
      beside: { skill: "cooking", minutes: 15 },
      asides: [
        {
          id: "duguxue_u2a",
          line: `She’s packed. Six. She’s sat on the step with her blanket folded, waiting to be sent back. I told her nobody’s sending her. She said, “Yes, Teacher,” and she stayed there. She’s been there since YESTERDAY. *She’s stirring the congee as if it owed her money.* How do you make it so somebody’ll eat it?`,
          replies: [
            { say: "Honey. And sit down with her.", back: `I tried sitting. I sat there. I said, “Nice step.” *She slaps the honey in with her whole hand.* I’m no good at this. If she’d come at me with a knife I’d know exactly what to say.` },
            { say: "Slower. You’re killing it.", back: `*She slows down. It’s an agony to her.* This is how you’d do it, is it? Round. And round. And nothing HAPPENS. And you just go on, and you hope. That’s horrible. That’s worse than swimming.` },
          ],
        },
        {
          id: "duguxue_u2b",
          line: `I went round their beds. All nine. There’s a spare shirt and a cup and a blanket, and that’s it. Under every one. I’ve been that proud of them. I’ve been going round telling people, “My lot, they’re TIDY.”`,
          replies: [
            { say: "They’re waiting to be told.", back: `Told what? That they can have a, a THING? *She stops.* I put rules on the gate. “Nobody dies.” That’s the first one! I thought that was the big one. I thought that was everything that could happen to you.` },
            { say: "What’s under yours?", back: `Under mine? A sword. *A very long pause, and the spoon goes round once.* Shut up, Sovereign. Pass the salt.` },
            { say: "So we make a dog.", back: `With one ear. She said one. *She’s already got a scrap of leather out, and she’s holding it against her own head to get the size.* I can’t sew. You know that? I sewed a sleeve once and I couldn’t get out of it for a day.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Threading a very small needle",
        start: `It’s so LITTLE. Who made this? You hold the dog, I’ll hold my breath. If I sew him to my knee again you’re not to say anything.`,
        mid: [`In. Out. It’s just a sword for fleas.`, `That’s blood. It’s fine, it’s mine, it’s on the inside.`, `Don’t you breathe either. You’re wobbling him.`, `He’s got millet coming out of his bottom.`, `Is that a leg or did we count wrong?`],
        splendid: `*She holds him up by the scruff. He’s got one ear and an anxious expression.* I made that. With THESE. *She stares at her hands as if they’d started talking.* Look, he’s worried about us.`,
        fair: `He leaks a bit. You’ve got to hold him with your thumb there. Well, she’ll want to hold on to him anyway. That’s what he’s for.`,
        poor: `Is it a dog? If you squint. If you’d HEARD about dogs. *She tucks him inside her jacket quickly, out of the wind.* Don’t listen to me, you. You’re all right.`,
      },
      close: {
        place: HEARTH,
        pages: [
          `Six is in the kitchen, because you carried her there, step, blanket and all. She has eaten four spoons of congee to be polite. Dugu Xue comes in. She’s got one hand in her jacket. She walks right up to the table, bangs the dog down on it, and says, “THERE.”\n\nThe dog falls slowly on to his side. Six looks at him. Her whole face goes towards him, and her hands don’t. She puts them under the table.\n\n“Thank you, Teacher,” says Six. “When do I burn him?”`,
          `“You don’t. You keep him.”\n\n“But then they’ll make me.”\n\n“Nobody’s going to make you. There isn’t a THEY, I’ll have their arms off, I...” The little girl has started to shake. Dugu Xue sees it and shuts her mouth. She looks round for something to hit. There’s only the bench. She sits down on it, the wrong way round, so that all you can see is her back.\n\n“It wasn’t mine,” she says. “The horse. I told him it was mine. It was my brother’s.” A log slips in the hearth. “Mine was a wooden sword. I burned that. I didn’t care, I’d have got another. Ning had Sir.”`,
          `“That was his name. Sir. They’d go through a door, and Ning would say, ‘After you, Sir.’” It sounds as if she’s reading it off the wall. “And the night came, and he wouldn’t do it. He was ten. He’d got it behind his back, and he was being so quiet about it, he was only humming. And I thought, they’ll beat him. So I waited till he was asleep.” She rubs her nose on her wrist, hard. “I was quick as well,” says Dugu Xue.\n\nNobody says anything. Then there’s the scrape of a very small stool.\n\n“Was he cross?” asks Six.\n\n“No,” says Dugu Xue. “He said thank you.”`,
        ],
        ask: "Six has come right round the bench. She has the dog by his one ear. She looks up at Dugu Xue’s face, and then, for help, at you.",
        answers: [
          { label: "“She needs somebody to hold him for her.”", tone: "righteous", reply: `Six considers it. It’s a job, and she’s good at jobs. She climbs up on the bench, puts the dog firmly in Dugu Xue’s lap, and folds the big scarred hands over him, one and then the other. “You have to do it with your thumb there,” she says. “He leaks.”\n\nAnd so they sit, a while. The congee gets cold and then it’s eaten. It’s Six who falls asleep first, and she’s got hold of the dog’s leg under Dugu Xue’s wrist. You can see from the knuckles that nobody is going to be able to take it off her.` },
          { label: "“There ought to be another rule.”", tone: "neutral", reply: `Dugu Xue’s head comes up. Her eyes are red, and she’s glaring. “There ought,” she says. She’s off the bench. You hear her in the dark yard, and then you hear a chisel. She doesn’t stop to fetch a lamp.\n\nIn the morning it’s there on the gatepost, under the old ones, twice their size. It’s all over the place, and there’s a spark-burn in it. *KEEP YOUR THINGS.* Six is standing in front of it in her nightshirt, spelling it out to a dog.` },
          { label: "“Does the dog want a horse?”", tone: "demon", reply: `Six holds the dog up to her ear. It takes him some time to get it out. “He says he does,” she reports, “but only if there’s one for everybody.”\n\n“For EVERYBODY?” says Dugu Xue thickly. She has turned round. Her nose is running, and she doesn’t seem to know. “What, all nine? With heads?” Six consults the dog. “With teeth,” says Six. It’s the first thing that she’s ever asked for. You watch Dugu Xue understand that, and get up, and go straight out in the dark to find an axe.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Charge",
      open: {
        pages: [
          { by: "2c", say: [
            `Six has the dog by the thumb-place these days, and does her sword forms with him down her shirt. But it’s started something. Last week a fourteen-year-old called Barrel came to Dugu Xue’s door at midnight, bright red, and asked if there was any rule about frogs. There are now nine horses on nine sticks in the tack room, and you can’t get at the boots.`,
            `The new rule has caused havoc. By the end of the week there’s a frog in the tack room, and a collection of interesting string. A fourteen-year-old called Barrel has a doll. He’s told everyone that he found it, and he’s told Dugu Xue that he didn’t. And there are nine horses on nine sticks, so you can’t get at the boots.`,
            `There are nine horses on nine sticks in the tack room, and you can’t get at the boots. They’ve all got teeth. A fourteen-year-old called Barrel did his own, and it has fangs, and it’s called Petal. The dog has a horse too. It’s about the size of a spoon.`,
          ] },
          `Hers isn’t there. She made nine, and she stopped. When you ask her, she tells you about the fire instead.\n\n“They still light it,” she says. “At the old camp. Every spring. Burning Night. There’s nobody to go down the hole. Doesn’t MATTER. It’s four old aunts and Grandaunt Mu, and she’s eighty, and it’s the only feast they’ve got. There’s cake.” She’s picking at the post with her thumbnail. “People come in from the farms. They bring the little ones. They think it’s lucky! You give the fire the thing you like best, and everybody claps.” She’s got a long splinter off. “It’s on Friday.”`,
          `“I was going to go and put it out,” she says. “On my own. With the flat of the sword, I wasn’t going to hurt them, they’re OLD. And I came down this morning to get my boots, and they’re all stood there. Nine of them, in a row, with their horses. Six says it’s a long walk to do by yourself.” She turns round. She’s frightened, you realise. She’s faced down an army, and she’s frightened of four aunts. “She did it to everybody I ever knew, Sovereign. She used to pat you on the head first. She’s got such soft hands.”`,
        ],
        ask: "Through the tack-room door comes a sound of whispering, and a clop. “I haven’t got a horse,” says Dugu Xue.",
        answers: [
          { label: "“Then we’d better make him again.”", tone: "righteous", reply: `“He’d still be...” She stops. “He’s burnt twice, Sovereign. What if he’s had enough?”\n\nYou say that you could ask him. She thinks you’re laughing at her, and looks, and you aren’t. So she goes off behind the water butt, where she supposes you can’t hear, and says something short to nobody. When she comes back she’s rolling up her sleeves. “He says GREEN teeth, this time,” she says. “He’s lying. It’s yellow. Get the axe.”` },
          { label: "“You lead on foot. I’ll be the horse.”", tone: "demon", reply: `“You’ll...” She looks at your back. She looks for some time, with her head on one side. “I’d break you,” she says with regret. “I’ve got iron in my boots.”\n\nBut it’s got her as far as the grin, and from there it isn’t far to the axe. “All right! One more! He goes in FRONT, though,” she says. “He’s been twice through that fire. He knows the way.”` },
          { label: "“Whose horse was he? Ask what Ning would do.”", tone: "neutral", reply: `“Hum,” she says at once. “He’d hum, and he’d go round the back, and he’d get cake.” She’s laughing. She’s also got her wrist across her eyes. “He’d have got her to GIVE it him. He’d have come out with a hat full of it.”\n\nShe breathes in through her nose. “I can’t go round the back,” says Dugu Xue. “I’ve never been round the back of anything. I’ll have to go in the front, for him, and get the cake.” And she shouts through the door for somebody to bring her a stick.` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 2, use: "manes, for ten" },
        { kind: "resource", key: "immortal_wood", effort: 1, use: "a stick that won’t burn easily" },
        { kind: "scroll", key: "ashenBanner", qty: 1, use: "it’s cavalry. It wants a FLAG" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "duguxue_u3a",
          line: `What goes on a flag? I’ve only ever had a skull. *She’s got the big brush in her fist like a dagger.* Six wants the dog on it. Barrel wants Petal. I said, it’s a WAR banner. They all looked at me. So it’s got a dog on it.`,
          replies: [
            { say: "Give the dog a sword.", back: `In his TEETH! *There’s ink on the ceiling.* Look at that! I’d run. I’d honestly run. I’d run at it, but I’d run.` },
            { say: "It looks like a potato.", back: `It’s a potato with a SWORD. Nobody’s ever been ready for that. *She stands back, ink to the elbows, terribly pleased.* You do his ear. You’ve got a neat hand. One. Just the one.` },
          ],
        },
        {
          id: "duguxue_u3b",
          line: `I did ask her once. Grandaunt Mu. I’d be fifteen. I said, “Did you ever burn one?” And she said, “A bird, dear. It was tin. I used to wind it.” *She’s painting the same stroke over and over.* You could see her still winding it. In her fingers.`,
          replies: [
            { say: "Then she knows what it is.", back: `That’s what I can’t get past. If she didn’t know, I could just hate her. It’d be so EASY. I’m good at that. I’ve had years of practice.` },
            { say: "What did you say to her?", back: `I said, “Good.” I was fifteen, I was all elbows. *She puts the brush down.* She gave me a boiled egg. I threw it at a wall. I’ve thought about that egg more than some people I’ve killed.` },
            { say: "Somebody did it to her, too.", back: `And somebody did it to THEM. All the way down. Like a, like a line of people passing buckets, and it’s on fire. *She wipes the brush on her own sleeve.* So somebody’s got to drop the bucket. Fine. I drop everything. Ask anyone.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "The charge",
        start: `Ten horse. One dog. One you. They’ve got brooms! The aunts have got BROOMS! Stay on my left, and nobody hits anybody over sixty. CHAAARGE!`,
        mid: [`Mind the cake! MIND THE CAKE!`, `Petal’s down! Barrel, get UP, she’s all right!`, `Ow! That’s Aunt Pei! She was always the fast one!`, `Buckets! Six! Where’s my buckets?`, `Look at them, Sovereign. Look at them GO.`],
        splendid: `It’s out! It’s OUT! Did you see Six? She went clean over the top! *She’s bent double, soaked, whooping for breath.* She said, “After you.” To the dog!`,
        fair: `It’s out. Mostly. We’ve lost a flag and two sticks, and I’ve been brained by an aunt. That’s the best battle I was ever in.`,
        poor: `That was a shambles. We went the wrong way round a TENT. *She wrings out her hair, beaming.* Barrel fell in it. He put it out by sitting. It counts!`,
      },
      close: {
        place: WASTES,
        pages: [
          `The steam blows off across the Wastes. The farm people are standing about with their mouths open, and there’s a small boy among them with a wooden duck clasped in both arms, who has just understood that he isn’t going to have to. He sits down on the ground and howls.\n\nGrandaunt Mu’s still in her chair. She’s tiny. She has a shawl, a black rake across her knees, and a lap full of soaked cake. She looks at the ten horses, all steaming, and she looks longest at the red one. “That’s Ning’s,” she says. “That’s the one that winked.”`,
          `Dugu Xue had something to say to her. She’d been practising it for four days, on the road, on you. It was mostly shouting. “He was TEN,” she says now, and then there doesn’t seem to be any more of it.\n\n“Yes, dear,” says the old woman. She gets up, on the rake. She goes off into her tent; she’s gone so long that Barrel begins to eat the cake; and she comes back hugging a pickle jar the size of a child. She can’t undo the lid. It’s you who does it. It’s full of eyes.`,
          `There are buttons and beads, brass tacks, a great many bits of glass, a tin wing. “They don’t burn,” says Grandaunt Mu. “I raked them out after. You weren’t supposed to.” She’s got her soft white hand in the jar up to the wrist. “Fifty-one years. I couldn’t think what to do with them. I know whose they are. You could ask me. You could ask me any of them.”\n\nAnd she takes it out and turns it over. In her palm, among the ash that’s in the creases of it, are a small brass stud and a blue bead, bluer than the one you’d found. She has gone straight to them. She hadn’t needed to look.`,
          `You walk home by the pass. The nine are ahead of you with the jar on a borrowed barrow, arguing over which horse gets the green ones. Grandaunt Mu’s on the barrow too. It seems that nobody could think where else to put her. Six asked if she had any things, and she said not since the bird.\n\nDugu Xue’s got Sir over her shoulder. She sewed the eyes in herself, on a rock, by the last of the light, and they’re the right size. He looks as if he knows something about the landlord. She hasn’t spoken for two miles.`,
        ],
        ask: "Where the road narrows between the stones she stops, though there’s plenty of room. She stands the horse on the ground between the two of you, and waits.",
        answers: [
          { label: "“After you, Sir.”", tone: "righteous", reply: `He goes first. She walks him through very properly, two clops and a pause, and you follow. On the far side she’s standing with her back to you. Then she makes a sound, and it’s four notes, up and up and down and across, all on the one breath, terribly out of tune.\n\n“He’d want it going,” says Dugu Xue. “When he went through a door.” She finds your hand without looking for it, the way she’d find a hilt, and crushes it, and doesn’t give it back until the lamps of the Mountain Gate.` },
          { label: "Get on behind her", tone: "demon", reply: `“There’s no ROOM,” she says. But she’s got a leg over, and she’s holding out her belt to you. So that’s how you come back to Cloudpeak, down the last mile in the dark at a dead gallop, with four legs too many, past nine children and a barrow, and an old woman of eighty shouting, “Oh, go ON!”\n\nYou fall off at the gate. She lands on top of you. This time she doesn’t get up. She lies there with her chin on your chest and the horse’s nose against your ear. “Fourteen,” says Dugu Xue. “I was counting.”` },
          { label: "Wait too. Let her choose", tone: "neutral", reply: `It gets dark. You can hear the barrow squeaking on ahead. “I’ve got a thing,” says Dugu Xue at last. She sounds as though she’s reporting a wound. “I’ve got a thing now, and I like it, and if anybody ever wants to get at me they’ll know where to go.” She looks at the horse, and then for quite a time she looks at you. “Two things,” she says.\n\n“Is that bad?” you ask.\n\n“It’s TERRIBLE,” says Dugu Xue. She tucks Sir under one arm and you under the other, and marches you both through.` },
        ],
      },
    },
  ],
  thing: {
    name: "A Horse Called Sir",
    glyph: "馬",
    look: [
      `A horse on a stick, with red feathers, yellow teeth and a notch in one ear. One eye’s brass and one is blue, and they have both been in the fire.`,
      { by: "1c", say: [`There’s room on him for two, if neither minds falling off.`, `On the tack-room wall beside him is a column of figures. The last of them is a *14*, underlined until the plaster gave.`, `He sleeps by the gate, on the side where you stood that night.`] },
      { by: "2c", say: [`A cloth dog with one ear is generally sitting on him. He has to be held with your thumb there.`, `Nobody else’s hand may touch him without asking. It’s a rule. It’s cut into the gatepost.`, `Next to him stand nine more, all with teeth. One of them is the size of a spoon.`] },
      `When there’s a door, he goes first.`,
    ],
    lifts: ["hunting"],
    art: "A battered hobby horse leaning in the corner of a lamplit tack room: carved camphor head with a cross face, bared yellow teeth, a notched ear, a crest of bright red heron feathers, one brass-stud eye and one blue-glass bead eye so that it seems to wink, a black war-cloak spread over it like a horse blanket; a small one-eared cloth dog sits on it; beside it a row of nine smaller stick horses and a big glass jar full of buttons and beads; tally marks scratched on the wall.",
  },
  ends: [
    `Dugu Xue led ten stick horses against the last Burning Night of the old camps, and put it out. On the way home the Sovereign stood aside at a narrow place in the road, and a wooden horse named Sir went through it first.`,
    `Dugu Xue and nine pupils charged the Burning Night on stick horses and drowned it in buckets. The Sovereign rode pillion on the way home, and they were both thrown at the gate.`,
    `Dugu Xue put out the Burning Night of the old camps, and carried home a wooden horse with her brother’s name for it. She told the Sovereign that she now had two things, and that it was terrible.`,
  ],
  later: [
    { who: "duguxue", talk: { id: "duguxue_ul_mu", line: `Grandaunt Mu’s living over the tack room. She sits there with that jar, and they bring her a button, and she tells them whose it was and what it was called. There was a pig called Uncle. It takes her all evening. Nobody’s asleep. I’ve got no discipline left AT ALL.`, replies: [{ say: "Have you forgiven her?", back: `No. *She thinks about it.* I bring her an egg in the mornings. I put it down quite hard.` }, { say: "What about her tin bird?", back: `Yan Ming’s got the wing. She’s been building backwards from it for a week. She says it’s only for practice. It goes round, and it sort of TWEETS. I’m not to tell anyone. I’ve told four people.` }] } },
    { who: "duguxue", talk: { id: "duguxue_ul_real", line: `Six got up on a real horse today. In the paddock. She put the dog on, and she put herself on, and she looked down at me and said, “You can hold the rope, Teacher, if you’re scared.” ME!`, replies: [{ say: "Were you?", back: `I held that rope with both hands. My knees were going. *Fiercely.* It had a thistle! It looked at me and it had a THISTLE!` }, { say: "Your turn next.", back: `I got one leg over the fence. That’s a start. It’s a slow business. *She stops.* No. I’m slow. Don’t you ever tell anybody I said that. The horse was fine.` }] } },
    { who: "yanming", talk: { id: "yanming_ul_sir", line: `A certain person came to my forge asking if you can shoe a stick. HA! I said, love, he’s only got the one end. She said, “Then it’ll be CHEAP.” So he’s got a shoe. It’s silver. I never laughed so much, and then I got on with it, and I didn’t laugh.`, replies: [{ say: "Did she tell you about him?", back: `Not a word. She put him on the anvil and held his head while I did it. “He’s not used to noise,” she says. *She blows her nose like a bugle.* It’s the quench. It gets in your eyes.` }, { say: "What did you charge her?", back: `One ride round the yard. I did it in twenty-two. She says that’s shocking, I’ve a seat like a coal sack, and I’m to come again on Thursday.` }] } },
  ],
};
