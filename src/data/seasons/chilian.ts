import type { SeasonWriting } from "./types";

/** Demoness Chi Lian’s seasons (Crimson Lotus Gorge). */
export const SEASONS_CHILIAN: SeasonWriting = {
  id: "chilian",
  turn: {
    winter: `*She has had every brazier in the palace lit at once, and still lounges as close to the throne-spring’s steam as she can get without being in it.* “Winter, boy. The snow comes all the way down the Gorge and melts before it can touch my water. Very wise of it.” *She lifts her cup.* “Come and stand in my steam. You look cold, and I find it personally offensive.”`,
    spring: `“Spring.” *She stretches on her cushions while the warm rain hisses on the springs.* “The rim sects send their spring tribute, the miners send me their new boys, and every lotus in the Gorge decides to be scandalous at once.” *She watches you over the rim of her cup.* “Everything comes to me in spring, darling. You were simply a little early.”`,
    summer: `*She is lying on a wet black rock with her feet in the spring, utterly content, while her guards wilt at their posts.* “Summer. The only honest season. Everyone sweats, boy, even the righteous, and nobody can pretend they came to the Gorge for the scenery.” *She pats the rock beside her.* “Sit. You are the only man in the south who looks better hot.”`,
    autumn: `“Autumn.” *She watches a red leaf spin down through the steam and land in her wine, and drinks it anyway.* “The tribute carts come down the rim road to the Waiting Stone, and I decide how long each one sits there. My favourite season.” *She smiles at you sidelong.* “You never have to wait, boy. I haven’t decided why. When I do, you may start.”`,
  },
  outfits: {
    winter2:
      "A high-collared crimson brocade coat with black lacquer buttons and gold lotus embroidery, open over a black silk gown, lounging on velvet beside steaming red springs as snow falls.",
    spring:
      "A light coral outing gown with sheer red sleeves and a gold-stitched sash, a red camellia in her hair, strolling the rim road above a red-misted gorge.",
    spring2:
      "A black oiled-silk rain mantle lined with crimson, hood thrown back, a red paper umbrella on her shoulder, warm rain steaming off the black rocks around her.",
    summer2:
      "A sleeveless crimson silk bodice and a black wrap skirt slit to the hip, gold cuffs on her bare arms, feet in a red hot spring under the noon sun.",
    autumn:
      "Layered robes of wine red and burnt gold with a black silk sash, a sheer maple-leaf veil, lounging on a flat red boulder at sunset, cup in hand.",
    autumn2:
      "A formal black and crimson court gown with a long gold-embroidered train and her red-gold crown of six pins, receiving autumn tribute in the steaming throne cavern.",
  },
  festival: {
    title: "Lanterns That Stay",
    painting:
      "The wine-red throne-spring in a cavern beneath a palace: red lanterns hanging from roots overhead and hundreds more floating on the steaming water around a red lotus-stone throne; Chi Lian lounging on its arm, the Sovereign knee-deep beside her, all crimson and gold.",
    pages: [
      `*Everywhere else in the south, lanterns go up. In the Crimson Lotus Gorge, they stay.* *By dusk the whole court has waded into the throne cavern to the knee, as custom demands, each with a red paper lantern, and one by one they hang them from the roots that grow down out of the ceiling until the cavern glows like the inside of a pomegranate.* *Chi Lian watches from her throne in the heart of the spring, one bare leg over its arm, a cup in her hand.* “Up there they let their lanterns fly off and call it a wish,” *she drawls.* “Down here we hang them where we can see them. A wish you can’t keep an eye on, boy, is just a thing you’ve lost.”`,
      `*The rest are set on the water. Miners with red stripes of dust on their cheeks, priestesses in their veils, Captain Hong in full lacquer looking as though he would rather be boiled: each kneels and sets a lantern on the throne-spring, and the steam carries it slowly round and round the throne and nowhere else.* *Then a runner wades in with a box from the rim: seven white lanterns, unsigned, as every year.* “The Seven Lantern House,” *Chi Lian says, delighted.* “They send seven every Lantern night to remind me how much they hate me. Isn’t it sweet?” *She sets them on the water herself, among the red, and watches them circle her throne like little white sharks.*`,
      `*At the height of the night she slides down off the throne into the water, wades to you through the drifting lights, and puts a lantern into your hands: red paper, a gold lotus, unlit.* “Visitors get one,” *she says.* “Only one. It goes on the water with everyone else’s and stays in my spring until it burns out.” *Her eyes, in the red light, are very bright and very amused.* “So whatever you wish, boy, you’ll be wishing it in my Gorge, where I can keep an eye on it.” *She hands you a brush, and leans on your shoulder to watch you write, quite unashamed about reading it first.*`,
    ],
    ask: "“Well? Don’t be modest, darling, it doesn’t suit you. What does a man like you want badly enough to leave it in my water?”",
    wishes: [
      {
        label: "That Cloudpeak grows rich enough to tempt her",
        reply: `“To tempt me.” *She laughs, low and pleased, and reads it again over your shoulder.* “Do you know how hard that is, boy? I have a cellar of pearls and three centuries of first ore lining the walls.” *She sets your lantern on the water with one finger and pushes it out among the red.* “Still. A sect that wants to be worth my while. That’s the first honest flattery I’ve heard all year.” *Her lips brush your ear.* “Grow, then. I’ll come up your mountain to inspect it. Lounging.”`,
      },
      {
        label: "To look Heaven in the eye and never look away",
        reply: `*Her smile changes, very slightly.* “Never look away.” *She studies the brushstrokes, not the roof of the cavern.* “I play that game with everyone. Whoever looks away first loses. I almost never lose.” *She turns the lantern in her hands.* “Heaven is a very large opponent, boy, and it doesn’t blink. Most men who try it go blind or go mad.” *She sets it on the water.* “You might not. I’d like to watch. From down here, mind. I don’t look up. It’s bad for the neck.”`,
      },
      {
        label: "That her wine is never cold again",
        reply: `*She goes still, the lantern halfway to the water.* *Her eyes flick, just once, to the cup warming on the rim of the throne, the one nobody ever sees her drink from.* “Hm.” *She sets your lantern down gently beside it, not among the others.* “That was either very stupid or very clever, boy, and I don’t yet know which.” *The drawl returns, a fraction late.* “Warm wine. Of all things, for a woman with every pleasure in the south. Fine. Wished. You’ll have to keep it warm yourself.”`,
      },
    ],
    close: `*When the last lantern on the water has burned down to a red smudge, she reaches up and unhooks one from the lowest root: small, red and gold, an ember-moth drowsing inside its paper.* “The moths never leave a lantern once they’re warm,” *she says, and hangs it on your wrist.* “Neither will that. Take it up your cold mountain, boy, and think of my water.”`,
    keepsake: {
      name: "Chi Lian’s Ember Lantern",
      desc: "A small red and gold lantern from the roots of the Hall of Rooted Lanterns, with an ember-moth asleep inside. It never cools, and even in the coldest pass it smells faintly of her steam.",
      icon: "A small red paper lantern painted with a gold lotus, a glowing ember-moth inside, hung on a red silk cord.",
    },
  },
  boudoir: {
    winter: [
      "An open black fox fur coat slipping from her shoulders over a crimson lace balconette and high-cut briefs, lounging on wine velvet beside a brazier of red coals, snow heaped against the barred lattice.",
      "A black lace teddy under a thin red silk shift gone dark and clinging, waist-deep in her steaming private spring, snow falling through the open lattice and melting in the air above her.",
    ],
    spring: [
      "A sheer coral gauze robe printed with red camellias, open to the waist over a coral lace bralette and briefs, one bare foot on her chair at a writing desk on a rain-dark veranda strewn with petals.",
      "A black lace corset with garters and sheer black stockings, a rain-damp red silk wrap about her elbows, camellias in her loose hair, stretched across crimson velvet cushions by a window streaming with warm rain.",
    ],
    summer: [
      "A scarlet lace bandeau and high-cut briefs under red gauze soaked transparent, lying back on a wet black rock beside a waterfall pool, bare legs in the water, in a lantern-lit grotto on a sultry night.",
      "A gold lace triangle bra and tie-side briefs hung with ropes of fine gold chain and coral beads, lounging on a cool marble ledge beneath a turning paper fan, waterfall spray glittering in the lantern light.",
    ],
    autumn: [
      "A black lace dudou worked with gold lotuses and matching lace briefs under a wine velvet robe falling open, perched on a moonlit balcony rail beneath a harvest moon as red maple leaves blow past.",
      "A crimson lace slip on thin gold straps, one strap fallen, a maple-red shawl loose around her elbows, curled in a moonlit window seat reading a letter, red leaves scattered over the sill and floor.",
    ],
  },
  nights: {
    /* ---------------------------------------------------------------- winter: the snow that never lands */
    winter: {
      title: "Snow That Never Lands",
      pages: [
        `*It is the coldest night of the year, and the Demoness of the Crimson Gorge has declared war on it.* *Every brazier in her chamber is lit. The shutters are barred, the cushions heaped, the wine hot. She lies in the middle of it all on wine-dark velvet in a coat of black fox fur she has not troubled to close and, beneath it, a crimson lace balconette and high-cut briefs, and nothing more.* *One bare leg is stretched towards the coals, toes flexing at the heat.* “Shut the door, boy. Quickly. Winter followed you in, and I don’t receive it.” *She lifts the edge of the fur, an invitation and a warning.* “And if your hands are cold, keep them to yourself until they aren’t.”`,
        `*When your hands are warm enough to pass her inspection she lets you in under the fur, and lies against you, and listens to the wind worry at the shutters.* “Snow on the rim,” *she says.* “Feet of it. The Iron Whisk will be shut in for a month, and they deserve it.” *She sips.* “It falls all the way down the Gorge, you know. Down through the red mist, past the shafts, past the palace roofs. And every flake melts a hand’s width above the water.” *Her voice is lazy, and something under it isn’t.* “Three hundred winters, boy, queen of every pleasure in the south, and I have never held a single snowflake. Not one. It always dies just before it reaches me.”`,
        `*At midnight she sits up abruptly, throws back the fur, crosses the room in nothing but the red lace and flings the lattice open on the dark.* *Snow is coming down through the steam outside, slow and enormous, and vanishing in the warm air above her private spring.* *She changes behind the screen into a black lace teddy, pulls a thin shift of red silk over it, and steps down into the water, and the silk goes dark and clings to her at once, the lace showing through from her shoulders to her thighs.* “Once,” *she says, with her back to you.* “My mother carried me up to the rim in winter to see it. I was six. I put out my tongue, and a flake landed on it, and it was so cold I howled.”`,
        `“Mother laughed at me all the way down. Told me a Chi girl is made of fire and has no business with snow.” *She tips her face up to the falling white and watches it die above her.* “So I decided I hated the cold. Easier than admitting I wanted to go back up.” *Steam beads on her bare shoulders; the shift clings dark and red.* “I never went. Three hundred years, and the rim is an hour’s walk. Every winter I think: I could go up, just to stand in it. And every winter I sit here and let it come to me instead, and it never arrives.” *She looks at you over her shoulder, and the drawl is very thin.* “That’s the whole of my rule, boy. Make everything come to you. Even the things that can’t.”`,
      ],
      ask: "“So. It snows on the rim till morning. Tell me what I ought to do about it, and mind your answer; I’ll hold it against you either way.”",
      answers: [
        {
          label: "Carry her up to the rim, wrapped in you",
          reply: `“Carry me.” *She looks at you as if you had suggested dragging the throne up the cliff.* “In this?” *She plucks at the soaked silk.* *But she lets you lift her out of the water and wrap her in the black fox and your own robe besides, and carry her up the long stair and out onto the rim road under the falling snow.* *She is silent the whole way. At the top she puts out her tongue, very solemnly, and a flake lands on it.* “Cold,” *she reports, and does not howl. She laughs instead, into your neck, until she shakes.* “Don’t you dare put me down. I came up here to be carried, not to stand in it.”`,
        },
        {
          label: "Bring the whole snowfall down to her",
          reply: `*You raise one hand over the spring, and the warm air above it stops being warm.* *For one breath the steam lies down flat, and the snow comes through it whole, and lands on the water, and on her shoulders, and in her hair.* *Chi Lian shrieks, a sound the Gorge has not heard from its queen in three centuries, and then stands in the spring with her palms held up, catching flakes, staring at them.* “You,” *she breathes.* “You made it come to me.” *Her eyes come up to yours, dangerous and delighted.* “Do you know how insufferable that is, boy? Now I’ll want it every winter. And I’ll want it done exactly like that.”`,
        },
        {
          label: "Tell her to walk up; you’ll walk beside her",
          reply: `“Walk.” *She says it like a word from a language she once spoke.* “Up the stair. On my own feet. After something.” *The steam stops rising off her shoulders.* “Do you know what you’re asking, boy? I decided at fifteen I would never chase anything again.” *She looks up at the snow dying in the steam for a lazy, deliberate while.* “It isn’t chasing, is it, if it’s an hour away and I’m back by dawn.” *She climbs out, dripping, and stamps her bare feet into her slippers with tremendous dignity.* “Beside me, then. Not behind. And if I howl, you’ll tell everyone it was you.”`,
        },
      ],
      close: `*Much later, back under the black fox, she is still warm from laughing, and her hair is still wet with snow gone to water.* *The braziers burn down to a red glow. The wind gives up at the shutters.* *At dawn there is a little heap of melting snow in an empty cup by the bed, where she put it to keep, and the Demoness of the Gorge is asleep with her cold nose in your neck, entirely satisfied.*`,
    },

    /* ---------------------------------------------------------------- spring: the will she rewrites */
    spring: {
      title: "A Will Every Spring",
      pages: [
        `*Spring rain falls warm on the Gorge, and where it meets the springs it rises again as steam, so that the whole palace smells of wet stone and camellias.* *Chi Lian is at a writing desk on her veranda, which is so unusual that you stop in the doorway to be sure.* *She wears a robe of sheer coral silk printed with red camellias, open to the waist over a coral lace bralette and briefs, and sits with one bare foot up on the chair and a brush in her hand, frowning at a sheet of red paper.* *Fallen petals lie in the wet all round her.* “Don’t gape, boy. Queens can write. We simply prefer to be read to.” *She dips the brush.* “I’m making my will.”`,
        `*You ask, carefully, whether she is ill.* *She laughs.* “I make a new one every spring. Three hundred of them, boy, all down in the cellar with the first ore.” *She waves the brush.* “Every year I leave the Gorge to someone different, let it be known who, and watch what they do. One year the Plum Rain; they sent me so much tea I nearly drowned. One year the Bronze Bell, and they were so excited they told everyone, and four sects tried to murder them.” *A slow, satisfied smile.* “Captain Hong had it the year he refused me something. He went white for a month.” *She looks down at the red paper.* “It’s the most useful document in the south. Nobody ever inherits.”`,
        `*She leaves the will unfinished, rises, and goes behind the painted screen; the coral robe is flung over it.* *She comes out in a black lace corset with garters and sheer black stockings, a rain-damp red silk wrap about her elbows, the lace so fine that the camellias she has pinned in her loose hair are more modest, and she stretches out across the crimson velvet cushions by the window, where warm rain streams down the panes and steams on the sill.* *She props her chin on one hand and looks at you through the red light.* “I couldn’t write a name this year,” *she says.* “I sat there all afternoon. That’s never happened.” *Her free hand plays with a petal.* “Every name I tried sounded like a joke, and then, quite suddenly, like a goodbye.”`,
        `“A will is a game when you never mean to go anywhere.” *Her voice stays lazy; her fingers have crushed the petal.* “Three hundred springs it was a game. Then this spring I had something I didn’t want a rim sect to get, and it wasn’t the Gorge.” *She does not say what. She does not need to.* “And I thought: if I ever did go, the way Chi women go, who would sit up and keep things warm?” *She rolls onto her back on the velvet, hair spilling, camellias crushed, and looks at the ceiling rather than at you.* “I hate this. I liked it better when wills were for frightening people.” *She holds out the brush to you without looking.*`,
      ],
      ask: "“So write it, since you’re so calm. Whose name goes in my will this spring, boy?”",
      answers: [
        {
          label: "Write no name; she isn’t going anywhere",
          reply: `*You take the brush and write nothing at all, and fold the empty sheet, and put it in her hand.* *She stares at it.* “Blank.” *Then she understands, and her mouth does something complicated.* “No heir, because there’s no leaving. That’s your argument.” *She turns the folded paper over and over.* “That’s the most arrogant thing anyone has ever said to me, boy. You’re telling me I’ll still be lounging on that throne when every rim sect has rotted.” *She tucks the blank will into your collar.* “Fine. File it in the cellar with the others. The first honest one.”`,
        },
        {
          label: "Write your own name, and make her earn it",
          reply: `*You write your own name across the red paper, large.* *She sits up so fast a camellia falls out of her hair.* “You.” *She snatches the sheet and reads it, and her eyes go wide, then narrow, and then she laughs until she has to lie back down.* “The Sovereign of Cloudpeak, heir to the Crimson Gorge. Every rim sect in the south will die of fright by summer.” *She folds it with great care.* “It’s perfect. It’s the best will I’ve ever made.” *Her toe finds your shin.* “And don’t expect to inherit, darling. I intend to outlive you purely out of spite.”`,
        },
        {
          label: "Leave it to the miners’ children",
          reply: `“The miners’ brats?” *She stares at you.* *Then, slowly, she sits up, black lace against the velvet.* “The ones with red stripes on their cheeks. Who bring me their first ore in both hands and think I’m terrifying.” *She takes the brush and writes, in a large, careless, beautiful hand: To whoever brings me the smallest lump of ore this year.* “They’ll all try to bring the biggest. One of them will be clever.” *She blows on the ink, pleased with herself.* “There. A will with no leaving in it. Just a game for the children.” *She tosses it aside.* “And you can stop looking at me as though I’ve done something kind, boy.”`,
        },
      ],
      close: `*The will dries on the desk in the warm damp air, and nobody reads it again that night.* *The rain goes on hissing on the springs. The camellias from her hair end up on the pillow, and then on the floor.* *At dawn there is a new red sheet in the cellar among three hundred others, and a maid who swears the Demoness was humming as she filed it.*`,
    },

    /* ---------------------------------------------------------------- summer: the white hair */
    summer: {
      title: "One White Hair",
      pages: [
        `*The Gorge in high summer is a cauldron, and its queen is the only creature in it who is perfectly happy.* *You find her in the grotto beneath her chamber, where a thread of water falls from the rock into a pool, lying on her back on a wet black stone with one arm behind her head.* *She has wrapped a length of red gauze over a scarlet lace bandeau and high-cut briefs to bathe, and the spray has soaked it until it is no more than a blush over the lace, clinging from her breasts to her thighs.* *Lantern light runs over her like oil.* “Summer, boy,” *she sighs.* “The only season I’m never cold. Lie down. I want to look at you in the heat. You glow.”`,
        `*You lie down beside her on the warm stone, and she does look, at her leisure, with the frank attention she usually gives a rim sect’s tribute.* “Hm,” *she says at last.* “You don’t change.” *She draws one wet finger along your jaw.* “All summer I’ve watched you in this heat. Every other man ages in my Gorge. They come down young and wade out grey. You look exactly as you did the day you walked into my spring and didn’t take your boots off.” *She props herself on one elbow.* “The priestesses say there are old things in the world that wear young faces, boy. Like my grandmother. Like me.” *Her eyes are very sharp.* “Like you.”`,
        `*She rises, and the wet gauze stays on the rock, and she walks dripping to the marble ledge by the lattice where cooler air comes in.* *A maid has left her summer jewels there with a dry set of gold lace, and she puts them on as if they were one garment: a lace triangle bra and briefs tied at one side, and over them ropes of fine gold chain and small coral beads looped from her throat to her hips.* *She lies down on the cool marble beneath the paper fan turning slowly on its cord, and holds out her hand to you, palm up.* *There is something in it: a single white hair, coiled on her palm like a thread.* “I found it this morning,” *she says.* “Mine.”`,
        `“Three hundred years, and not one. And this morning, in my mirror, a white hair.” *She laughs, short and annoyed, the way she does when something matters.* “Chi women don’t go grey, boy. They leave before they’re old enough to fade.” *She turns the hair on her palm.* “I didn’t have it pulled. I didn’t send the maid who saw it down the shafts, which my court would expect of me.” *The gold chains rise and fall with her breath.* “I kept it. I don’t know why. I think I was pleased. And then I looked at you, unchanged, and I was frightened, and I couldn’t have told you which came first.”`,
      ],
      ask: "“So tell me the truth, boy, here in my own water, where I’d know if you lied: how old are you, really?”",
      answers: [
        {
          label: "Old enough to be glad of her white hair",
          reply: `*You tell her you are old, older than she thinks, and old enough to be glad of a white hair, because it means she intends to stay long enough to have more.* *The fan on its cord turns twice before she answers.* “Long enough.” *The gold chains glint as she breathes.* “Chi women don’t grow old. They go.” *She closes her fingers over the hair.* “And you’re telling me this one is staying put long enough to go grey beside you.” *She lifts her fist to her lips, absurdly, and kisses her own knuckles.* “Then I’ll keep it. I’ll keep every one. And when I’m as white as Azure Mist, boy, you’ll still have to look at me.”`,
        },
        {
          label: "Older than her rim sects, younger than the scar",
          reply: `*She stares at you.* “Older than the rim.” *Her lips part.* “The Plum Rain are eleven hundred years old, boy. Their founder’s tomb has moss on its moss.” *Then the rest of it lands, and she sits bolt upright on the marble, gold sliding.* “Younger than the scar. You’re telling me you’re somewhere between eleven hundred and thirty thousand, and you let me call you boy.” *She laughs, delighted and appalled, and does not stop for some time.* “Oh, that’s wonderful. That’s the best thing I’ve learned in a century.” *She lies back down slowly and eyes you.* “I’m going to keep calling you boy. It’s funnier now.”`,
        },
        {
          label: "Say nothing, and let her water judge",
          reply: `*You say nothing at all, and let her look.* *The pool behind her lies perfectly still.* *She narrows her eyes.* “Silence. The merchant’s answer. The Truth Spring doesn’t boil for it, and you know that, you wretch.” *But she is smiling, slowly.* “Do you know, that’s the most honest thing you could have said. Too old to say aloud. Too old to fit in a sentence.” *She opens her hand and lets the white hair fall onto your chest, and leaves it there.* “Keep your secret, then. I’ll keep mine. One white hair, and one man older than my Gorge.” *She lays her cheek beside it.* “It’s a fair trade.”`,
        },
      ],
      close: `*The paper fan turns slowly over the marble, stirring the heat, and the waterfall goes on whispering into its pool.* *The gold chains end up in a glittering heap on the ledge.* *At dawn the Demoness of the Gorge is asleep across your chest in the warm grotto, and her maid, coming in with the morning wine, finds a single white hair tied in a tiny red bow on the queen’s jewel tray, and has the sense not to ask.*`,
    },

    /* ---------------------------------------------------------------- autumn: the enemy she paid for */
    autumn: {
      title: "The Last Letter",
      pages: [
        `*The autumn tribute has come and gone, and the maples on the rim have turned the colour of her court silks.* *You find her on the balcony with the moon behind her, wrapped in a robe of wine-red velvet she has not bothered to close.* *Beneath it is a dudou of black lace worked with gold lotuses, tied at her neck and once at the small of her back, and briefs of the same lace: the velvet slides off one shoulder, and her bare legs are crossed on the cushioned rail where she sits, one foot swinging over the drop.* *Red leaves blow past her and on down into the steam.* *She has a letter in her lap. She is not reading it.* “Sit, boy. Somebody died.”`,
        `“A swordsman. You won’t know the name; nobody does.” *She turns the letter over.* “Two hundred and sixty years ago I was forty and bored, and I found a wandering sword with a good arm and no prospects, and I paid him to hate me.” *She smiles at the moon.* “A grievance, a little money, a hill on the rim, and orders to gather every malcontent the other five sects threw out. The Seven Lantern House.” *A leaf lands on her knee; she flicks it away.* “He hated me faithfully for two hundred and sixty years, darling. Seven white lanterns every festival. And he was the only soul in the south who knew I lit his first one.”`,
        `*She slides off the rail and goes in, and the velvet stays behind on the balcony like a shed skin.* *In the window seat she curls up in a slip of crimson lace on two thin gold straps, one of which has given up, a maple-red shawl loose about her elbows, and at last unfolds the letter in the moonlight.* *Red leaves have blown in across the sill and the floor around her.* “His last,” *she says.* “His successor sent it down with the autumn cart, sealed and unread. They think it’s a curse.” *She reads it aloud in a dry, careful voice.* “Demoness. I have hated you for two hundred and sixty years exactly as instructed. It was the best work I ever had. The tea is in the usual place.”`,
        `*She folds it very small.* “He was the only enemy I ever had who was honest.” *Her voice stays perfectly lazy; the letter in her fingers is creased white.* “Everyone else hates me because they want something. He hated me because I paid him to, and he never once cheated me on it.” *She looks out at the rim, where somewhere a hill is dark tonight.* “His House doesn’t know. His heirs will go on hating me because he taught them to, and not one of them will ever learn that the woman they curse every festival is the one who lit their first lantern.” *She laughs, very quietly.* “I’m the only one left who knows, boy. And now you.”`,
      ],
      ask: "“So tell me, since you’re the only other one who knows. Do I tell his House who lit their first lantern, or do I let them hate me forever?”",
      answers: [
        {
          label: "Tell them at his grave, and honour him",
          reply: `“At his grave.” *She looks at you as if you had suggested she climb the rim in her slip.* “Stand before the whole Seven Lantern House and say: I made you. He was my man. He did it beautifully.” *She stretches, slow as steam, and takes her time about answering.* “They’d draw their swords. Some of them would weep. One of them would try to kill me, and I’d have to let him, a little, out of respect.” *She smooths the letter flat on her knee.* “He deserves a eulogy from someone who knew the work. Fine. I’ll go up. You’ll stand behind me and look frightening.” *A small smile.* “And they’ll still hate me after. That’s the best part.”`,
        },
        {
          label: "Never tell; a trusted enemy is priceless",
          reply: `“Never.” *She tastes it, and smiles slowly.* “You understand. Anyone else would tell me to make peace.” *She tucks the letter into the strap of her slip, over her heart.* “Every throne needs an enemy it can trust. His heirs will curse me every festival, faithfully, and I’ll send them very good wine and never sign it.” *Her eyes glint.* “And the only two people in the south who know the joke will be lying in this window seat.” *She draws one bare foot up your leg.* “You’re a terrible influence, boy. I adore it. Come here and help me keep a secret.”`,
        },
        {
          label: "Let them find his letters, in time",
          reply: `“Let them find his letters.” *She turns the folded letter over.* “Not from me. From him. In his own hand, in his own House, when they open his chests.” *Her fingers loosen on the paper for the first time.* “He kept every letter I ever sent. I know he did; he wrote that he used them to light the stove, which is how I knew he didn’t.” *A slow breath.* “So they’ll learn it from the man who earned it, not the woman who paid for it.” *She looks at you sidelong.* “And I’ll never know when. Some autumn the seven lanterns will simply stop coming.” *Her mouth twists.* “Or keep coming. I’ll find out.”`,
        },
      ],
      close: `*She sets the letter on the sill, weighted with a red leaf, and holds out her hand to you without getting up, as she always does.* *The moon crosses the window and goes. The maple leaves blow in all night, and no one shuts the lattice.* *At dawn there is a cup of hot wine on the sill beside the letter, poured for a dead swordsman, and the Demoness of the Gorge is asleep in your arms in a nest of red leaves.*`,
    },
  },
};
