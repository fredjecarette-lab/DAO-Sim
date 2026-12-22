import type { RealmNightDef } from "./types";

/** Demoness Chi Lian’s nights beneath the Hall of Rooted Lanterns (Crimson Lotus Gorge). */
export const REALM_NIGHTS_CHILIAN: RealmNightDef[] = [
  /* ---------------------------------------------------------------- robe: the cup she keeps warm */
  {
    id: "chilian_robe",
    set: "robe",
    title: "The Cup on the Rim",
    pages: [
      `*Her private spring lies behind the throne cavern: a pool of black rock beneath an open lattice window, its water strewn with red petals and breathing steam into the lantern light.* *Chi Lian has taken off the court. The crown sits on its stand by the door, and all she has kept is a lotus of red gold pinned in her piled hair.* *She sits on a heap of wine-dark velvet cushions at the water’s edge in a gown of crimson and black: a boned bodice stitched with gold like a lacquer box, cut so low the lamplight pools between her breasts; sheer red sleeves slipping off both shoulders; a skirt slit to the hip, so that when she crosses one bare leg over the other, the whole length of it shines with steam.* “Don’t stand in the door, boy. You’re letting the heat out.”`,
      `*Embers drift in through the open window and die hissing on the water. On the rim of the spring, where it always is, a cup of wine sits warming in the shallows.* *You have seen that cup on every rim in the Gorge: at court, at the deepest spring, beside her bed. You have never once seen her drink from it.* *She sees you see it.* “Ah.” *She leans back on one hand, and the gown slides a little further from her shoulder.* “Three hundred years, and you’re the first to ask about the cup. The court thinks it’s vanity. The maids think it’s for luck. Hong’s grandmother was quite sure I was poisoning someone very slowly.” *Her smile is lazy, and stops short of her eyes.* “Sit down. If I’m telling it, I’m telling it once.”`,
      `“The night Mother left, she came to my room in her travelling cloak, kissed my forehead and asked me to warm her a cup of the Gorge vintage. Her favourite. ‘Have it hot for me, Lian’er. I’ll be back before it cools.’” *She lifts the cup out of the water by its rim and turns it in her fingers.* “I was fifteen. I sat on the edge of the spring and kept it warm all night. When it cooled, I poured a fresh one. I did that for a month, until my old nurse carried me to bed.” *Steam beads on her bare shoulders and runs down into the lace.* “After that I stopped sitting up. I only kept the cup. Every night, every rim. Three hundred years, and the wine is always hot, and nobody comes back to drink it.”`,
      `*She sets the cup down on the stone between you, very precisely, the way she sets down a piece in a game.* “Do you know why I lounge, boy? Why I never stand when I can sit, never go when I can make them come?” *She slides off the rim into the steaming water and stands waist-deep with her back to you, red lace dark with wet, and looks at you over her shoulder, slowly, letting you look.* “Because the night she left, I understood that if I ever stood up and went after her, I would never stop. So I sat down. I’ve been sitting down for three hundred years.” *Her voice stays perfectly languid. Her fingers on the cup are white at the knuckles.* “And now there’s a man in my spring who keeps coming back. It’s ruining my posture.”`,
    ],
    ask: "“It’s hot. It’s always hot. Do I pour it out, boy, or do I pour it for you?”",
    answers: [
      {
        label: "Drink it, and hand her back the empty cup",
        reply: `*She watches every swallow as if you were drinking poison she had mixed herself.* *When you set the cup back in her hand she turns it upside down, and nothing falls out.* “Empty.” *Her voice is very small for a moment.* “First time in three hundred years.” *Then the drawl comes back, a little rough.* “You were meant to hesitate, darling. Heroes hesitate. They make a speech about honouring the dead.” *She fills it again from the jug and sets it back in the shallows, and leaves her hand on it.* “Now it’s yours. Every rim, every night. If it ever goes cold, boy, I’ll know exactly whom to blame.”`,
      },
      {
        label: "Pour it into the spring for her",
        reply: `*She lets you take it. The wine goes into the spring in one dark ribbon and spreads red among the petals, and the steam above it smells for a moment of the Gorge vintage.* “…Oh.” *She watches it thin and vanish.* “She used to swim in this pool, you know. With a cup in her hand, singing badly.” *Her jaw tightens.* “I’ve never mourned her. You can’t mourn someone who might walk in tomorrow and ask why the wine’s cold.” *A long breath, not quite steady.* “I think I just did. Don’t look at me for a moment.” *You don’t.* “…There. Now look. I want to see what you thought of it.”`,
      },
      {
        label: "Warm a second cup beside it",
        reply: `“Two.” *She stares at you.* “You’d keep hers?” *Steam drifts between you, and she does not wave it away.* “Everyone who ever guessed told me to stop waiting. My nurse. Hong’s grandmother. Two very stupid suitors.” *She reaches for the jug.* “You’re telling me to wait with company.” *She fills a second cup and sets it in the shallows beside the first, rim touching rim.* “Fine. Hers and yours. And if she ever does come back, she’ll find a man drinking at my spring, and she’ll have to ask me who you are.” *Her smile is slow and fierce.* “I’d like that. I’d like very much to tell her.”`,
      },
    ],
    close: `*She stands, at last, which she never does when she can sit, and lets the crimson gown fall to the cushions in a pool of gold thread.* “Don’t gloat. I’m only getting into the water.” *She does not let go of your hand on the way in.* *The lanterns burn down to red smudges. The embers stop drifting. At dawn the cup on the rim is still warm, and for once someone has drunk from it.*`,
  },

  /* ---------------------------------------------------------------- silk: the songbird she never bought */
  {
    id: "chilian_silk",
    set: "silk",
    title: "A Bird in Rong’s Cage",
    pages: [
      `*She takes you down past her chamber to the grotto beneath it, where a hot spring fills a cave of black rock and a thread of water falls from somewhere high above into the steam.* *Lanterns hang from the stone on red cords, their fire doubled in the pool, and rose petals float across it in little rafts.* *Chi Lian has come out of the water to kneel on a heap of velvet cushions at its edge, wet from her throat to her knees, the spring running off her in beads that catch the lantern light.* *Her lace is red and black and almost nothing: sheer cups that hide only the pattern of their own flowers, a fringe of fine gold chains swinging beneath them, and a scrap at her hips tied on each side with a red bow.* *She draws one fingertip slowly across her lower lip, and watches you watch her do it.*`,
      `“Since the pact I can’t lie to you,” *she says.* “It isn’t the lotus mark. It’s worse than that. I don’t want to.” *She laughs, short and annoyed.* “Three hundred years of the loveliest lies in the south, boy, and I’ve gone and lost my appetite for them.” *Steam curls between you. A petal sticks to her knee; she leaves it there.* “So I’m going to tell you something I’ve never once said in the Truth Spring, because I knew exactly what it would do to the water.” *She takes the finger from her lip and studies it, as if it might already have said too much.* “It’s about my nightingale. And you’ll hear all of it, because if you stop me halfway I won’t start again.”`,
      `*She turns and sits on the rock rim with her back to you, legs in the steaming water to the knee, hands braced on the wet stone behind her.* *Her back is bare but for red straps crossed between her shoulder blades and a band of gold embroidery, and the black lace at her hips is edged in red and gold like the hem of a court robe.* “Ming Yue was hired out to me for two years before she was free. Madam Rong sent her up the river with a guard, and I paid the boat for her songs by the night. Pearls, always pearls.” *Her wet hair clings to her spine.* “I knew what that boat was. I knew what a girl her age was worth to Rong. And I had more pearls in my cellar than the river has stones.”`,
      `“I could have bought her contract any night of those two years. One word to Hong. I never said it.” *She does not turn round.* “I told myself it would insult her. I told myself she’d sing worse if she were grateful. Do you want the truth, boy? A bought girl has to come back on the boat. A free one can fly.” *The water about her knees begins, very faintly, to simmer.* “Liu Qing bought her out. A courtesan with a broker’s purse did what the Demoness of the Gorge would not. And my nightingale stayed anyway, four more years, because she chose to.” *A long breath.* “The pearls I send north every month aren’t a gift. They’re an apology I’ve never had the courage to write.”`,
    ],
    ask: "“You can fly too, boy, any night you like. So tell me honestly, now you know what I am: does it frighten you, a woman who would rather keep a bird in someone else’s cage than watch it choose to go?”",
    answers: [
      {
        label: "Tell her to write the apology",
        reply: `“Write it.” *She twists round on the rim to stare at you.* “In words? In my own brush?” *The simmer dies out of the water while she thinks about it.* “She’d read it in front of Liu Qing, and they’d both cry, and then my nightingale would sing me something so kind I’d have to go and frighten a rim sect just to feel like myself again.” *She pulls a face.* “Fine. I’ll write it. Tomorrow. Wan’er is not to see the drafts.” *She swings her legs out of the water and onto your lap, wet and hot.* “Tonight I’m busy being forgiven by someone easier.”`,
      },
      {
        label: "Say you’re here, uncaged, by choice",
        reply: `“By choice.” *She says it the way other women say a curse.* *The spring goes glassy round her knees.* “That’s the thing I can’t bear about you. Nobody’s holding the boat. No contract, no pearls, no ribbon you couldn’t untie with your teeth if you had a mind to.” *She turns on the rim to face you, and her eyes are very bright.* “Every night you come back, I lose a game I’ve played since I was fifteen. I keep waiting to mind.” *She hooks a wet finger in your collar.* “I don’t. That’s what frightens me, boy. Not you. How much I don’t.”`,
      },
      {
        label: "Ask whether Ming Yue would forgive her",
        reply: `“Forgive me?” *She laughs, and it is aimed squarely at herself.* “She’d say there was nothing to forgive, and mean it, and that is the cruellest thing anyone could do to me.” *She looks down into the water.* “She’d say I paid better than any patron on the river and never once laid a finger on her. That mine was the only stage where she sang with her back to the sky.” *Her voice drops.* “My mother’s pavilion. I nailed it shut at fifteen, and I opened it for a girl I wouldn’t buy.” *A long silence.* “She’d forgive me in a heartbeat. That’s why I’ve never asked.”`,
      },
    ],
    close: `*She slides back into the spring and draws you in after her by the wrist, and the water, which knows her better than anyone, stays perfectly still around you both.* *The waterfall hushes on. The lanterns burn low and red on their cords.* *Near dawn she is asleep on your chest on the warm rim, one hand still curled in your sleeve. On the stone beside her lie a brush, an inkstone, and one sheet of paper with a single word on it: Nightingale.*`,
  },

  /* ---------------------------------------------------------------- couture: the leaving in her own blood */
  {
    id: "chilian_couture",
    set: "couture",
    title: "The One Who Walks",
    pages: [
      `*The bridal chamber of the Gorge is lit like the inside of a lantern: red paper globes and caged flames hung at every height, candles on the side tables, rose petals strewn over the floor as though someone had torn up a whole garden for the occasion and then grown bored.* *Chi Lian sits in a carved armchair of dark wood and wine velvet, legs crossed, chin propped on one hand, exactly as she sits her throne.* *She is wearing the most expensive thing in the Gorge, and very little of it: a halter of red silk worked in gold, high at the throat with a collar dripping ruby beads, low and lace-cupped beneath; a skirt of ruffled red lace no wider than a hand, hung with gold chains; black stockings to the thigh, banded with crimson lace.* “Husband.” *She lets the word sit.* “You’re staring. Good. It took the seamstresses a month.”`,
      `“They matched the red to the oath ribbon,” *she says, and touches the collar at her throat.* “Thread for thread. I made them unpick it twice.” *She turns her wedding cup in her fingers.* “Do you know what I’ve thought about every night since the wedding, boy? Not who rules the marriage. I’m winning that.” *Her smile flickers and goes out.* “I’ve been thinking the curse was never that every Chi woman is left. It’s that every Chi woman leaves. Grandmother didn’t lose anyone. Mother didn’t lose anyone. They walked.” *She sets the cup down on the side table, beside the candles.* “And I’ve just married you, darling. I’m a Chi woman. I could be the one who walks.”`,
      `*She leaves the chair and kneels on the heaped cushions by the spring with her back to you, looking at you over her shoulder.* *From behind, the red is all straps: they cross her back from shoulder to hip and meet in rings of gold, cinch her waist, and run down to garters at the black lace tops of her stockings, and a red silk tassel hangs at the small of her back like a bell-pull.* “Three times round,” *she says.* “Like the ribbon. Count them if you like.” *Then, without changing her tone:* “Some nights the voice in the deep spring talks. Some nights it only breathes. And some nights I wake with my feet cold and don’t know why. Last week a maid found my slippers on the third step of the long stair. I don’t remember putting them there.”`,
      `“Mother used to stand at the window and stare at the scar until her feet went numb. I always thought it was her heart that wanted to go.” *Her hand tightens on the velvet bolster.* “It’s in the feet, boy. It’s in the blood. You don’t decide to leave. You find yourself on the stair.” *She laughs softly, at herself.* “Three hundred years I sat on a throne so I would never stand up and follow. Now I sleep beside a man who comes back every time, and I lie awake afraid that one night I’ll be the one who doesn’t.” *The lanterns burn very steady.* “That’s the part nobody in the Gorge would believe. The Demoness isn’t afraid of being left. She’s afraid of her own feet.”`,
    ],
    ask: "“So I’m asking you once, husband, and you’d better answer as if it binds: if you wake one night to find my side of the bed cold and my feet on that stair, what do you do?”",
    answers: [
      {
        label: "Follow her, wherever the stair goes",
        reply: `“No.” *It is out of her before you have finished.* “That’s what Mother wanted from me. She never asked, and I’d have gone, and then there would have been two of us lost in the sky and nobody warming the wine.” *She turns on the cushions to face you, and the gold rings at her waist catch the light.* “Don’t follow me, boy. Following is how the Chi women got lost. Overtake me. Get in front of me on the stair and make me stop and look at you.” *Her mouth curves.* “You know I can’t look away from you. It’s the only game I’ve ever lost. Use it.”`,
      },
      {
        label: "Carry her back to bed and warm her feet",
        reply: `*She laughs, startled and helpless.* “Carry me. The Demoness of the Crimson Gorge, picked up off her own stair like a sleepy child and put back to bed.” *She tries to look outraged and cannot hold it.* “My old nurse did that, the month I sat up for Mother. Nobody has dared since.” *She slides one stockinged foot into your lap and leaves it there.* “Yes. That’s exactly what I want, and I hate that it is. Don’t ask where I was going. Don’t make me talk about it until morning.” *Her toes curl.* “And warm my feet first. You know what I think of cold.”`,
      },
      {
        label: "Walk beside her and ask where she’s going",
        reply: `“Ask.” *Her hand stops halfway to her hair.* “Nobody ever asked Mother. They watched her stand at the window and said, ‘That’s a Chi woman,’ as if that settled it.” *Her fingers find the red collar at her throat.* “If anyone had walked out to that window and said, ‘Where are you going, and may I come?’…” *She does not finish it.* “All right. If I’m going down to tell an old woman in the steam to mind her own business, you’ll hold the lantern. If I’m going to the sky, you’ll ask whether I’d rather go with you. I’ll say yes. And then we’ll go back to bed, because the sky can wait until morning.”`,
      },
    ],
    close: `*She rises from the cushions and comes to you in a soft clink of gold, and takes your face in both hands, and does not look away, and neither do you.* “Draw,” *she murmurs against your mouth.* “For tonight.” *The lanterns burn down until only the spring glows.* *At dawn she is still in your arms, her feet warm and tangled with yours. Her slippers, which you fetched up from the third step of the long stair before you slept, stand side by side at the bedside, facing in.*`,
  },

  /* ---------------------------------------------------------------- mirror: the last thing she would not do */
  {
    id: "chilian_mirror",
    set: "mirror",
    title: "Her Mother’s Red",
    pages: [
      `*The old banquet hall at the top of the palace has stood shut for a century. Tonight it is open.* *Tall pointed windows run the length of it, and through every one the lava channels on the floor of the Gorge glow up red, so that the whole hall seems to stand on embers. A chandelier of black iron burns overhead, and candles crowd every ledge.* *Chi Lian kneels on a drift of crimson cushions in the middle of the floor. Kneels: the Demoness who never stands when she can sit.* *Red lace and fine gold chains, dark stockings, a sheer red robe slipping from both shoulders, and on her piled hair a crown of flame-lotus petals from the throne-spring, each one burning without burning.* “No game tonight, boy. I’m not kneeling first to win anything.” *Her smile is slow.* “I simply wanted to. Come and see how it looks.”`,
      `*The petals of her crown flicker as she breathes; they last a single night, and then they fall to ash.* “Do you know what I did this month, darling? Nothing I had to.” *She counts it off on red-nailed fingers.* “I drank from the cup on the rim when I was thirsty, like a person. I slept the night through and found my slippers where I left them. I looked up at the scar over supper and said it wanted a cloud.” *Her voice is lazy, and for once it is all the way true.* “Three hundred years I built a woman out of things she wouldn’t do. Wouldn’t chase, wouldn’t stand, wouldn’t look. Now Heaven’s leash is ash, and I keep reaching for those refusals and finding nothing there.” *She holds out her hand.* “There’s one left. It’s downstairs. Carry the lamp.”`,
      `*Below the palace, in the grotto where her spring steams among drifting lotus petals and incense threads up from a bronze burner on the rock, a mirror stands against the wall: tall, black-glassed, framed in gold worked with lotuses.* *It has stood with its face to the stone for three hundred years.* “Mother’s,” *Chi Lian says.* “From the Nightingale’s Pavilion. She painted her mouth in it every night before she sang to the scar. I had it turned round the night I nailed the doors shut.” *She sets both hands to the frame and turns it herself, and keeps them there, her back to you: red straps and gold chains down her spine, the lace at her hips, the dark stockings, the burning crown. Over her shoulder the black glass shows the grotto’s doorway, and you standing in it.*`,
      `“There.” *Her voice stays lazy, which is how you know.* “I used to sit in the corner of this glass while she painted. Her face in the middle, mine small behind it, and both of us watching the door.” *She studies herself the way she studies a rim sect’s envoy.* “That’s why there isn’t a mirror in my rooms, boy. I do my paint by the steam, where nobody can see what I’m watching.” *Then, slowly:* “But that one isn’t looking at the door. Look at her. Wet hair, a ridiculous crown, and a man behind her she isn’t waiting for, because he’s already there.” *She takes a little lacquer pot from the ledge and opens it. Inside is red, freshly ground.* “Mother’s red. I had the old cake ground last week. I’ve worn red on every inch of me for three hundred years, darling. Never on my mouth. That was hers.”`,
    ],
    ask: "“So here it is, the last thing I’m afraid of, and it’s a pot of paint. Do I wear her red, boy, or keep my mouth my own?”",
    answers: [
      {
        label: "Paint her mouth yourself, slowly",
        reply: `*She holds perfectly still while you do it, which she has never done for anyone, and watches in the black glass rather than at you.* *The brush is fine; her mouth is not quite steady under it.* *When you lift it away she leans close to the mirror and looks until the candle gutters.* “Huh.” *Her voice is rough.* “It’s a colour. That’s all it is. She doesn’t own it, any more than she owned the sky.” *She turns and kisses you, quick and hard, and leaves half of it on you.* “There. Now it’s ours. If anyone at court asks why the Sovereign is wearing Chi red, boy, you tell them you lost a game.”`,
      },
      {
        label: "“Leave it bare. I’ll redden it.”",
        reply: `*Her laugh starts low and comes out wicked.* “Oh, that’s cheating.” *She sets the pot down without closing it and turns from the mirror into your arms.* “You think I’m that easy? A line like that, in my own grotto, with my mother’s glass watching?” *You kiss her. It takes some time.* *When she draws back her mouth is red, and none of it came from the pot.* *She glances at the mirror, stops, then smiles at the woman in it, slow and fierce.* “Look at that, Mother. My own colour. I didn’t even have to grind it.” *She pulls you down to the cushions by the spring.* “Again. I want to be sure it holds.”`,
      },
      {
        label: "Hand her the brush, and wait",
        reply: `*She looks at the brush in her hand as if it were a sword someone had offered her hilt first.* “My choice.” *Of course it is. It always is, with you.* *She paints her mouth herself, a little crooked, leaning into the glass, and then she does something she has never once done in front of you on purpose: she hums.* *It is the song from the Pavilion, the one her mother sang to the scar, and she sings the second verse aloud, quite badly.* *She stops, and laughs at herself, red-mouthed and delighted.* “I sing worse than she did. Isn’t that wonderful? Something of mine she can’t have.” *She sets the brush down.* “Come here and tell me it suits me. Lie, if you must.”`,
      },
    ],
    close: `*The incense burns down. The petals drift on the spring, and the steam closes over the two of you like a curtain she does not trouble to draw.* *Some time before dawn her crown burns out and leaves a ring of red ash on the cushions.* *In the morning the mirror still faces the room. There is a smudge of red on its gold frame, the shape of a hand that steadied itself there, and no maid in the Gorge will ever be allowed to wipe it off.*`,
  },
];
