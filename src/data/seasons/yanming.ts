import type { SeasonWriting } from "./types";

/** Yan Ming’s seasons. */
export const SEASONS_YANMING: SeasonWriting = {
  id: "yanming",
  turn: {
    winter: `“Winter! Best season for a smith. Everybody wants to stand next to you.” *She shoulders the forge door open on a gust of heat and soot.* “Come in out of that before your fingers drop off. There’s ale on the hob and a stool with your name on it. Truly. I burned it in.” *She grins.* “Spelled it wrong. You’ll live.”`,
    spring: `*She’s in the forge yard with the doors flung wide, sleeves rolled, letting the first warm wind blow the winter’s soot off everything.* “Spring’s when Da cleaned the chimneys. Swore it made the iron sing sweeter.” *She sneezes, enormously.* “It doesn’t. It makes it sneezier.” *She waves you over with a pair of tongs.* “Come and hold the brush, Sovereign. You’re tall and decorative. Be useful.”`,
    summer: `*She’s sitting in the quench trough. Fully clothed. With an ale.* “Before you ask: yes. It’s the coolest water on the mountain and I’ve earned it.” *She tips her head back against the rim and sighs.* “Summer at the forge is a crime against smiths. Every storm, though, there’s sky glass to dig.” *She raises the ale to you.* “Get in or fetch another cup. Both, ideally.”`,
    autumn: `*She has a maple leaf stuck to her cheek with soot and hasn’t noticed.* “Autumn. Harvest bells ringing from here to the Wastes, and every one of them flat.” *A far-off bell sounds and she winces, happily.* “Hear that? Cast too thin. Da would’ve been down there with a hammer before the echo died.” *She bumps your shoulder.* “Pour me something warm. I’m going to complain about bells all season.”`,
  },
  outfits: {
    winter2:
      "A thick sheepskin-lined leather forge coat over a charcoal wool dress, copper hair under a knitted ember-red cap, hauling a sled of ore through deep snow.",
    spring:
      "A rust-orange linen work dress with rolled sleeves and a fresh tan leather apron, copper hair tied up in a cloth, sweeping soot from the forge yard.",
    spring2:
      "A hooded oilcloth rain cape in burnt orange over a charcoal skirt, a copper braid escaping the hood, splashing through puddles to a village market with a basket.",
    summer2:
      "A sleeveless charcoal undershirt and short leather apron, bare sweat-sheened arms, copper hair knotted high, digging sky glass at a lightning-split pine after a storm.",
    autumn:
      "A russet wool festival dress with copper embroidery and a little bronze bell pendant, copper hair braided with ribbons, at a village harvest fair under strings of lanterns.",
    autumn2:
      "A brown leather work jacket, boots and an amber wool scarf, a coil of rope and a hammer on her belt, climbing a bell tower stair among falling leaves.",
  },
  festival: {
    title: "Chimney Lanterns of Furnace Town",
    painting:
      "On a forge roof in Furnace Town at night, copper-haired Yan Ming with soot on her cheek laughs as she lets a paper lantern rise from a glowing chimney stack, the Sovereign beside her; lanterns rise from every chimney below.",
    pages: [
      `*Furnace Town smells of hot iron and fried dough tonight, and every forge on the long street has its doors flung open so the fires light the road.* *Yan Ming walks you down it as if she owns it, which in a way she does: smiths shout her name from every doorway, an old woman presses a twist of honey cakes into your hands, and a boy runs alongside asking whether you’re the Sovereign and whether you’re as tall as they say.* “Lantern Night,” *she says, loud over the clang of somebody’s last pour.* “Everybody else hangs theirs on poles. Furnace Town’s got a mountain’s worth of chimneys. We use those.” *She stops at a narrow house with a broad stone chimney and a ladder against it.* “My first forge. Up you go.”`,
      `*The roof is flat and warm underfoot, and the chimney stack breathes heat like a sleeping ox.* *All down the street smiths are climbing onto their roofs with paper lanterns, laughing, calling to each other across the gaps.* *Yan Ming kneels by the stack and opens her bundle: two lanterns of thin rice paper, a pot of soot and a brush.* “Here’s the custom. You write your wish on the paper in soot from your own fire, so the sky knows whose it is.” *She dips the brush.* “Then you hold it over the chimney and the heat takes it up. No candle. A forge that’s working sends its wishes higher.” *She grins.* “That’s what Da said. He also said ale was a vegetable.”`,
      `*She writes on her lantern with her back to you and won’t let you see, then holds out the brush.* “Go on. Don’t fret about your brushwork; the sky can’t read either.” *While you write she sits on the warm stack with her knees up, watching the street.* “I came up here on my own the first Lantern Night after Da died. Only one on the street who did.” *Her voice stays easy, the way it does when it’s working hardest.* “Wrote ‘make it sing’ on mine. Meant his bell. It went up crooked and caught on the weathervane next door and hung there burning till dawn.” *She laughs.* “Everyone said it was an omen. Old Mother Kuo said it was a bad knot.”`,
    ],
    ask: "“Right. Before we let go: what did you write? Out loud. That’s the other half of the custom, and don’t you dare mumble.”",
    wishes: [
      {
        label: "For Cloudpeak: fires that never go cold",
        reply: `“Fires that never go cold.” *She nods slowly, the way she nods at a good fold.* “That’s a smith’s wish, not a sovereign’s. I like it better.” *She holds your lantern over the chimney with you; the heat fills it and it tugs at your fingers like something alive.* “Every hearth on your mountain, then. Forge, kitchen, the little stoves in the disciples’ rooms. I’ll keep the forge. You keep the rest.” *It slips free and climbs, straight as a plumb line.* “Ha! Straight. Good knot.”`,
      },
      {
        label: "For your Dao: to listen to the metal",
        reply: `*She snorts.* “Listen to the metal. You’ve been in my forge too long.” *But she looks pleased under the soot.* “It’s true, though. Most cultivators shout at the world and wonder why it cracks. Good iron tells you where it wants to bend. So does a good Dao, I’d bet.” *She guides your hands over the chimney.* “Hold it steady. Don’t hurry it. There.” *The lantern swells with heat and rises.* “See? You listened. It went.”`,
      },
      {
        label: "For her: something she makes that isn’t a weapon",
        reply: `*She goes very quiet for Yan Ming, which means you can hear the street again.* “Something that isn’t a weapon.” *She rubs her thumb over the soot on her palm.* “I said that the day I came. You remembered.” *She clears her throat loudly.* “Well. You’ll be pleased to know I wrote nearly the same.” *She won’t show you. But when the two lanterns go up together the heat draws them close, and they climb side by side, bumping, all the way into the dark.*`,
      },
    ],
    close: `*When the last lanterns have gone up she pulls something from her apron: a little lantern of punched tin, its sides pierced in a pattern of tiny bells, still warm.* “For the walk home. Paper ones are for the sky.” *She lights it from the chimney and puts it in your hand.* “Don’t drop it. Took me a whole hour, and I’d hate to have to admit that.”`,
    keepsake: {
      name: "Yan Ming’s Tin Lantern",
      desc: "A small lantern of punched tin from Furnace Town, its sides pierced with tiny bells so the candlelight falls in rings of them. Made in an hour, she says. The hammer marks say longer.",
      icon: "A small round tin lantern pierced in a pattern of little bells, warm light shining through, soot on the handle.",
    },
  },
  boudoir: {
    winter: [
      "Kneeling on a sheepskin before the banked forge on the longest night, in a charcoal lace bralette and high-cut briefs and thick oatmeal wool stockings to the thigh, copper hair loose, ember light on bare skin, snow at the shutters.",
      "In a steaming wooden tub beside the forge, an amber lace teddy under a sheer amber silk robe slipping off her wet shoulders, copper hair piled up, a cup of ale on the rim, laughing, frost on the window.",
    ],
    spring: [
      "At the anvil at night with spring rain on the forge roof, a rust-red lace bralette and high-cut briefs under a tan leather apron tied loose, its strings crossing her bare back, hammering a tiny iron nail.",
      "On the covered forge step watching spring rain, an ember-orange gauze robe hanging open over an ivory lace balconette and briefs, plum petals stuck to her bare legs, copper hair damp, grinning sideways.",
    ],
    summer: [
      "On the floor mat of her stifling room under the eaves, in a copper lace bandeau and short lace drawers, bare legs, sweat-sheened, fanning herself by an open window as a storm gathers.",
      "Thigh-deep in a cold mountain stream after a storm, a short saffron lace shift soaked and clinging, bare legs, copper hair dripping, holding up a rod of glittering sky glass, lightning on the ridge.",
    ],
    autumn: [
      "At her small bronze mirror by lamplight, a russet velvet robe hanging open over an ember-red lace corset and briefs, copper hair down, frowning at one grey strand, maple leaves on the sill.",
      "Beneath a great bronze bell in a moonlit tower, in a black lace breast-band and briefs stitched with copper thread, the russet velvet robe pooled by the door, leaning back against the bell’s lip, leaves blowing past.",
    ],
  },
  nights: {
    winter: {
      title: "The Longest Night",
      pages: [
        `*On the longest night the rest of the mountain goes to bed early, and Yan Ming doesn’t go to bed at all.* *She has banked the forge to a deep red glow and spread a sheepskin before it, and she kneels there in a charcoal lace bralette and high-cut briefs and thick oatmeal wool stockings to the thigh, her copper hair loose for once and gold at the ends where the light gets in.* *A jug of spiced amber ale warms on the hearthstone. Two cups.* “Furnace Town rule,” *she says, without turning round.* “Longest night, you keep one fire alive till sunrise. Let it go cold and it stays cold all year.” *She pats the sheepskin.* “Sit. You’re on the bellows when I say.”`,
        `*You sit. She leans her shoulder into yours and pours.* “Da kept it every year of his life. I’d wake at the bottom of the night and creep out, and he’d be sitting just like this, telling the coals stories.” *She smiles into her cup.* “Terrible stories. Mostly about anvils.” *The smile thins.* “The year after he died I kept it alone. Fell asleep. Sat down for one breath and woke to grey ash and a cold room.” *She stares at the coals.* “That was the spring I cast his bell the first time. It came out cracked. They’ve all come out cracked.” *She laughs, too loud.* “Superstition. I know. Grown woman with a hammer.”`,
        `*Past midnight the forge has made the room so hot that she gives up.* “Right. Bath.” *She has had the big wooden tub dragged beside the hearth all evening and heated stones from the forge dropped into it one by one, and it steams like a hot spring.* *She trades the charcoal lace for a teddy of amber lace, steps in and sinks to her chin with a groan of pure pleasure, then reaches for the sheer amber silk robe on the stool and pulls it round her shoulders anyway, half in the water.* “The fire needs watching. I can watch it from here.” *The silk goes dark and clinging where the bath touches it.* “Bellows, Sovereign. Three pulls. Gently.”`,
        `*You work the bellows. The coals brighten, sigh and settle.* *She watches you over the tub’s rim, chin on her folded arms, ale cup dangling from two fingers.* “You’ve got it now. Look at that. Even pull.” *Her voice drops.* “I’ve never said this out loud. Every winter since, I’ve sat up alone with this fire, and every one I’ve been terrified of the bottom of the night. The hour when your eyes go heavy.” *She turns the cup.* “Because I fell asleep once. And maybe the cold got into the metal. Into me. And everything I’ve cast for him since has cracked because of one breath with my eyes shut.” *Her laugh doesn’t come this time.* “{name}. You take the long view of things.”`,
      ],
      ask: "“Tell me honestly. Is it my fault the bells cracked? Because I fell asleep one night?”",
      answers: [
        {
          label: "Tell her no, and keep the fire with her",
          reply: `“No.” *She waits for more. There isn’t any; you don’t dress it up.* *Something goes out of her shoulders that she has carried for years.* “Just no.” *She sinks lower in the water until it touches her lip.* “I’ve been waiting all this time for someone to say it like that. No speech. No ‘well, you see’.” *She reaches out of the tub and catches your wrist, wet and warm.* “Stay up with me, then. All the way to the grey. If I nod off, you poke me.” *She grins.* “And if you nod off, I’ll throw the bathwater on you.”`,
        },
        {
          label: "Offer to keep her awake till dawn",
          reply: `*Her eyebrows go up. Slowly the grin comes back, the big one, the one that’s half laugh.* “Keep me awake.” *She sets the cup on the rim.* “Big talk, Sovereign. It’s a long night. The longest. That’s the whole point of it.” *She rises out of the water in the clinging amber silk, steam coming off her like a quenched blade, and holds out a dripping hand.* “All right. But the fire’s your job too. Every quarter hour, three pulls on the bellows.” *She tugs you closer.* “If it goes out because you were busy, I’ll never let you hear the end of it. And I’ll be very, very pleased with myself.”`,
        },
        {
          label: "Say metal cracks for metal’s reasons",
          reply: `*She stares at you.* *Then she laughs so hard the water slops onto the hearth and hisses.* “Metal cracks for metal’s reasons!” *She wipes her eyes with a wet wrist.* “You sound exactly like him. He’d have said that. ‘Bad tin, wrong cooling, mould too damp. Nothing to do with ghosts, Ming’er.’” *Her face does something complicated.* “Years I’ve been blaming one night’s sleep instead of checking my tin.” *She shakes her head.* “Some smith.” *She sinks back into the water, thoughtful.* “Tomorrow you’re helping me break up the old moulds and look at them properly. Tonight you’re keeping me company. I’ll take the poking, though.”`,
        },
      ],
      close: `*The fire does not go out. At the bottom of the night she starts to nod, and you pull the bellows three times, and she wakes with a snort and a curse and a laugh, and tells the coals a terrible story about an anvil.* *At first light she is asleep against your shoulder on the sheepskin, wrapped in the amber silk and your outer robe. She wakes, sees the forge still glowing red, and smiles.* “There,” *she says, hoarse.* “Warm all year.”`,
    },
    spring: {
      title: "The Nail I Didn’t Tell",
      pages: [
        `*Spring rain drums on the forge roof, soft and steady, and the doors are shut against it.* *Yan Ming is at the anvil in her leather apron over a rust-red lace bralette and high-cut briefs; the apron strings cross her bare back and the forge light shines on her shoulders.* “Don’t stare, you’ll burn your eyes. Hot work.” *She is hammering something very small: an iron nail, its head stamped with a bell.* “First Pour’s next week in Furnace Town. Every smith drives a wish-nail into the old gate.” *Tap. Tap.* “I’m making mine early. For practice.” *She doesn’t look up. Her ears are pink.*`,
        `*She drops the nail into the quench and it hisses.* “Sixteen, I wished for a forge of my own. Got it. Twenty, I wished Xue would stop breaking swords.” *A snort.* “Didn’t. Thirty-three, I wished the halberd dreams would stop. I won’t tell you how long that took.” *She shrugs one bare shoulder.* “Every year I drove a nail and never said. Kept the wish under the head, where the iron could hold it.” *She fishes the nail out and turns it in her tongs.* “Last spring I drove one and told nobody. Not even the gate.” *Her eyes come up to yours, quick and bright, and slide away.* “And bits of it have gone and come true, the wretched thing. So now I’m scared of this one.”`,
        `*She hangs the apron on its hook, changes, quick and unbothered, into an ivory lace balconette and briefs, and then, because the rain has softened to a hush, she pulls on the ember-orange gauze robe from the bench and goes out to the covered step.* *She leaves it hanging open. The yard smells of wet stone and blossom; the plum by the wall has dropped its petals in the rain, and they stick to her bare legs when she sits.* *She holds the cooled nail up between finger and thumb against the grey sky.* “Funny thing. A sword, I can tell you everything about. Weight, temper, where it’ll fail.” *She rolls the nail.* “A wish, I can’t even say out loud.”`,
        `*You sit beside her on the wet step. She leans in, warm through the thin gauze, and rests her head on your shoulder, which she doesn’t often do, being nearly as tall as you and proud of it.* “Da used to say a wish-nail’s like a blade in the scabbard. Draw it too soon and it goes dull in the air.” *She tilts the nail so the bell on its head catches the light.* “I’ve carried this year’s in my apron for a week like a girl. Ridiculous. Thirty-six.” *She closes her fist round it.* “I’ll tell you last spring’s, if you want. I’ve decided I’m brave enough for that. Barely.” *Her voice drops.* “But you get to choose.”`,
      ],
      ask: "“So. Do you want to know what I wished last spring, Sovereign? Or would you rather go on guessing?”",
      answers: [
        {
          label: "Tell her to keep it until it all comes true",
          reply: `“Keep it.” *She lifts her head and looks at you, and her eyes are wet, which she will deny later.* “Till it’s all come true.” *She opens her fist and looks at the nail.* “Da would’ve liked that. Let it hold its edge.” *She closes her hand again, slowly.* “All right. When it’s all true, I’ll tell you every word, and you’ll pretend to be surprised.” *She bumps her forehead against yours.* “You won’t be surprised. You’ll have guessed in a week. But you’ll pretend, for me.”`,
        },
        {
          label: "Guess it aloud, and be right",
          reply: `*You tell her: that the halberd dream would end, and that whoever ended it would stay.* *She goes red. Not pink: red, from the gauze collar to the roots of her copper hair, red as a bar fresh out of the coals.* “That’s cheating.” *Her voice cracks on it.* “How? How?” *You tell her she said bits of it had come true. The dream has stopped. You are still here.* *She stares at you, then laughs, loud enough to set a dog barking down the valley.* “{name},” *she says, and nothing else, and pulls you down onto the wet step by your collar, and does not say Sovereign again all night.*`,
        },
        {
          label: "Trade her: a wish of your own first",
          reply: `“A trade.” *She narrows her eyes.* “That’s a merchant’s answer.” *But she’s listening.* *You tell her one thing you have wished for, a small true one, nothing grand, and she listens the way she listens to metal, head tilted for the flaw.* *There isn’t one.* *She sits back.* “Well. That’s not fair. That’s a good one.” *She looks at her nail, and at you, and sighs enormously.* “Fine. Here’s mine.” *She leans close and whispers it into your ear, a handful of words, then shoves your shoulder hard enough to nearly knock you off the step.* “Never repeat it. Never. I’ll hammer you flat.”`,
        },
      ],
      close: `*The rain keeps on. The gauze robe ends up on the step among the petals, the forge door bangs shut on the wind, and the coals are left to mind themselves.* *At dawn there is soot on both of you and a bell-headed nail on your pillow.* *A week later, at First Pour, she drives two nails into the old gate of Furnace Town, side by side, and will not say whose the second one is.*`,
    },
    summer: {
      title: "Sky Glass",
      pages: [
        `*It is too hot to sleep and too hot to pretend otherwise.* *Yan Ming’s room under the eaves holds the day’s heat like a crucible, and she lies on the floor mat by the open window in a copper lace bandeau and short lace drawers, fanning herself with a flap of bellows leather and achieving nothing.* *A sheen of sweat runs down between her shoulder blades. Her copper hair is knotted on top of her head with a brush handle through it.* “Don’t come any closer. You’re a stove.” *You stop.* “I didn’t say stop.” *Far off over the peaks the sky has gone the colour of a bruise, and the air smells of iron.*`,
        `*She rolls onto her back and stares at the rafters.* “I used to love summer. Hottest forge, longest days, a storm every week.” *The fan slows.* “Since the mountain, I can’t sleep in it. Heat gets into the room and I’m back in Emberthroat’s throat, hammering, the air on fire, and I can’t tell whether the shaking is the mountain or me.” *She laughs, quick and a little brittle.* “Daft. It’s just summer.” *Lightning flickers on the ridge. She counts under her breath, the way she counts a pour, and the thunder comes on nine.* *She props herself up on her elbows, and for the first time tonight she looks awake.* “Storm,” *she says.* “There’ll be glass.”`,
        `*She drags you out into the tail of it, barefoot, the rain coming down warm and sideways, to the ridge pine the lightning has split.* *She digs at its roots with both hands, whooping, and comes up with a twisted rod of glittering sky glass, and then she is in the stream below the ridge before you can stop her.* *On the way out of the door she pulled a short saffron lace shift over her head.* “For decency,” *she said.* *In the cold mountain water it is no decency at all: soaked through and clinging, near transparent, her copper hair streaming dark.* *She holds the glass up to the last flickers of lightning, breathless.* “Cold! Gods! Lovely!”`,
        `*She stands in the stream to her thighs, turning the glass in her fingers, and the laugh fades into something quieter.* “Da said lightning’s the only smith that works for free.” *Water runs off her elbow.* “When I walked back into the mountain for that halberd, I wasn’t brave, you know. I was quick. Quick and stubborn. Brave is what they call you when they didn’t see you shake after.” *She looks at the old scar across her palm, then at you, standing on the bank.* “You saw. You were there when I came out. Holding on.” *Her voice drops under the rush of the water.* “I’ve never asked you.”`,
      ],
      ask: "“When I went into the fire for that halberd, {name}, did you shake? After?”",
      answers: [
        {
          label: "Admit you did, long after",
          reply: `*She stares at you through the dark.* “You did.” *Something in her face breaks open.* “You. Ten thousand years and Heaven’s whole Script against you, and you stood on a mountain shaking because a smith went into a fire.” *She wades out of the stream all at once and walks straight into your arms, cold and dripping and shaking herself now, laughing into your neck.* “Good,” *she says, muffled.* “Good. I’m glad. Is that wicked? I’m glad.” *She holds on very hard.* “Now we’re even.”`,
        },
        {
          label: "Tell her no: she was too stubborn to die",
          reply: `“Too stubborn to die.” *Her laugh booms off the rocks.* “That’s what you thought, is it? While I was in the mountain’s throat?” *She splashes you, hard, a whole armful of cold water.* “Liar.” *She wades closer, glass in one hand.* “Liar, Sovereign. I saw your hands when you caught me. White at the knuckles.” *She presses the cold glass to your chest, then her cold body after it, grinning up at you.* “You can keep lying. I’ll just keep checking your hands.”`,
        },
        {
          label: "Say you shook before; after, you held her",
          reply: `*She goes still, water to her thighs.* “Before.” *She thinks about it, the way she thinks about a pour gone right.* “Yes. Before. That’s when it’s worth shaking, while there’s still something to be done about it.” *She looks down at the glass.* “And after, you hold on. Da said that once about a bad pour.” *Her mouth twists.* “He was talking about tongs.” *She wades out and puts the glass in your hand, closing your fingers over it.* “Keep that. Next summer I can’t sleep, you show it to me and tell me I came out.”`,
        },
      ],
      close: `*The storm goes off over the peaks muttering, and the night is cool at last, and the mountain smells of wet pine and struck stone.* *You carry the sky glass; she carries her shift, wrung out over one shoulder, and sings the Furnace Town work song all the way home, off key.* *For the first time since the mountain she sleeps through a summer night, all the way to dawn.*`,
    },
    autumn: {
      title: "First Grey Hair",
      pages: [
        `*You find her at her mirror, which is strange, because Yan Ming does not look in mirrors. She owns one, a small bronze disc, because a smith should check her own work, and she uses it to see if there’s soot on her nose before weddings.* *Tonight she sits before it in a russet velvet robe hanging open over an ember-red lace corset and briefs, copper hair down over one shoulder, a lamp at her elbow and maple leaves blown in across the sill.* *She is holding one hair between finger and thumb, very carefully, like a filament of wire.* “Come here and tell me this is soot.” *It is not soot. It is grey.*`,
        `“First one.” *She glares at it.* “Thirty-six. Da went grey at forty and said it was the forge smoke, and it wasn’t.” *She winds the hair round her finger.* “It’s nothing. One hair. I’m a cultivator; I’ve decades and decades.” *She lets it go.* “But you.” *She turns on the stool and looks at you, really looks, the way she grades a blade.* “You were old when Furnace Town was a cinder field. Ten thousand years, and you look like that.” *Her mouth quirks.* “It’s insulting, frankly.” *The joke goes thin at the end.* *Outside, a harvest bell rings in the valley, flat.*`,
        `*She stands abruptly.* “Come on. I want air. I want to hear something cast properly.” *She drags you by the hand through the dark to the bell tower, up the narrow stair, leaves crackling under your feet.* *At the top she lets the velvet robe fall in a heap by the door, and you see she has left the corset behind: she stands under the great bell in black lace stitched with copper thread, a breast-band and briefs and nothing more.* “Bought these in the Wastes,” *she says, catching your look.* “For courage.” *She leans back against the bell’s bronze lip and it hums faintly at the touch of her.* *The moon is full and white through the arches, and the leaves come down past it like sparks.*`,
        `*She lays her palm flat on the bronze.* “Bells are the only thing I know that get better old. The metal settles. The voice goes deeper.” *She keeps her hand there.* “Swords don’t. Swords chip and pit and get retired to a wall.” *She laughs, low.* “Smiths too. Hands go. Eyes go. You end up the one in the corner telling apprentices they hold the tongs wrong.” *She looks at you sideways, and the moon makes her younger and catches the grey hair anyway.* “I’m not afraid of getting old. I’m a Furnace Town girl; we’re born old.” *A soot-black thumb rubs her jaw.* “I’m afraid of getting old while you don’t.”`,
      ],
      ask: "“So tell me straight, Sovereign. When I’m a grey old smith with a voice like a cracked bell, will you still come and sit by my fire?”",
      answers: [
        {
          label: "Say you’ll learn every grey hair as it comes",
          reply: `“Every one.” *She snorts, but her hand on the bronze has gone still.* “There’ll be thousands, if I’m lucky.” *You tell her you intend her to be very lucky.* *She lets the silence cool, like iron in the trough, and then her face crumples and un-crumples in one breath, the way it does when she won’t cry.* “Daft man.” *She pulls you against her, against the bell, which hums with both of you.* “All right. Learn them. Name them, if you like. Just don’t you dare pull one out.” *Her voice drops.* “Da’s grey was the best thing about him. I didn’t know it till it was gone.”`,
        },
        {
          label: "Tease that she’ll be loud enough to find anywhere",
          reply: `*Her laugh rings off the bronze so loud the bell answers it.* “Loud!” *She swats your chest.* “I’ll have you know I’ll be very dignified. I’ll sit in a chair. I’ll have a stick.” *You point out that she’ll use the stick to hit apprentices.* *She considers.* “Fair.” *She hooks a finger in your collar and pulls you close under the bell.* “And I’ll still be grading your hands. Still a terrible grip, ten thousand and fifty years.” *Her mouth finds yours, sure and slow.* “Now stop making me laugh. I came up here to be tragic.”`,
        },
        {
          label: "Offer to teach her the long breath of cultivation",
          reply: `*She tilts her head.* “Cultivate with you.” *She says it the way she’d say ‘fold it again’, testing it.* “Proper seclusions. Pills. Breathing at dawn instead of hammering.” *She makes a face.* “You want me to live longer by sitting still.” *You tell her: by working at it, like a pour. Hot, patient, every day.* *She turns it over the way she turns a bad casting, looking for the bubble.* “A long pour.” *She nods slowly.* “All right. You teach me the breathing. I’ll teach you the tongs. We’ll see who’s slower.” *She leans her head back against the bell.* “Da didn’t have anyone to cultivate with. I do.”`,
        },
      ],
      close: `*The bell hums under her back long after, low and even, the way good bronze does.* *Somewhere in the night the black lace ends up hung on the bell rope like a banner, and the leaves come in through the arches and bury the velvet robe on the floor.* *At dawn she finds a second grey hair, and shows it to you, and laughs.*`,
    },
  },
};
