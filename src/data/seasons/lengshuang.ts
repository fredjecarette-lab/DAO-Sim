import type { SeasonWriting } from "./types";

/** Queen Leng Shuang’s seasons (Frostveil: the Frozen Citadel, the lake, the Star Horn, the short highland summer). */
export const SEASONS_LENGSHUANG: SeasonWriting = {
  id: "lengshuang",
  turn: {
    winter: `*The first heavy snow is falling past the high windows, and the Queen of Frostveil watches it without blinking.* “Winter. Our court believes We endure it.” *A silence, measured to the heartbeat.* “We do not. It is the only silence in Frostveil We did not have to decree.” *Her gauntleted hand rests on the sill.* “Walk the walls with Us tonight, Sovereign. Say nothing. That is all.”`,
    spring: `“The thaw has reached the North Pass. The starsteel bells ring by themselves when the ice lets go of them.” *She does not look round from the window.* “Spring is when Frostveil counts what the winter took. We read Han’s ledger tomorrow, every name.” *A pause.* “Tonight We would rather you were here. That is all.”`,
    summer: `*For three weeks the sun barely sets over the glacier, and the Queen has had the curtains drawn in every room but this one.* “The white nights. Our ice sleeps, and We do not.” *A breath that is nearly a sigh.* “The cloudberries are ripe on the high meadows. My mother picked them.” *She hears the ‘my’ too late, and lets it stand.* “Come and pick them with Us.”`,
    autumn: `“The larches on the pass have turned gold. They do it for a fortnight, then the snow takes them, and no one in Frostveil ever remarks on it.” *She sets down her brush beside a half-written letter; an ice-hawk waits on its perch.* “We remark on it. To you.” *A glance.* “The War-Queen’s autumn insult has come. You may help Us answer it.”`,
  },
  outfits: {
    winter2: `Layered court robes of deep sapphire velvet with silver frost embroidery and a high stiff collar, white gauntlets and silver crown, on the citadel walls in falling snow.`,
    spring: `A riding habit of pale ice-blue silk with a short silver-grey cape, gauntlets tucked in her belt, braid pinned up, on a white horse among snowdrops below the North Pass.`,
    spring2: `A hooded rain cloak of oiled grey-blue wool over a white silk robe, meltwater dripping from the hood, on a citadel bridge above a roaring thaw stream.`,
    summer2: `A sleeveless evening gown of silver-white silk with a sapphire sash, bare arms and bare hands, among glacier wildflowers on a high meadow under the pale midnight sun.`,
    autumn: `A slate-blue wool surcoat with a silver fox collar over white robes, gold larch needles caught on her shoulders, walking the North Pass road.`,
    autumn2: `Sapphire court robes stitched with silver stars, a long white train and her starsteel crown, standing on the Star Horn Tower beneath an enormous harvest moon.`,
  },
  festival: {
    title: "Lanterns on the Black Ice",
    painting: `Queen Leng Shuang and the Sovereign on skates on the frozen Lake of the Ninth Snowfall at night, releasing a white paper sky lantern; ice lanterns glow on old skating rings, the Frozen Citadel and green northern lights beyond. Sapphire, ice blue and silver.`,
    pages: [
      `*At blue dusk the whole lower city comes down onto the Lake of the Ninth Snowfall, and for once the Frozen Citadel is loud.* *Every family carries a lantern carved from lake ice with a candle burning inside it, and sets it on one of the oldest rings scored in the surface, the ones children skate on for luck. Drowned pines stand beneath the black ice, lit from above like a second forest.* *The Queen walks out among them in white fur and gauntlets, and the crowd parts, and nobody kneels.* “On the Frost Festival no one kneels on the ice,” *she tells you.* “And Frostveil may speak before it is addressed.” *A child shrieks past on bone skates. She does not flinch.* “One night a year. My mother asked it of the old king. We have kept it.”`,
      `*At the edge of the oldest ring Old Dou is waiting with two pairs of bone skates and a look that dares anyone to comment.* *She laces hers on a bench of packed snow and hands you yours.* “Weight forward. Bend the knee.” *She says it as if reading a decree, and then glides out onto the ice with no effort at all, silver braid swinging.* *You follow. She watches your first strides with narrowed eyes, faintly put out that you do not fall.* “You have done this before.” *You allow that you have, a long time ago, on another lake.* “Hm.” *She circles you once, close enough that her fur brushes your arm.* *Out in the middle she steers wide of three old marks in the ice without looking at them, and the city says nothing.*`,
      `*At midnight the Star Horn sounds once, not for a falling star, and the lake goes quiet.* *Old Dou brings out the Queen’s lantern: white mulberry paper on a frame of silver wire, unpainted.* *She does not take the brush Old Dou offers. She holds it out to you.* “The Queen’s lantern carries a star’s name. A new one, given by Our own hand, so that no astrologer in Frostveil can ever read the sky again and tell a child what is written in it.” *Her grey eyes rest on yours.* “Tonight you name it.” *You write. She reads it and her mouth very nearly moves.* *She lights it with her own bare fingers and lets it rise, and all across the lake the families let theirs go after it, up into the green light of the northern sky.*`,
    ],
    ask: `“It is the custom that whoever lets a lantern go tells one other soul what it carries. Tell Us yours, Sovereign. We shall not repeat it.”`,
    wishes: [
      {
        label: "That Cloudpeak’s halls never go cold",
        reply: `“A practical wish.” *She approves of it, visibly, the way she approves of a well-drafted treaty.* “Frostveil knows something of keeping halls warm. It is paid for.” *She watches the lanterns climb.* “Quartermaster Han’s first starsteel of the spring will go south to your mountain, and the coin from it with it. Our ministers will object.” *A pause.* “Our ministers object to the weather. That is all.”`,
      },
      {
        label: "To see my Dao as clear as frost",
        reply: `*She considers the black ice under her skates for a long moment.* “On the coldest nights the air here is so still that you can see the far spires as though they stood at your hand.” *She breathes out, and her breath falls as frost.* “Everything that moves blurs. Heat, noise, haste. Your Dao is the same.” *She glances at you.* “You are always moving, Sovereign, three steps ahead of everyone. Stand still on the ice now and then. See what is there.”`,
      },
      {
        label: "That she laughs aloud on the ice tonight",
        reply: `“Laughs.” *She says the word as though it were a foreign coin.* “The Queen of Frostveil does not…” *A boy skates past backwards, sees who he is about to hit, and sits down hard on the ice in sheer terror.* *A sound escapes her: short, astonished, quite unmistakable.* *Half the lake turns to look.* *She draws off one gauntlet, for balance, she will say later, and takes your hand.* “That was not a laugh,” *she says, very coolly.* “It was the cold. Skate. That is all.”`,
      },
    ],
    close: `*The last lanterns climb out of sight among the green lights, and the city goes home singing.* *On the shore she presses something into your hand: a lantern no bigger than your palm, cut from the lake’s oldest ice, a silver snowflake inside where a candle should be.* “It will not melt,” *she says.* “Nothing from that ring ever has. That is all.”`,
    keepsake: {
      name: "Leng Shuang’s Ice Lantern",
      desc: `A palm-sized lantern carved from the oldest ring of the Lake of the Ninth Snowfall, clear as glass and cold to the touch. It will not melt. A silver snowflake hangs inside, and lamplight passes through it blue.`,
      icon: `A small lantern of clear blue ice with faceted sides, a tiny silver snowflake hanging inside, faint frost at its base.`,
    },
  },
  boudoir: {
    winter: [
      `Leng Shuang on white furs before the hearth of her warm room, a mantle of white fox thrown open over a silver lace balconette and high-cut briefs, a fine silver chain low on her hips, snow at the shutters.`,
      `Leng Shuang barefoot in fresh snow on a moonlit citadel balcony, in a sheer ice-blue lace chemise on thin straps, the white fox mantle slipped to her elbows, snow in her silver hair.`,
    ],
    spring: [
      `Leng Shuang on a window seat as icicles drip in thaw light, a pale blue lace dudou stitched with silver snowdrops and matching briefs, a sheer white gauze robe slipping off her shoulders, silver braid loose.`,
      `Leng Shuang in the steaming stone bath of her warm room, a pearl-grey lace teddy under a white silk robe soaked translucent and clinging, one shoulder bare, meltwater running down the frosted window.`,
    ],
    summer: [
      `Leng Shuang curled on a sunlit window seat at midnight under the white night sky, a white lace bralette and briefs under a short slip of sheer lawn, bare legs drawn up, cloudberries in a silver bowl.`,
      `Leng Shuang wading waist-deep in a glacier pool on a high summer meadow, in a wet silver-grey lace bandeau and high-cut briefs, laughing, wildflowers on the bank, pale midnight sun gold on the water.`,
    ],
    autumn: [
      `Leng Shuang at her writing desk by candlelight, a pale grey lace corset with garters and sheer stockings under a silver-grey velvet robe fallen open, a half-written letter, gold larch needles on the sill.`,
      `Leng Shuang lying on her front on a bearskin by an open window under a vast autumn moon, a sapphire lace bralette and silver lace briefs, a russet shawl loose at her elbows, her crown beside her.`,
    ],
  },
  nights: {
    winter: {
      title: "The Snow’s Own Silence",
      pages: [
        `*The first heavy snow began at dusk, and by her order no bell in the Frozen Citadel will ring tonight unless a star falls.* *In the warm room behind the throne the hearth burns high. Her crown sits on the mantel. Leng Shuang lies on the white furs before the fire in a mantle of white fox that she has let fall open from her throat to her knees, and beneath it a silver lace balconette and high-cut briefs, and a fine silver chain resting low on her hips.* *She is not looking at you. She is listening, her head tipped towards the shuttered window.* “Hush.” *A long moment.* “Do you hear it, Sovereign? That is the only silence in Frostveil that We did not have to decree.”`,
        `*You lie down beside her. She lets her bare hand rest on your chest, very lightly, as though it is still a new thing to do.* “When my mother died, my uncles filled every room of this citadel with talk. Ministers, petitioners, priests. Their voices came through the walls into my bed.” *Her eyes stay on the shutter.* “Then the first great snow came. I was nine. I found that in a heavy fall a voice dies three paces from the mouth that speaks it.” *Her fingers flatten.* “So I went out in my nightgown, and lay down on my back in the garden, before there were any stones in it, and listened to nothing at all until a maid found me with blue lips.” *A pause.* “I did it every first snow until I was crowned. Then I made the whole court be quiet instead.”`,
        `*She rises without a word, changes behind the hearth screen, and goes to the balcony doors and opens them, and the snow comes swirling into the firelight.* *At the threshold she lets the fur slide from her shoulders to her elbows.* *She steps out barefoot into the fresh snow in a chemise of ice-blue lace so sheer the moonlight goes through it, held on two thin straps, and walks to the middle of the balcony, and lies down on her back in the snow as if it were a bed.* *The Frost Heart keeps the cold from her. It does not keep it from you, and she notices, and is amused.* “Come here. Lie down. It is warmer than it looks.” *It is not.* *She holds out her bare hand to you until you take it.*`,
        `*Snow falls on her face. Once it would have lain on her cheek unmelted. Now each flake beads into water as it lands, and she feels it, and her mouth tightens.* “It melts on me now.” *Her voice is barely above the snow.* “Since you. When I was cold through, the snow and I agreed with each other. I could lie here and be part of the quiet.” *She turns her head on the snow to look at you.* “Tonight I cannot hear it properly. I can hear my own heart over it, beating like a fool. I can hear yours.” *A long silence, measured and not measured at all.* “I am afraid that warmth is only another kind of noise, Sovereign. That I have traded the last quiet place in Frostveil for it.”`,
      ],
      ask: `“So tell me what you hear, lying here. Do not tell Us silence. I know you are not cold.”`,
      answers: [
        {
          label: "Your heart, and I like it better than snow",
          reply: `*She is still for so long that snow gathers on her lashes.* “Better.” *She tastes the word as she would a minister’s claim.* “It is not even regular. It hurries when you look at me.” *You tell her that is precisely why.* *Colour rises in her face, and the snow melts faster on it, and she does not trouble to hide it.* “Very well.” *She draws your hand down and lays it flat over her breastbone, on the cold silk.* “Then listen to that instead, if you prefer it. I shall listen to the snow. Between us we shall hear everything.” *A breath.* “That is a fair division.”`,
        },
        {
          label: "Nothing at all. So no one is watching",
          reply: `*Her eyes narrow, very slowly.* “No one.” *She glances at the dark windows of the citadel above, every one shuttered, the Snow Guard three floors below and sworn to see nothing.* “Every voice dies three paces from the mouth.” *She weighs the implication with the gravity of a border dispute.* “Including Ours.” *She rolls onto her side in the snow, silk sliding on her skin, and looks at you as if you were a decree she has decided to sign.* “Then the court will never know what the Queen said on her balcony in the first snow.” *A pause, quite deliberate.* “Come closer, Sovereign. I intend to say a great deal.”`,
        },
        {
          label: "Snow I heard long ago, on another mountain",
          reply: `*She turns her head sharply on the snow.* “Another mountain.” *She studies you the way she studies a star that has fallen in the wrong place.* “You say ‘long ago’ like an old soldier. Not like a man of your face.” *You do not explain. She does not ask twice; she never repeats a question.* *After a while her bare hand finds yours again.* “Then it was the same snow. It falls on every mountain, and it falls the same.” *Quietly:* “I find I like that. That you lay somewhere in the snow once, long ago, and listened, and were alone. And now you are not, and neither am I.”`,
        },
      ],
      close: `*She lets you carry her in at last, when your teeth are chattering and she has laughed at them twice.* *The fox mantle is spread over you both before the hearth, and the ice-blue lace dries on the fender, and the snow goes on falling past the open shutter because she will not let you close it.* *Near dawn the Star Horn sounds, once, for a star on the far spires. She sighs into your shoulder, and goes on sleeping.*`,
    },
    spring: {
      title: "Three Days Without Leave",
      pages: [
        `*The thaw has come to the Frozen Citadel. All afternoon the icicles along the eaves have been letting go, one drop at a time, and the window seat of her chamber is full of a wet, uncertain light.* *Leng Shuang sits there with her knees drawn up and Quartermaster Han’s ledger closed beside her. She wears a dudou of pale blue lace stitched with silver snowdrops, tied at her neck and waist and leaving her back bare, briefs of the same lace and a sheer white gauze robe slipping from her shoulders, and her silver braid lies over one shoulder.* “Fourteen,” *she says, before you ask.* “Fourteen names this spring. Quarrymen. We read every one, then signed the charters.” *Her bare hand rests on the ledger’s cover.* “We know each of them. That is not the difficulty.” *She looks out at the dripping eaves.* “The difficulty is spring itself.”`,
        `“The court calls it the Queen’s temper. Ying Xue calls it ‘Her Majesty’s spring fever’, and has been posted to the outer passes for it twice.” *Her mouth very nearly moves.* “They are both right. In spring I cannot sit still. I read petitions and do not hear them. I walk the walls at midnight.” *She turns her face to you.* “In spring, Sovereign, I want things. I am a queen who has made a virtue of wanting nothing, and for one month a year that virtue melts like everything else.” *A pause.* “When I was small, my mother rode with me past the North Pass, three days down, to a meadow where the snowdrops come up through the last snow. I have never been back. A queen does not leave her citadel without a reason fit for her court.”`,
        `*At dusk she has the bath in the warm room filled from the hot spring beneath the citadel, and she goes behind the screen, and the pale blue lace comes over the top of it and falls to the floor.* *When she steps into the water she is wearing a pearl-grey lace teddy under a robe of white silk, from some habit of modesty she has never examined, and it soaks through at once and clings to her like a second skin, translucent over the lace.* *She sinks to her shoulders and rests her folded arms on the stone rim, her chin on her wrists, and looks up at you.* *Behind her, on the frosted window, meltwater runs down in long crooked lines.* “Sit. On the rim, where I can see you.” *Steam curls round her face.* “I have something to ask, and it is not a decree.”`,
        `*She lets the quiet stand, crisp as frost on a window, and the drops keep falling from the eaves outside.* “Three days,” *she says at last.* “No guard. No court. No ‘We’.” *Her voice is level; her hands are not.* “I have worked out what I am afraid of. It is not that Frostveil would fall without me for three days. Captain Ruan could hold it for thirty.” *She looks down at the water.* “It is that I would not want to come back. That I would stand in that meadow and find that the girl who rode down there with her mother is still alive, and that she does not want a crown at all.” *She lifts her eyes to yours, grey and very clear.* “I have never once in my life done anything without a reason I could give the court. I do not have one.”`,
      ],
      ask: `“If I asked you to take me down past the North Pass for three days, with no guard and no reason We could give the court, would you?”`,
      answers: [
        {
          label: "Yes. We ride tonight, before you think",
          reply: `“Tonight.” *She stares at you over the rim as though you had proposed to invade the Upper Realm.* “The charters. The quarry crews. The tariff hearing on the fourth day.” *You wait.* *She listens to the drops falling outside, and something in her face gives way, the way the ice does on the pass.* “The tariff minister has a voice like a goose. He can wait.” *She rises from the water, silk streaming, and does not trouble to reach for a towel.* “Saddle the grey. Not the white. The white is a queen’s horse, and I am not going as one.” *Then, softer:* “Do not let me turn back at the pass. I shall try.”`,
        },
        {
          label: "Only if the crown and the ‘We’ stay home",
          reply: `*Her eyebrows rise a fraction, which in Frostveil is a shout.* “Both.” *She considers it, chin on her wrists.* “The crown I would have left. The ‘We’…” *She stops.* “The ‘We’ is how no one could find me to sell me.” *You point out that no one on a snowdrop meadow is buying.* *A short, startled breath that is almost a laugh.* “No. Only you.” *She reaches up out of the water, wet silk clinging to her arm, and catches your collar.* “Very well. Three days of ‘I’. I warn you, I shall be very bad at it. I shall say ‘We’ at the horses and correct myself, and you will not laugh.”`,
        },
        {
          label: "Yes. And we tell Captain Ruan first",
          reply: `*She blinks.* “Ruan.” *The practicality of it seems to steady her, as a well-made plan always does.* “He would hold the citadel. He would not ask why.” *She thinks it through, frowning, a queen arranging her own escape.* “He rang the pass-bells twice for you the winter you first came, and said nothing, and kept his face perfectly still.” *A pause.* “He will keep it still again. Then he will tell Ying Xue, and she will be unbearable for a year.” *She lets out a long breath that clouds the cold window.* “That is a reason I can live with. Not fit for the court. Fit for me.”`,
        },
      ],
      close: `*The bathwater cools, and neither of you notices; later the white silk lies wrung out over the screen and her silver braid has come entirely undone on your pillow.* *Before dawn she is up, dressing in plain riding wool by candlelight, no crown, no gauntlets, a sprig of something dried and very old pressed in her sleeve.* *At the North Pass, Captain Ruan’s face does not move at all.*`,
    },
    summer: {
      title: "When the Ice Sleeps",
      pages: [
        `*It is midnight, and the sun has barely gone down behind the glacier; it will be up again in an hour. The sky beyond her window is a pale, endless blue.* *Leng Shuang is curled on the window seat with her bare legs drawn up under a short slip of white lawn, so fine the light comes through it to the white lace bralette and briefs beneath, a silver bowl of cloudberries balanced on her knee.* *She is flushed, and slow, and her eyelids are heavy, and when she reaches for a berry her fingers do not leave frost on the bowl.* “Look.” *She dips a fingertip in your cup of water and holds it there.* *Nothing happens.* “Three weeks a year,” *she says.* “In the white nights the Frost Heart sleeps. I could not freeze a cup of water. I could not freeze an assassin.”`,
        `“The physicians tell the court that We keep to Our rooms in summer for the light. The Snow Guard double the watch on Our door without being told why.” *She eats a cloudberry, slowly, with her fingers, which she does with no other food.* “Three weeks a year I am only a woman of thirty-two with a sharp tongue and a great many enemies.” *She holds a berry out to you, and when you take it from her fingers with your lips, her breath catches.* “My mother brought me cloudberries from the high meadows every summer. We ate them like this, with our hands, in the light, while the court pretended not to see.” *She looks at the berry-stain on her fingertip.* “I have never let anyone see me in summer. Not Ying Xue. Not Old Dou. You are the first.”`,
        `*She sets the bowl aside and rises.* “Come. There is a stair.” *It winds down inside the outer wall and out through a postern onto the high meadow behind the citadel, where the glacier has drawn back and left a pool of meltwater among the wildflowers, blue as her eyes.* *On the bank she pulls the lawn slip over her head, steps behind a boulder, and comes out in a bandeau and briefs of silver-grey lace she must have chosen for this, and she wades straight into the pool.* *She gasps. Then she laughs, outright, a sound you have rarely heard from her.* “It is cold!” *She turns to you, wet to the waist, delighted and indignant.* “It is cold, Sovereign. I can feel it. I have not felt cold since I was twenty-two.”`,
        `*She sinks to her shoulders, shivering, and does not get out.* *The lace clings to her, wet and silver in the pale light, and the midnight sun lays gold on the water around her.* “I judged my uncles in winter,” *she says, quieter now.* “I chose the winter. I was strongest then. I knew that if it were summer, I could not have stood on that lake and frozen anyone, and I would have had to do it with a blade, and they would have seen my hands shake.” *She looks down at her own wet hands.* “Every summer since, I have hidden. A queen who cannot freeze anyone is only a woman, and in Frostveil a woman alone on a throne is a thing to be married off.” *She lifts her eyes.* “You are the only one who has seen what I am without it.”`,
      ],
      ask: `“Tell me plainly. Do you want Us as We are in winter, who could freeze this pool with a look, or as I am tonight, who cannot?”`,
      answers: [
        {
          label: "Tonight’s. The one who gasps at cold water",
          reply: `*She stops shivering for a breath.* “The one who gasps.” *She seems to try the idea on, like a garment from someone else’s chest.* “She is not very dignified.” *You agree that she is not.* *A short laugh breaks out of her, and her teeth chatter in the middle of it, which only makes it worse.* “And winter’s queen?” *You tell her winter’s queen is magnificent and you would not miss her for the world, but she has never once laughed at cold water.* “No.” *She wades to you through the flowers’ reflections and puts her cold arms round your neck.* “She has not. Keep this one warm, then. She is new.”`,
        },
        {
          label: "Both. Winter to fear, summer to splash",
          reply: `*You splash her.* *The Queen of Frostveil stands in the pool, water streaming from her silver hair, and stares at you with an expression that has made ministers resign.* *It does not hold.* *She splashes you back, with both hands, very thoroughly, and then again, and it turns into something no Snow Guard would believe if they saw it, two grown people shouting in a glacier pool at midnight.* *She ends it breathless, gripping your shoulders.* “Winter to fear,” *she says, still laughing.* “Summer to splash. That will be the law. I shall have it carved on the postern, very small, where only you will see it.”`,
        },
        {
          label: "This fortnight, I’ll be your ice",
          reply: `“My ice.” *She stills, the water lapping at her shoulders.* *You tell her plainly: for the three weeks her Frost Heart sleeps, you will sleep at her door, and any assassin who comes for the Queen in summer will find it frozen enough.* *She holds herself very straight, a queen at a hearing.* “In ten summers no one has offered to stand at that door. The Snow Guard do it because they are sworn. You…” *She looks away towards the citadel walls, gold in the midnight sun.* “Not at the door. Inside it. I am not a sentry post.” *Her voice drops.* “I have hidden every summer for ten years. I think I should like to stop hiding, if you are there.”`,
        },
      ],
      close: `*The sun comes up again before you have climbed back to the postern, and she does not hurry, and the lawn slip lies forgotten on the bank among the flowers.* *In her chamber she sleeps through the whole bright morning with the curtains open, her cheek on your chest and cloudberry juice on her fingers, and nobody in the Frozen Citadel dares to knock.*`,
    },
    autumn: {
      title: "To the Bonfire in Armour",
      pages: [
        `*Two weeks of gold, and then the snow: that is a Frostveil autumn, and tonight the larches below the window are at their brightest, dropping their needles on the sill in little drifts.* *Leng Shuang sits at her writing desk by a single candle in a robe of silver-grey velvet belted low and fallen open to the waist over a pale grey lace corset, garters and sheer stockings, so that the candle lights the pale line of her and the lace from throat to sash.* *The ice-hawk dozes on its perch. A letter lies open before her, written in a large, ferocious, misspelt hand; beside it is a stack of her own drafts, every one struck through.* “Eleven,” *she says, without looking up.* “Eleven drafts. ‘To the frozen fish.’ That is how she begins them now.” *Her pen hovers.* “We have never needed more than two.”`,
        `*She turns the War-Queen’s letter towards you with one finger.* “Read the third line.” *Between an insult about Frostveil’s cooking and another about Frostveil’s horses, Feng Ling has written, as if in passing, that a Black Sand rider’s horse kicked her in the ribs and she has been laid up a week, and that if the frozen fish had any spine she would have invaded while she had the chance.* *The Queen’s pen has stopped entirely.* “When I read it, I was afraid.” *She says it as she says the law.* “For the space of a breath I thought: what if the next hawk does not come?” *Her bare hand flattens on the paper.* “Eleven years. I have no word for what she is. Not friend. Certainly not friend. And I do not know how to write that I was afraid without ending everything.”`,
        `*She gives up on the desk at last, rises, and goes behind the screen; the grey velvet and the corset come over the top of it and stay there.* *She takes the letter to the bearskin before the open window, where the harvest moon hangs enormous over the larches, and lies down on her front on the fur to read it again.* *She is wearing a bralette of sapphire lace and briefs of silver lace, a russet shawl loose about her elbows, and her crown sits on the floor beside her where she set it to read.* *The night air is cold. She does not notice.* “Autumn is the honest season,” *she murmurs.* “It does not pretend to last. Two weeks of gold, and it knows it, and it is gold anyway.” *She looks up at you over the letter.* “I am trying to learn that from it.”`,
        `*She rests her chin on her folded hands.* “The first letter came the month before Our crown. A snow-pale girl hiding behind her uncles, she called me, and asked whether I could hold a sword or only a teacup.” *Her voice is very quiet.* “No one else in the Nine Provinces had noticed that I existed. She had. I was twenty-one, and I wrote back that night, and I have answered every one since.” *She turns the letter over.* “The insults are the bridge. If I write plainly, if I write ‘I was afraid for you’, I think the bridge falls, and she will not know what to do with me, and neither shall I.” *She looks at you, the moon in her grey eyes.* “And if I write another insult, she will never know at all.”`,
      ],
      ask: `“Help Us, Sovereign. How does one tell a woman one has insulted for eleven years that one would mind, very much, if she died?”`,
      answers: [
        {
          label: "Write it plainly, once, after the insults",
          reply: `“After.” *She considers the shape of it, the way she considers a border.* “Two insults. Three. A very good one about her spelling.” *She picks up the pen from the floor where it rolled.* “And then one plain line at the end, before the signature.” *She writes it, slowly, lying on the bearskin, while you watch over her shoulder. It is four words long.* *She reads it back and her ears go faintly pink.* “She will be insufferable.” *She signs it ‘your rival’, as always, and blows on the ink.* “Good. Let her be insufferable. It means she is alive to do it.”`,
        },
        {
          label: "Insult her better than ever. She’ll understand",
          reply: `*She lets the pause go on until it is a verdict.* “Better.” *Then something in her face sharpens with pure, wicked concentration.* “She will understand. She reads every insult I send three times; the hawk-master told me. She will know exactly how much effort went into it.” *She sets pen to paper and writes, rapidly, a single elegant sentence about horses, ribs and the War-Queen’s sense of balance.* *She reads it aloud.* *You laugh before you can stop yourself.* “Yes,” *she says, deeply satisfied.* “That is the finest thing I have written in eleven years. She will be furious. She will heal out of spite. That is all.”`,
        },
        {
          label: "Leave something under the Wandering Stone",
          reply: `*She goes quite still.* “The stone.” *She does not ask how you know about the hollow at its foot. She looks at the window, towards the south.* “There is a jar of pickled cloudberries that goes there every autumn.” *Her gauntleted thumb rubs once along the window frame.* “No officer has ever admitted ordering it.” *She turns her face back to you, and for once does not pretend.* “I pickle them myself. In the warm room. Old Dou thinks it is for my health.” *She folds the letter.* “Two jars this year. And the insult, as usual. If she has any sense she will know which one to read.”`,
        },
      ],
      close: `*The ice-hawk leaves at dawn with the letter under its wing, and it will be a long time before the Queen admits what the last line said.* *For now she lets the candle gutter and draws you down onto the bearskin, the sapphire lace and the silver following the grey velvet, the larch needles drifting in over the sill.* *The first snow begins before morning. She watches it fall from your arms, and does not get up to rule.*`,
    },
  },
};
