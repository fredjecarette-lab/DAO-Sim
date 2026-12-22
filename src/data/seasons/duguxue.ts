import type { SeasonWriting } from "./types";

/** Dugu Xue’s seasons. */
export const SEASONS_DUGUXUE: SeasonWriting = {
  id: "duguxue",
  turn: {
    winter: `“Snow. Good. Snow shows every footprint, so nobody sneaks up on anybody.” *She catches a flake on her blade and grins at the two halves.* “Drillmaster Gong said a winter’s ten thousand needles. I say it’s ten thousand chances to beat you before spring. Come out to the yard, Sovereign. Bring your sword. Keep your sleeves down; I want you to have an excuse.”`,
    spring: `*She has a plum blossom stuck behind her ear and clearly doesn’t know.* “Spring. Mud in the Arena, rain in the scabbards, everything growing like it’s got something to prove.” *She cracks her knuckles.* “I respect it. Things that fight their way up through ash.” *A sidelong look.* “You’ve got that look. What. Is there something on my face?”`,
    summer: `“Too hot for armour. Too hot for sense.” *She’s on the Arena wall in her shirtsleeves, boots off, feet dangling, a jar of sorghum sweating beside her.* “Summer’s for long bouts and short nights. And rivers, apparently, which I’m told I have to learn.” *She scowls at the horizon.* “Don’t laugh. The river won once. It doesn’t get twice.”`,
    autumn: `*She’s standing under the maples with her brother’s broken sword across her shoulders, watching the leaves come down.* “Everything lets go in autumn. Leaves, fruit, the heat.” *She catches a red leaf, looks at it, lets it go.* “I’m bad at letting go. Ask any sword I’ve broken.” *A crooked grin.* “Stay close this season, Sovereign. I’d rather hold on to something that holds back.”`,
  },
  outfits: {
    winter2:
      "A short black quilted fighting jacket lined with crimson, sleeves bound, breath steaming, sword drawn, splitting snowflakes alone in a frozen drill yard at dawn.",
    spring:
      "A crimson spring robe kilted up for sparring over black trousers, plum blossom caught in her raven hair, laughing in a muddy Arena with a wooden practice sword.",
    spring2:
      "A black oiled-straw rain cape and wide bamboo hat over crimson, rain streaming off the brim, her brother’s broken sword on her back, on a misted ridge path.",
    summer2:
      "A sleeveless crimson-black wrap top and rolled black trousers, barefoot and knee-deep in a shallow river, glaring at the water, her sword held high and dry.",
    autumn:
      "A crimson riding robe with black leather bracers and a short black cape, red maple leaves whirling round her, standing on a grey ash ridge above the Wastes.",
    autumn2:
      "A rust-red and black quilted vest over a loose white shirt, a jar of sorghum spirit at her hip, sitting on the Arena wall under a huge harvest moon.",
  },
  festival: {
    title: "Stars over the Clan Wall",
    painting:
      "Night on the old Dugu clan wall above the grey Ashen Wastes: Dugu Xue in crimson-black silks laughs, letting a red paper lantern climb toward a faint star on a cord tied to her sword hilt; the Sovereign beside her holds his own.",
    pages: [
      `*She doesn’t take you to the town, where the Wastes folk hang their lanterns in the market and sell candied haws on sticks. She takes you up.* *The old Dugu clan wall runs along the ridge above the Wastes like a broken spine, and at its east end, where the watch never bothers to walk, a stair of fallen stones leads to the top.* *She climbs it two at a time with two red paper lanterns under one arm and a jar of sorghum under the other.* “Children’s end of the wall,” *she says, dropping onto the parapet with her legs over the drop.* “Elders had the gatehouse. We had this.” *She hands you a lantern.* “Sit. Not there. That’s a bad stone. There.”`,
      `*The ash haze over the Wastes is thin tonight, and the stars come through it one by one.* *Below, the town’s lanterns begin to rise: dozens, then hundreds, little red lights climbing through the grey.* “Lantern Night, we were allowed up here till midnight. Every child got one lantern and one star.” *She points with the jar.* “You pick your star. You tie the lantern’s cord to your sword hilt, a long cord, and you let it climb. Whoever’s lantern gets closest to their star before the candle dies wins.” *She drinks.* *You ask what they win.* *She looks at you as if you are very slow.* “Wins. That’s the prize. You’re Dugu for a night. Keep up.”`,
      `*She ties her cord to her hilt with a knot that would hold a horse, then reties yours, because yours is apparently a disgrace.* “My brother always picked the dimmest star. Said nobody would fight him for it.” *She says it the way she says everything, flat and quick, like a cut she wants over with.* *Then she points: a faint one, low over the Wastes, nearly lost in the haze.* “That one’s his. Still.” *Her finger moves up, and up, to the brightest star in the east.* “That one’s mine. I always picked the brightest. Never won once. Lanterns don’t climb that high.” *She grins and lights her candle from yours.* “Pick yours, Sovereign. One you think you can reach. Or don’t. I never did.”`,
    ],
    ask: "“Lanterns go up, so do wishes. That’s the rule down in the town, anyway. Go on, then. What are you wishing for?”",
    wishes: [
      {
        label: "For Cloudpeak: a sect nobody has to survive",
        reply: `“Nobody has to survive.” *She turns that over like a blade she’s checking for flaws.* “The Tomb had a gate and a hundred children and one way out. Your mountain has a gate and stairs and a kitchen.” *She watches your lantern climb.* “Fine. Good wish. I’ll guard it. And if anybody ever tries to make your disciples fight each other for a door, I’ll be the one standing in it.”`,
      },
      {
        label: "For your Dao: an edge that knows when to stop",
        reply: `*She snorts.* “An edge that knows when to stop. You sound like Yan Ming.” *But she goes quiet, watching the cord pay out from her hilt.* “Gong said the cut’s half of it. The other half’s the pull back, so the blade’s there for the next one.” *She tugs her cord, gently, and the lantern dips and steadies.* “Huh. Maybe that’s what you meant. Don’t tell me if it was.”`,
      },
      {
        label: "For her: a fight that is hers, every year",
        reply: `*Her head comes round fast.* “Mine.” *For a breath she has nothing to say, which you have seen perhaps twice.* “Everything I ever fought, somebody chose for me. The clan. The Tomb. Heaven, apparently.” *She looks at the brightest star and her lantern far below it.* “Every year, then. Up here. You and me and a lantern that won’t reach.” *A crooked grin.* “I’ll lose to that star till I’m old. Best fight I’ll never win.”`,
      },
    ],
    close: `*Both candles die at almost the same moment, two red sparks going out against the stars, and she declares it a draw before you can argue.* *On the way down she stops, cuts the red cord from her hilt and knots it into a sword tassel with quick, hard fingers.* “Here. Winner’s cord. Draw counts.” *She tosses it to you without looking.* “Next year I’m picking a dimmer star.”`,
    keepsake: {
      name: "Dugu Xue’s Lantern Tassel",
      desc: "A red lantern cord, cut from her sword hilt on the old clan wall and knotted into a tassel tight enough to hold a horse. She calls it the winner’s cord. It was a draw.",
      icon: "A red silk sword tassel in a hard, tight knot, singed at one end, hanging from a plain steel ring.",
    },
  },
  boudoir: {
    winter: [
      "By a roaring brazier in her bare room beside the Arena, a black fur throw hanging open from her shoulders over a crimson lace bralette and briefs, scars bare, sword in reach, snow at the shutters.",
      "At a snow-bright window, a short black silk underrobe hanging open over a black lace balconette and high-cut briefs, thigh-high red wool stockings, raven hair down, drinking sorghum straight from the jar.",
    ],
    spring: [
      "On a veranda under a plum tree in blossom at night, a sheer black gauze slip tied at one shoulder with a crimson ribbon over a plum-red lace bandeau and briefs, petals on her scarred shoulders.",
      "Barefoot in a courtyard in warm spring rain, a thin crimson undershift soaked through and clinging over a white lace bodysuit, head tipped back and mouth open to the rain, laughing, petals on wet stone.",
    ],
    summer: [
      "Ankle-deep at the edge of a moonlit pool below a waterfall, in a crimson lace dudou tied at her neck and black lace tie-side briefs, bare legs, arms folded, scowling at the water.",
      "Sitting on a warm flat rock above the moonlit pool, a wine-red lace teddy under a wet black gauze robe slipping off both shoulders, hair streaming, legs in the water, grinning in triumph.",
    ],
    autumn: [
      "Lying across her bed on an open russet brocade robe among blown-in red maple leaves, in a black lace breast-band and briefs she plainly finds ridiculous, propped on one elbow, daring you to laugh.",
      "On her veranda under the harvest moon, a rust-red lace chemise beneath a loose crimson silk sleeping robe with the sash undone, her brother’s broken sword across her bare knees, leaves drifting past.",
    ],
  },
  nights: {
    winter: {
      title: "Ten Thousand Needles",
      pages: [
        `*She comes in from the drill yard with snow in her hair and her knuckles split from the cold, and doesn’t say a word until she has kicked off her boots, stripped her wet silks off in one sour heap by the door, and dragged the black fur throw off the bed and round her shoulders.* *Under it she wears a crimson lace bralette and briefs, and her scars stand out pale in the brazier light.* *She drops cross-legged in front of the coals, close enough to scorch, her sword laid within reach of her right hand.* “Twelve hundred flakes,” *she says.* “Split twelve hundred. Gong would’ve called me slow.” *She holds her raw hands to the fire.* “Sit. You’re letting the warm out.”`,
        `*You sit behind her. She lets you, which is still new, and leans back an inch at a time until her shoulders rest against your chest.* “Know where I spent my first winter after the Tomb?” *She doesn’t wait.* “Gong’s yard. He gave me a mat in the woodshed and a pine to stand under. Ten thousand needles a winter. If I came in before I’d split my count, I didn’t eat.” *She laughs, short.* “The clan said warm makes a blade soft. So I never came in. Not one winter. Not even when nobody was counting any more.” *Her fingers tighten in the fur.* “Nineteen winters, Sovereign. This is the first one I’ve come in before dark.”`,
        `*Some time after the brazier burns low she gets up, restless, and the fur slides off her and stays where it falls.* *She changes into a black lace balconette and high-cut briefs, pulls on a short black silk underrobe she doesn’t bother to tie and a pair of thigh-high red wool stockings from the chest, and goes to the window with the jar of sorghum.* *Outside, the snow has turned the Arena into a white field, smooth as an unbroken guard. Her hand keeps drifting to her hip, where the sword isn’t.* “Look at it. Perfect. Nobody’s split a flake out there for an hour.” *She drinks.* “Every part of me says go out and do another thousand. Every part.” *She doesn’t move.*`,
        `*She sets the jar on the sill and stares at her reflection in the dark glass: raven hair loose, the black silk hanging open over black lace, red wool to her thighs, a woman who looks, for once, like she’s going nowhere.* “I like it,” *she says, as if confessing to a theft.* “The warm. The fur. Coming in. You behind me, making the room smell of ink and cold tea.” *Her jaw sets.* “And all I can hear is Gong. Warm makes a blade soft.” *She turns from the window to face you, arms folded, every line of her braced like a stance.* “I’ve never once been soft. I don’t know what I’d be.”`,
      ],
      ask: "“Tell me straight, Sovereign. If I stay in out of the cold all winter, warm, with you, do I go soft?”",
      answers: [
        {
          label: "Cold steel shatters; warm steel holds its edge",
          reply: `“Shatters.” *She frowns.* *Then her eyes narrow.* “That’s Yan Ming’s. She told me that when I was fifteen and snapped a blade on a frozen morning. Steel’s brittle in the cold. You warm it before you work it, or it breaks.” *She looks at her split knuckles as if seeing them for the first time.* “Nineteen winters I’ve been the frozen blade.” *A long breath goes out of her, and with it something she has held braced since she was eleven.* “Fine. I’m warming up. Before I work.” *She crosses the room and climbs into your lap without ceremony, blanket and all.* “Don’t you dare call this soft. It’s maintenance.”`,
        },
        {
          label: "Promise to keep her sharp yourself, nightly",
          reply: `*The grin starts at one corner of her mouth and takes its time.* “Nightly.” *She lets the blanket drop from her hips.* “That’s a lot of drills, Sovereign. Gong only made me do ten thousand needles.” *She walks you back towards the bed the way she walks an opponent to the edge of the ring: short steps, no wasted motion.* “Sloppy guard,” *she observes, when the backs of your knees meet the frame.* “See? You need the practice worse than me.” *She pushes you down and follows.* “I’ll count. You’ll lose count. That’s how I’ll know I’m winning.”`,
        },
        {
          label: "Split your needles at dawn; come in at dusk",
          reply: `“Both.” *She says it slowly, testing the weight.* “Train at dawn. Come in at dusk. Like it’s a drill and not a failure.” *She thinks about it with her whole face, the way she reads a stance.* “Gong never said you couldn’t come in after. He just never said when.” *She snorts.* “Probably didn’t know. Man lived in a woodshed.” *She drinks and hands you the jar.* “Dawn, then. A thousand, not ten. You’re coming with me, so I’ve got someone to beat.” *She sits on the sill with her feet in your lap.* “And at dusk you’re the door.”`,
        },
      ],
      close: `*She banks the brazier herself, which she never does, and leaves her sword on the far side of the room, which she never does either.* *The snow keeps falling past the window, smooth and white and unsplit, and nobody goes out to cut it.* *At dawn you wake to the sound of a blade in the yard, and find the fur throw tucked round you, and her side of the bed still warm.*`,
    },
    spring: {
      title: "Half a Birthday",
      pages: [
        `*You find her on her veranda after dark with two cups, one jar and a plum tree in blossom leaning over the rail as if it wants a drink.* *She has put on a slip of black gauze so sheer the lamplight goes straight through it, tied at one shoulder with a single crimson ribbon over a plum-red lace bandeau and briefs; petals have settled on her bare shoulders and she hasn’t brushed them off.* *She pours both cups to the brim and pushes one at you without looking.* “Drink that. Don’t ask yet.” *She drinks hers in one go.* *Then she pours a third and sets it on the rail, under the blossom, and doesn’t touch it.*`,
        `“It’s my birthday.” *She says it to the plum tree.* “Was. Is. Another year today, by the clan book.” *She turns the empty cup in her scarred fingers.* “His too. Twins. Every spring the clan cook cut one birthday peach in half and we fought over the halves, and I always took the bigger one, and he always let me and pretended he hadn’t.” *A short laugh.* “Eleven springs of that. Then the Tomb.” *She nods at the full cup on the rail.* “Nineteen springs I haven’t said the day out loud. If it’s mine, it’s his. And he doesn’t get any more of them.” *Her voice doesn’t shake. Her hand does, a little, and she lays it flat on the boards to stop it.*`,
        `*Thunder rolls somewhere over the peaks, and the first warm drops hit the roof.* *She lifts her head like a hound.* “It always rained. Every birthday. The clan said it was an omen. He said the sky was crying because it didn’t get any peach.” *She is on her feet at once.* “Hold that.” *She ducks inside and comes back in a white lace bodysuit under a thin crimson undershift, the black gauze left in a heap on the bed.* “Gauze in the rain’s a waste of good gauze.” *Then she is off the veranda and out into the courtyard, and the rain comes down properly, soft and warm, and soaks the crimson silk through in a dozen breaths until it clings to every line of her.* *She tips her head back, eyes shut, mouth open, catching rain like a child.*`,
        `*You come down the steps after her. The rain is warm as bathwater and smells of blossom and wet stone.* *She opens her eyes and looks at you, water running off her chin, the crimson silk gone dark and close as a second skin.* “We did this. Every year. Stood in it till somebody shouted.” *She wipes her face with the back of her wrist, which does nothing.* “Nobody shouted, after. Nobody was left who knew to.” *She looks at the sky.* “I keep thinking I took the bigger half every year so he’d have something to forgive me for. And then I took the whole thing. Walked out with his sword and all his birthdays.” *Her laugh cracks clean down the middle.* “Grown woman, standing in the rain with her mouth open. Some war-god’s bride.”`,
      ],
      ask: "“It’s his day too. Is it wrong, wanting a birthday he doesn’t get?”",
      answers: [
        {
          label: "Keep it for both of you, and eat his half",
          reply: `“Both.” *She stares at you through the rain.* “Eat his half.” *Something in her face gives way, the way a stance gives when the fight is over.* “He’d hate that. He’d love that.” *She laughs, wet and loud, and the courtyard throws it back.* “He always let me have the bigger one. Fine. I’ll have both. Every year. And you’ll cut the peach, because you’re the only one I trust with a knife near me on my birthday.” *She leans into your chest, soaked through, and stays there.* “Rain’s for him. Peach is for me. You’re for me too. Don’t argue.”`,
        },
        {
          label: "Say you’ll give her something worth the day",
          reply: `*Her eyebrow goes up, dripping.* “Worth the day.” *She looks you up and down, slowly, the way she sizes up a blade on a rack.* “Big promise. Nineteen springs I’ve had nothing but rain.” *She hooks two fingers in your sash and tugs you closer, until the soaked silk is pressed against you and there’s no rain left between.* “All right, Sovereign. Here’s the rule. Every birthday from now on you owe me a bout. Real steel.” *Her grin is crooked and hungry.* “And after it, this. Every year. If you miss one I’ll know you’re dead, and I’ll be very angry about it.”`,
        },
        {
          label: "Ask what her brother would have said",
          reply: `*She goes still in the rain.* *For a long time she doesn’t answer, and you think she won’t.* “He’d say: ‘Xue, you took the bigger half again.’” *Her voice does his, softer, higher, eleven years old.* “And I’d say: ‘So?’ And he’d say: ‘So eat it, then. Don’t just hold it.’” *She stops.* *Her hand comes up and presses against her mouth.* “He did say that. Every year. I forgot. Nineteen years and I forgot.” *She lowers her hand.* “Eat it. Don’t just hold it.” *She breathes out, long and ragged.* “Fine. By the Tomb. I’ll eat it.”`,
        },
      ],
      close: `*She drinks the third cup on the rail at last, in one swallow, and wishes the plum tree a happy birthday in a voice that dares it to answer.* *The rain goes on all night. Somewhere in it the soaked crimson silk ends up on the veranda steps, and the lamp goes out.* *At dawn there is a peach on your pillow, cut exactly in half. She has already eaten the bigger one.*`,
    },
    summer: {
      title: "The River Won",
      pages: [
        `*She chose the hour herself: past midnight, when the whole mountain is asleep and nobody can watch the Last Blade of the Dugu Tomb lose to a pool of water.* *The pool below the falls is black and still, silver where the moon touches it. Dugu Xue stands at its edge in a crimson lace dudou tied at the neck and black lace briefs knotted at her hips, ankle-deep, arms folded, glaring at the water as if it owes her money.* *Her sword lies on the bank. She keeps glancing at it.* “It’s deeper than it looks.” *It isn’t.* “Don’t tell me it isn’t. I know what you’re about to say. Your face is saying it.”`,
        `*She stands at knee depth through three of your breaths and eleven of her curses, and when she goes in it’s all at once, like a charge, and she comes up spluttering and furious with her hair plastered over her face.* “It moved!” *Water does that, you tell her.* “I know water does that.” *She grabs your arm hard enough to bruise and doesn’t let go.* *You hold her under the ribs while she kicks, and she kicks the way she fights, with total commitment and no plan at all, and goes under twice more.* *Between the second and the third she gasps,* “I was sixteen. Boy in the Wastes said I couldn’t cross a river. Half a day on the bank, cutting at it.” *She spits water.* “River won. It doesn’t fight back. That’s what I can’t stand.”`,
        `*Eventually she wades out, streaming, and climbs onto the flat rock above the pool, which has held the sun all day and is still warm as a stove.* *She changes behind the rock into a dry teddy of wine-red lace from her bundle, pulls the black gauze robe over it, and it soaks through at once and slides off both shoulders, and she lets it.* *Her hair runs water down her back. Her legs hang in the pool.* “It’s not the water,” *she says after a while.* “It’s that you can’t stand on it. Everything I know starts with the feet. Guard, stance, footwork. In there, there’s nothing to stand on.” *She kicks at the surface and watches the moon break into pieces.* “In the Tomb there wasn’t anything to stand on either. Just the dark. And the others.”`,
        `*She is quiet a while.* “I’m not afraid of drowning. I’m afraid of going under and you watching me thrash.” *She doesn’t look at you.* “I’ve let you see me bleed. I’ve let you see me cry, once; don’t mention it. I’ve never let anyone see me lose without a fight in me.” *She looks down at her reflection, broken and mending on the black water.* “That boy laughed till he fell over. I wanted to cut him in half. I didn’t. I just walked away dripping.” *Her hand finds yours on the warm stone and grips.* “I want to go back in. I want you there when I do.”`,
      ],
      ask: "“So tell me, before I go back in. If I go under, what do you do?”",
      answers: [
        {
          label: "Hold her up until she stops fighting it",
          reply: `“Until I stop fighting.” *She snorts.* “That could be a long night.” *But she’s already sliding off the rock.* *You go in with her, and when she sinks you hold her, one arm under her back, and you don’t let go and you don’t say anything, and she thrashes, and slows, and then, very gradually, doesn’t.* *She’s floating. Your hand is still under her, but barely.* *She stares up at the moon with wide eyes.* “Sovereign.” *Very quietly.* “I’m not standing on anything.” *A shaky laugh.* “Don’t you dare move that hand.”`,
        },
        {
          label: "Let her sink a little; she learns faster",
          reply: `*Her eyes narrow to slits.* “Let me sink.” *She considers you, and the water, and you again.* *Then she grabs your collar and goes off the rock backwards, taking you with her.* *You come up together, her laughing, you spitting, the gauze floating round her like spilled ink.* “There!” *she crows, clinging to your neck, legs locked round your waist.* “Now we’re both sinking. Fair fight.” *She doesn’t let go. She doesn’t need to stand on anything; she’s standing on you.* “This is how I’m learning,” *she announces.* “I’ve decided. You’re the ground.”`,
        },
        {
          label: "Treat it like a parry, not a blow",
          reply: `“A parry.” *She frowns at the water.* “You don’t meet the blade. You let it slide and go where it wants.” *She thinks about it like a sword-form, lips moving.* *Then she slides into the pool alone, lies back stiff as a plank, sinks, comes up swearing, and tries again.* *On the fifth try she stops kicking.* *The black water takes her weight, and holds it, and her hair spreads round her head in the moonlight.* “Oh,” *she says to the sky.* “Oh. It was only waiting for me to stop.” *She floats there, astonished.* “Don’t tell Gong. He’d want the lesson.”`,
        },
      ],
      close: `*She floats until the moon has moved a hand's width, and then she swims, badly, three strokes, and stands up in water that only reaches her waist and roars at the moon as if she has taken a city.* *You carry her up the bank because she claims her legs have forgotten how. The gauze stays in the pool.* *By morning she has told the entire Arena that she has beaten the river. It was, she says, a very close fight.*`,
    },
    autumn: {
      title: "The Door at Dawn",
      pages: [
        `*Her shutters are open and the wind has blown half the maple across her floor, leaves red as cuts. She hasn’t swept them.* *She’s lying across the bed among them on an open russet brocade robe, propped on one elbow, in a black lace breast-band and briefs so delicate they look out of place on her, like a silk ribbon on a war-axe.* “Yan Ming,” *she says, before you can open your mouth.* “She said I should own one soft thing. I said I’ve got you. She said that doesn’t count.” *She tugs at a strap and scowls.* “It itches. Laugh and I’ll put you through the wall.” *You don’t laugh.* *She looks almost disappointed.*`,
        `*She rolls onto her back and stares at the ceiling, a maple leaf caught in her hair.* “I’m not sleeping tonight. Don’t try to make me.” *She says it lightly.* “It’s tonight. The door. They opened it at dawn, nineteen years ago tomorrow. Every year I sit up. I don’t know why. It’s not as if I’m waiting for it to open again.” *She picks the leaf out of her hair and turns it over.* “The first year I sat up, I thought I’d hear them. The others. Ninety-nine.” *She lets the leaf fall.* “I never do. Just the wind. Just leaves.”`,
        `*Near midnight she gets up, changes into a rust-red lace chemise, pulls a loose crimson silk sleeping robe over it and doesn’t tie it, takes her brother’s broken sword down from its rack, and goes out to sit on the veranda edge with it across her bare knees.* *The harvest moon sits fat and gold over the Arena. Leaves drift down past her, and when one lands on the blade she brushes it off with her thumb.* *You sit beside her. She leans against your shoulder by careful inches, the way she does when she is choosing to.* “Everybody knows what I was at eleven,” *she says.* “It’s the only thing anybody knows about me. The girl who walked out.” *She tilts her head to look at you.* “Nobody knows a thing about what you were.”`,
        `“You’re older than the Tomb. Older than the clan. Older than the Wastes, for all I know.” *She turns the broken sword so the moon runs down it.* “Ten thousand years, and they burned your mountain and wrote you out of the books, and you came back.” *Her thumb stops on the snapped edge.* “I hate that I don’t know you the way you know me. You knew where I’d feint before I did. You knew what Duan Lie would say. You knew where this sword should hang.” *She looks at you hard, the way she looks at an opening.* “Give me one. One thing nobody else has. Something from before you were old.”`,
      ],
      ask: "“What were you, at eleven? Before any of it. Tell me one thing about that boy.”",
      answers: [
        {
          label: "Tell her of a boy who climbed too high",
          reply: `*You tell her about a boy on a mountain, before there was a sect on it, who climbed a pine far too high to see what lay over the ridge, couldn’t get down, and sat up there all night, too proud to shout.* *She listens with her whole body, the way she listens to a blade being drawn.* “All night.” *Her mouth twitches.* “Too proud to shout.” *She starts to laugh, helpless, her forehead dropping onto your shoulder.* “By the Tomb. You were me. You were exactly me.” *She wipes her eyes.* “What was over the ridge?” *You tell her: another ridge.* *She laughs harder.* “Of course it was.”`,
        },
        {
          label: "Say he’d have challenged her, and lost",
          reply: `“Lost.” *Her eyebrows climb.* “You’d have lost to me. At eleven.” *She sounds delighted and suspicious in equal measure.* “I was the best in my year. I was the only one left in my year.” *Her grin falters, then comes back harder, because she makes it.* “Fine. You at eleven, me at eleven, the children’s end of the wall, sticks.” *She sets the broken sword down beside her, carefully, and turns to you, the robe sliding off one shoulder.* “I’d have broken your stick and you’d have sulked.” *She leans in.* “And then I’d have shared my plums with you. Sour ones. That’s how you know a Dugu likes you.”`,
        },
        {
          label: "Admit you can no longer remember him",
          reply: `*She lets the silence ring like a parry.* “Can’t remember.” *You tell her the truth: ten thousand years wear a life down to the bone, and that boy is one of the things that wore away. You have his name. You don’t have his face.* *She sizes you up from boots to crown, as she would a duellist, turning the broken sword in the moonlight.* “Ninety-nine names,” *she says at last.* “I used to have thirty-one of them. I’ve got them all now, because I made myself.” *She lays her hand flat on your chest.* “So we’ll do yours the same way. Whatever comes back, you tell me, and I’ll keep it. I’ve a good memory for the ones nobody else kept.”`,
        },
      ],
      close: `*She doesn’t sleep. Neither do you.* *She sits against your chest with the broken sword across both your knees and the crimson robe round both your shoulders, and somewhere in the small hours she starts to hum four notes, and then a fifth, and gets it right.* *At dawn, the hour the door opened, she draws one long breath and lets it go.* “There,” *she says.* “Morning. Let’s go and eat something.”`,
    },
  },
};
