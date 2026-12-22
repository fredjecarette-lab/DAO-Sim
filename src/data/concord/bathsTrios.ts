// The Concord's spirit baths and its trios (see ./types.ts). A bath is a rite of the Concord: two maidens past the pact
// share one realm's spirit water with you, and the water draws out an old hurt; each realm's water has its own nature
// (Frostveil gives back feeling as pain first, the Gorge boils at a lie, the Sanctuary holds up whoever stops fighting
// it, the Abyss draws out what was swallowed, cloud water lifts everything but what you will not put down). A trio is
// three the Script wrote as enemies, at peace together. Paintings `concord/<id>`; canon: realmNights/, realmHalls/.

import type { ConcordSceneDef } from "./types";

export const BATHS: ConcordSceneDef[] = [
  /* ---------------------------------------------------------------- mist and frost: the forty-second friend */
  {
    id: "bath_yunxi_lengshuang",
    kind: "bath",
    members: ["yunxi", "lengshuang"],
    title: "What the Thaw Gives Back",
    place: "The Thawing Well, Frostveil",
    pages: [
      `*The Thawing Well lies at the glacier’s foot, where a waterfall hangs frozen from the cliff in pillars of blue ice and the one warm spring in Frostveil rises turquoise beneath it.* *The aurora moves green over a full moon. A month ago Yun Xi sent lotus roots north in a jar of her own spring water, and tonight they bloom white on the steaming dark.* *The two of them sit arm in arm on the rim in thin bathing silks, the Fairy in white with pearls in her hair, the Queen in pale blue with her silver hair down and her crown left at the door.* *You are already in the water. It is very warm.* “The highland clans bring their frostbitten here,” *Leng Shuang says.* “The water gives back what the cold took. It gives it back as pain first. Frostveil calls that honest.”`,
      `*Yun Xi’s mist drifts out across the pool and meets the Queen’s frost above the water, and where they touch, small snowflakes form and fall and melt.* “The rite asks one thing of each of us that no one has seen,” *Yun Xi says.* “You are the host, Majesty.” *Leng Shuang looks at her hands, lying bare on the rim.* “Ten years We have bathed here with Our hands on the stone. Never in the water.” *Then, deliberately, she lowers them in to the wrist.* *Her jaw sets. Her breath goes out long and white, and somewhere above you the ice-fall creaks.* “There,” *she says, perfectly level.* “The palms. Like needles.” *Yun Xi does not ask whether it hurts. She takes both the Queen’s wrists under the water and holds them, and says nothing at all, for as long as it takes.*`,
      `“My turn.” *Yun Xi lets the nearest lotus drift against her collarbone.* “Forty-one friends I have buried since I swore to the valley, Shuang. After the twentieth I stopped making new ones. It seemed kinder to the valley.” *Frost skins the water round her, very thin, and melts.* “Then I sat with a queen under the aurora one night, and somewhere between the first cup and the last I noticed that I was making a friend.” *Leng Shuang’s fingers close on the rim of the pool.* “We had Our stone quarried at twenty-two,” *she says at last.* “It is a hearthstone now. The physicians will not give Us a number.” *A white ring of frost runs out across the water from the Fairy, and every lotus in the pool closes.* *Yun Xi does not let go of the Queen’s wrists.* “I am not sorry,” *she says.* “I am only out of practice.”`,
    ],
    ask: `“So tell her honestly, Sovereign, since she will believe you sooner than Us: is a woman who had her grave cut at twenty-two worth the risk of a forty-second friend?”`,
    answers: [
      {
        label: `“She is. So were the forty-one.”`,
        tone: "righteous",
        warms: "yunxi",
        reply: `*Yun Xi looks at you, and then down at the water, until the ripples from her sleeve have smoothed away.* “So were the forty-one.” *She says it slowly, like a sum she has done wrong for a century.* “I have counted them as graves. Never once as the years of tea before.” *The frost loosens from the lotuses, and they open again one by one.* “Granny Wen’s mother. Forty years of lotus seeds roasted in the shell. I was counting the wrong column.” *She turns to the Queen.* “Very well, Majesty. I shall count you as tea.” *Leng Shuang considers this with the full gravity of the throne.* “Strong,” *she decides.* “And served too hot. That is all.” *Yun Xi laughs, and the mist leaps off the pool like a flock of startled birds.*`,
      },
      {
        label: `“Then outlive the physicians. Out of spite.”`,
        tone: "demon",
        warms: "lengshuang",
        reply: `*Leng Shuang regards you as though you had proposed a tax on dying.* “Spite.” *She weighs it.* “The bonfire in armour ends every letter the same way: ‘Don’t die before I beat you.’ Misspelt.” *Then, to everyone’s astonishment, she laughs, short and low and not royal at all, and the frozen fall answers with a long creak.* “Very well. The physicians have stopped giving Us a number. We shall make them give one, and it will be absurd.” *Yun Xi, beside her, has gone pink to the ears.* “I shall hold you to three hundred,” *says the Fairy.* “I shall be very old and very smug about it, and I shall bring the tea.” *The Queen inclines her head.* “Agreed. Bring it hot.”`,
      },
      {
        label: `“Lay your palm to hers, Majesty.”`,
        tone: "neutral",
        reply: `*Under the water Yun Xi turns her hand and lays her palm flat against the Queen’s.* *Leng Shuang frowns in concentration, like a girl at her lessons.* “Not the fingertips.” *A breath.* “The palm. Not her skin, not yet; her warmth. It is warmer than the water.” *She says it in complete astonishment, and does not take her hand away.* *Yun Xi’s eyes are bright, and she is very composed about it.* “There is your answer, then,” *the Fairy says to you, not quite steadily.* “It was always going to be the hands. I have a century of practice holding cold ones.” *She does not let go either.* “Forty-two, Shuang. I have decided. Do not argue; you will only lose, and frost my lotuses.”`,
      },
    ],
    close: `*They stay until the aurora thins to a green thread.* *Near dawn they fall asleep against each other on the warm rim, the Fairy’s cheek on the Queen’s bare shoulder and their hands still joined in the water, and you lay your robe over them both.* *When Captain Ruan comes down at dawn he finds a hollow melted in the ice-fall just above their heads, as if something warm had leant there all night, and sends his men back up the stair.*`,
  },

  /* ---------------------------------------------------------------- flame and war: one ran, one sat still */
  {
    id: "bath_chilian_fengling",
    kind: "bath",
    members: ["chilian", "fengling"],
    title: "One Ran, One Sat Still",
    place: "The Ember Grotto, Crimson Gorge",
    pages: [
      `*Below the palace of the Gorge there is a grotto where the lava runs close under the rock, so that the pool in it glows from beneath, red and molten gold, and three thin waterfalls hiss down the back wall into the steam.* *Chi Lian lies along the rim in a wisp of red silk with a cup in her hand, entirely at home.* *Feng Ling stands at the top of the steps in her arming doublet with her sabre on her hip, looking at the water as if it owed her money.* “Same vein as my Truth Spring, darling,” *Chi Lian tells her.* “It simmers at a half-truth and boils at a lie. That’s all the rite asks. Nobody lies in my bath.” *Feng Ling unbuckles the sabre.* “Good. I’m terrible at it.” *She looks at you, already in the water to the chest.* “And you, villain. Eyes front.”`,
      `*She strips to a band of red linen and comes down the steps the way she crosses a river under fire, fast, and sits with her back to the rock out of a habit older than her crown.* *But the rock behind her is a waterfall, and the water drives her forward, and Chi Lian, who misses nothing, sees her back.* *Three pale slashes across the right shoulder blade, badly healed.* “Well,” *says the Demoness, very lightly.* “Who did that?” “Bandits,” *says Feng Ling.* *The pool around her begins, distinctly, to simmer.* *She glares at it. It simmers harder.* “Fine.” *She says it to the water.* “Salt drover. I was ten. They took Ma, I went after her with a kitchen knife, and Ma screamed at me to run. So I ran.” *The water lies down flat as glass.* *She looks at Chi Lian, chin up.* “There. A soldier with her back cut. Laugh, then.”`,
      `*Chi Lian does not laugh.* *She sets her cup on the rim, very precisely, and slides into the glowing water beside the War-Queen.* “My mother walked out of my room one night when I was fifteen, toward the scar in the sky, and never came back.” *Her voice stays perfectly lazy.* “Everyone thinks I lounge because I’m vain. I lounge because I decided that night I would never stand up and go after anything again. I’ve been sitting down for three hundred years.” *Nothing stirs.* “I don’t miss her,” *she adds.* *The pool mutters. A fat bubble rolls up between them and bursts against her collarbone.* *Chi Lian shuts her eyes.* “…All right. I’d have walked after her, if I could have made my legs stand.” *The pool goes slack and quiet.* *Feng Ling puts her scarred arm round the Demoness’s shoulders, awkwardly, like a woman who has only ever done it on a battlefield.* *Chi Lian lets her.*`,
    ],
    ask: `“So one of us ran from her mother and one of us sat still rather than follow hers, boy. Which of us does the water call the coward?”`,
    answers: [
      {
        label: `“Neither. And I’ll say it waist-deep.”`,
        tone: "righteous",
        warms: "fengling",
        reply: `*You say it again, plainly: neither.* *Both of them watch the water.* *It does not so much as ripple.* “Cheat,” *says Chi Lian, very softly.* “You meant it.” *Feng Ling is staring at the still pool as if it had just surrendered a fortress to her.* “Twenty-five years,” *she says.* “Every captain I ever beat would’ve called me a coward for these. And the Demoness’s pond says no.” *She laughs, rough and cracked down the middle, and wipes her face with a wet wrist.* “I’ll take a pond’s word. Can’t bribe a pond.” *She drags you in against her other side by the collar, so that she has an arm round each of you.* “Nobody leaves till I say.”`,
      },
      {
        label: `“Both. So you’re in good company.”`,
        tone: "demon",
        warms: "chilian",
        reply: `*The water gives a single lazy simmer, because you are only half joking.* *Chi Lian bursts out laughing, head back against the hot rock.* “Half a lie! He calls two queens cowards in my own bath, and the spring can’t make up its mind.” *Feng Ling scowls, then grins, then gives up and laughs with her.* “Cowards together, then.” *She lifts her cup.* “Worse things to be. Ma always said the coward who lives gets to cook supper.” *Chi Lian clinks hers against it.* “Then I’m a coward with excellent wine,” *she says, and leans her head on the War-Queen’s scarred shoulder.* “Pour, boy. We’re celebrating our shame.”`,
      },
      {
        label: `“Ask the water yourselves.”`,
        tone: "neutral",
        reply: `*They look at each other.* “I’m not a coward,” *says Feng Ling.* *The pool simmers round her knees.* “Nor am I,” *says Chi Lian.* *It simmers round hers.* *The two of them sit side by side in the bubbling water like a pair of outraged puddings.* *Then Feng Ling tries again, slower.* “I was ten, and I did what she told me.” *Not a bubble.* *Chi Lian, very quietly:* “I was fifteen, and I didn’t want to be left twice.” *The water does not so much as breathe.* *They sit in the flat glowing water, not looking at each other.* “Huh,” *says Feng Ling at last.* “Turns out we were children.” *Chi Lian reaches for her cup.* “Don’t spread it about, darling. I have a reputation.”`,
      },
    ],
    close: `*The lava sinks to a sleepy orange under the rock, and the three waterfalls hush.* *Some time before dawn Feng Ling falls asleep sitting up in the warm shallows with her scarred back to the open grotto, for the first time anyone can remember, and Chi Lian’s arm lying across it.* *You keep the watch, because somebody should.* *All night nobody says a word that makes the water so much as ripple.*`,
  },

  /* ---------------------------------------------------------------- jade and spring: the princess who would not float */
  {
    id: "bath_fengzhi_xuanji",
    kind: "bath",
    members: ["fengzhi", "xuanji"],
    title: "Learning to Float",
    place: "Little Liar, Bamboo Sanctuary",
    pages: [
      `*Of the sixty springs of the Sanctuary, Xuan Ji has chosen the one called Little Liar: a pool of jade-green water among the bamboo, steaming under paper lanterns, its lotus pads drifting on a surface so clear and dark it looks bottomless.* *The Matron is already in it to the shoulders, a tray of tea floating at her elbow, her hair pinned up with a single jade lotus.* *You are beside her.* *Feng Zhi stands on the edge in a robe of green silk with her arms folded, and has not come a step further in a quarter of an hour.* “Mm. Sanctuary water holds up anyone who stops fighting it,” *Xuan Ji says comfortably.* “That’s the whole of the rite. Come in, child.” *Feng Zhi does not move.* “We are not a child. And We do not swim.” “Nobody swims in a spring, Highness. One floats.”`,
      `*Feng Zhi watches the water until a lotus pad has turned all the way round.* “On the road out of the capital, at the Yellow Ford, a sergeant came to my cart at the fourth watch with a length of rope.” *Her voice is precise and very quiet.* “A princess who drowns crossing a river shames no one. There are forms for it.” *A lantern turns on its string.* “Ling sent him away. I have not been in water above my knees since. I wash from a basin, like a clerk.” *Xuan Ji sets down her cup.* “Mm. Then you should know why this one is called Little Liar.” *She stands up, and the water comes to her waist.* “It looks deep. It isn’t. Three Alliance disciples have dived into it headfirst.” *Feng Zhi stares.* *Then, with enormous dignity, she drops the robe and steps down into the spring, and it comes only to her ribs, and she laughs aloud, outraged.*`,
      `“Now lie back.” *Xuan Ji’s hand slides beneath her shoulder blades.* “The water does the work. You do nothing. I know that’s difficult for you.” *Feng Zhi lies back as rigid as a closed fan and begins, under her breath, to count the lanterns.* “Stop counting.” *She stops.* *Slowly the spring takes her weight; her hair spreads dark on the water among the lotus pads, and her face, turned up to the night, forgets to arrange itself.* “Oh,” *she says.* *Xuan Ji takes her hand away.* *Feng Zhi does not sink.* *After a while she turns her head on the water.* “You did this for a hundred years of orphans, Matron. Who did it for you?” “Nobody, child. I was always the hands.” *Feng Zhi rights herself with a splash and sets her own two shaking hands beneath the Matron’s back.* “Lie down,” *she says.* “It is an exchange.”`,
    ],
    ask: `“Ling once sat up all night with her abacus so that I would not drown, Sovereign. If I close my eyes in this water, who keeps the watch?”`,
    answers: [
      {
        label: `“Xuan Ji keeps it. I keep her.”`,
        tone: "righteous",
        warms: "xuanji",
        reply: `*Xuan Ji, who has lain back in the Princess’s hands with the air of a woman humouring a child, goes quite still.* “You’ll keep me.” *She turns the words over the way she once said ‘Let him keep it’ of a prize.* “Mm. Two hundred years I’ve stood at the edge of every spring in this valley, young man. I never once thought to ask who stood at the edge of mine.” *Your hand finds her shoulder under the water, and she lets her head fall back against it.* *Feng Zhi, holding her up, looks almost unbearably pleased with the arrangement.* “A chain of custody,” *says the Princess.* “We approve.” *Xuan Ji’s eyes close.* “Hush, child. I’m floating.”`,
      },
      {
        label: `“I bought the Yellow Ford. It’s yours.”`,
        tone: "demon",
        warms: "fengzhi",
        reply: `*Feng Zhi lifts her head so sharply that she nearly sinks.* “You bought it.” *You tell her the price, which was robbery, and the ferryman’s new terms, which include a lantern on the far bank every night at the fourth watch.* *She stares at you, and then she laughs, the laugh she keeps for a game that turns, and Xuan Ji has to catch her before she goes under.* “A crossing on the northern tariff road, and you bought it to make a point.” *She lies back in the Matron’s hands, glowing.* “It is a terrible investment. We shall make it pay inside a year.” *She closes her eyes.* “Name the ferry, Matron. Something rude.” *Xuan Ji hums.* “Little Liar.”`,
      },
      {
        label: `“Count my heartbeat instead.”`,
        tone: "neutral",
        reply: `*She reaches across the water and lays two fingers on your wrist, the way a physician would, and closes her eyes.* *Her lips move. One, two, three.* *Xuan Ji watches her with a slow, unhurried smile.* *Somewhere past forty the Princess’s lips stop moving.* *Somewhere past sixty her fingers slip from your wrist, and her hand drifts open among the lotus pads, and she does not notice.* “Mm.” *The Matron’s voice is very low.* “Do you know what that is, young man? Every orphan I ever held did exactly that.” *She settles back herself, shoulder to shoulder with the drowsing princess, and lets the water take her too.* “Keep counting for both of us. I’ve lost the habit of being held.”`,
      },
    ],
    close: `*The lanterns burn down one by one on their strings, and the lotus pads fold shut.* *At the fourth watch Feng Zhi does not wake to count anything.* *She lies asleep on the warm stone ledge at the pool’s edge with her hair still damp and one hand trailing in the spring, and the Matron of the Sanctuary sits beside her pouring tea for no one in particular.* *Under them the Spring Heart keeps its slow beat all night, and for once nobody counts it.*`,
  },

  /* ---------------------------------------------------------------- abyss and eclipse: a blessing twelve hundred years late */
  {
    id: "bath_yemo_chiyue",
    kind: "bath",
    members: ["yemo", "chiyue"],
    title: "Twelve Hundred Years Late",
    place: "The Rain Cistern, Velvet Abyss",
    pages: [
      `*Under the palace, past the last of the Lamp-Cap Caverns, a cistern of black rock holds the rain of the Abyss: a century of it, fallen down the shaft as thin as thread and gathered here in the dark.* *Ye Mo has ringed it with violet candles and black orchids, and the water takes their light like wine.* *She sits on the steps in a slip of violet silk with every pin of her headdress in place, and beside her, in a red robe she has not troubled to keep on her shoulders, sits the Matriarch of the Crimson Eclipse.* “Twelve hundred years ago this pup climbed up through the sky to ask my blessing,” *Chi Yue tells you, settling into the water.* “Now I’ve come down. It seemed polite.” “Abyss water draws out whatever a body has swallowed and kept,” *Ye Mo says.* “Wine. Venom. Words. Get in, villain, before I lose my nerve.”`,
      `*Within the hour the water about Ye Mo has begun to cloud, a faint violet smoke curling out of her skin into the dark.* “Nine hundred years of the right-hand path,” *she says.* “One drop a night, so that nothing in my caverns could ever kill me.” *Her voice stays languid. Her shoulders do not.* “It is leaving me. I can feel it go. I have not been this unguarded since I came down the shaft in a cage.” *A hand settles on her bare shoulder, gold-ringed to the knuckle.* “Sit still, child,” *says Chi Yue.* “Nobody in this pool is going to poison you. I’d be insulted.” *She lifts a flask from the steps, pours a little dark wine into its cap and holds it to Ye Mo’s lips.* *Ye Mo drinks, and goes rigid.* “…It’s sweet,” *she whispers.* “Of course it’s sweet. I laid it down the year I fell in love.”`,
      `*Ye Mo does not answer for some time.* *When she looks round, the water about the Matriarch has gone red, thread by thread, as if something very old were bleeding out of her.* “You are staining my bath, old woman.” “I know.” *Chi Yue does not take her hand from Ye Mo’s shoulder.* “Never pity me. You know the law.” “I shan’t pity you. I shall be smug.” *The red spreads; the violet meets it; between them the water darkens to the colour of a bruise.* *Chi Yue speaks to the candles.* “You were the only one in an age who asked for my blessing, pup. You came up through the sky with your teeth showing and asked, and I gave you advice instead. ‘It’s only a chair.’” *Her nails rest light as ash on Ye Mo’s skin.* “I’d sat in mine twenty-eight thousand years by then and couldn’t get up. I should have given you the blessing.”`,
    ],
    ask: `“Twelve hundred years late, boy. Is a blessing that late still worth giving, or have I simply gone soft in the water?”`,
    answers: [
      {
        label: `“Give it. She’s waited long enough.”`,
        tone: "righteous",
        warms: "yemo",
        reply: `*Chi Yue turns Ye Mo round by the shoulder to face her and lays her ringed palm flat on the Empress’s brow.* “Ye Mo of the Velvet Abyss. Take the throne. Keep it as long as you like. Get up from it whenever you please.” *She says the last word as she would award a seat at her own table.* “Blessed.” *Ye Mo stays perfectly still under her hand.* *Then something goes out of her shoulders that has been there since a cage came down a shaft, and she laughs, her eyes wet.* “I had it already. I took it without asking.” *She reaches for the ivory tablet on the step and scores a mark with one gilded nail.* “That one is yours, old woman. Nobody has surprised me like that in a thousand years.”`,
      },
      {
        label: `“Let her bless you instead.”`,
        tone: "demon",
        warms: "chiyue",
        reply: `*Ye Mo’s eyes go wide, and then wicked.* “Oh, yes.” *She turns in the dark water, catches the Matriarch’s face between two gilded hands, and puts on the voice of an empress at her coronation.* “Chi Yue of the Crimson Eclipse. You tore the sky, outlived three Monarchs and gave a frightened girl very bad advice.” *Her thumbs move once along those old cheekbones.* “Blessed. Now get up out of your chair once in a while.” *Chi Yue stares at her.* *Then she laughs, the real laugh, the once-a-century one, so loud that the candles flatten and a whole floor of courtiers somewhere above wakes in terror.* “The pup blessed me.” *She wipes her eyes on Ye Mo’s wet hair.* “Thirty thousand years, boy. I’d forgotten anyone could dare.”`,
      },
      {
        label: `“It’s only a blessing.”`,
        tone: "neutral",
        reply: `*There is a short silence in which two of the oldest women in the world look at you with identical expressions.* *Then Ye Mo’s shoulders begin to shake with a low, helpless laugh, and Chi Yue follows, and the violet and red water shakes with it.* “Only a blessing,” *the Empress repeats.* “He has been waiting all night to say that.” *Chi Yue’s hand tightens on her shoulder.* “He’s right, though. It’s something you can get up from.” *She dips two fingers in the bruise-coloured water and touches them, very lightly, to Ye Mo’s brow, as if it were nothing at all.* “There.” *Ye Mo closes her eyes.* “There,” *she agrees, and lets her head rest against the old woman’s wrist.*`,
      },
    ],
    close: `*The candles burn down into their own wax, and the colours in the cistern drift and mingle and, toward the third bell, begin to clear.* *By dawn the water is black and clean again.* *Ye Mo wakes with her head on the Matriarch’s shoulder, reaches by habit for the little black jade cup on the step, and looks at it while the steam thins.* “Later,” *she tells it.* “I like to make it wait.” *But first she licks the last of the sweetness from her lower lip.*`,
  },

  /* ---------------------------------------------------------------- cloud and star: the lamp she watched */
  {
    id: "bath_huaqing_xinglan",
    kind: "bath",
    members: ["huaqing", "xinglan"],
    title: "The Lamp Above the Clouds",
    place: "A Cloud Pool Above the Citadel",
    pages: [
      `*Above the cloud-garden, on the bare crown of a cloud, there is a pool of warm gold water heated by the jade beneath it, and at sunset the whole sea of cloud below turns the same colour.* *Hua Qing lies back in it to the collarbones with her hair pinned up, and her crown floats beside her like a lily pad.* *Jade teapots drift steaming on the surface, and between them turn three brass armillary rings no bigger than bracelets, which Xing Lan brought from her tower and set spinning on a breath of starlight.* “Cloud water weighs nothing,” *the Empress tells you.* “Lay anything in it and it floats: a crown, a teapot, three thousand years. What sinks is only what you will not put down.” *Xing Lan sets her frost-silver circlet on the water. It floats.* “I forecast that this would be awkward,” *she says, settling back.* “I’m pleased to be wrong.”`,
      `*For a while there is only tea, and the rings turning, and the sun going down into the clouds.* *Then Hua Qing sets her cup on the water and watches it float away.* “There is something of mine that will not.” *She looks up, past the cloud-garden, to where the Starfall Court hangs above the Citadel and one high window has just been lit.* “For five hundred years I could see that lamp from my bed. The boatmen of the cloud sea steered by it. I knew whose it was: a child of six, put in a tower, so that the whole Court could look up each night and be sure she was still where she belonged.” *Her voice is the one she keeps for tariffs.* “I was the Empress of the Upper Heavens. I could have asked. I called it the Court’s business.” *The gold water stirs.* “It is what I called my mother’s funeral.”`,
      `*Xing Lan says nothing until the ripples have settled.* *Then she lifts her hands from the water and turns them palm up, so that the last light finds the thin white seams across both.* “Six panes of the glass room, one a century.” *Her voice is crisp.* “Here is mine, since we’re undressed. I could see your Citadel from that room. Every festival I watched the Empress hold court on the Verdict Stair under her canopy, with no one kneeling higher than her shoe.” *The armillary rings slow.* “I hated you for a hundred years, because you had a stair and a hall and nobody locked your door. Then I noticed you never once looked up.” *A small, dry breath.* “So I learned to sit like you. The chin. The pause before answering. The voice for tariffs.” *She lowers her hands into the gold.* “Heaven never wrote that part of me. I copied it from you.”`,
    ],
    ask: `“Five hundred years I watched her lamp and did nothing, villain, and she learned her composure from my back. Tell me plainly what I owe her, for I have never known how to pay a debt that was not written down.”`,
    answers: [
      {
        label: `“Go down together: village and hillside.”`,
        tone: "righteous",
        warms: "huaqing",
        reply: `*Hua Qing stops with the gold water at her collarbones.* “Down.” *She says it as though the word were in a foreign tongue.* “Below the clouds. A potter’s village and a mulberry hill.” *Xing Lan looks at her sidelong, crisply interested.* “The village lights a lamp for me every New Year. I’ve never once gone to see it lit.” “Then neither of us knows the road.” *The Empress turns it over like a treaty with one clause too few.* “We shall go down together and be lost in public,” *she decides.* “He will carry the tea. I shall pay for the lamp-oil, and afterwards stand on my mother’s hill and be wrong before a witness.” *She lifts her cup to the Saintess.* “There. Written down.”`,
      },
      {
        label: `“Nothing. Heaven owes you both. Collect.”`,
        tone: "demon",
        warms: "xinglan",
        reply: `*Xing Lan’s mouth makes its very small pleased movement.* “Heaven owes us both.” *She tilts her head at the Empress.* “A joint claim. Five hundred years of my lamp, three thousand of your patience.” *Hua Qing’s eyes narrow, delighted against her will.* “I have the finest Chancellery in the Upper Heavens. It has never once sent Heaven an invoice.” “Then it’s overdue.” *The Saintess holds out a wet hand, palm up, scars and all, and after a moment the Empress takes it as she would take a seal.* “I’ll draft it,” *says Xing Lan.* “You sign it. He delivers it, at the desk, with the pen.” *Hua Qing laughs aloud, and the floating crown bobs.* “With interest. Compounded.”`,
      },
      {
        label: `“Ask her. She’s right beside you.”`,
        tone: "neutral",
        reply: `*Hua Qing turns in the water and asks, as plainly as she has ever asked anything, what she owes.* *Xing Lan considers it with total seriousness.* “One thing.” *She touches the corner of her own eye.* “I’m ageing again, Majesty, since I signed myself out. I haven’t the faintest idea how it’s done. You’re the only woman in the Upper Heavens who ever did it in public.” *She lowers her hand.* “Teach me how to have a face that tells the truth.” *The Empress looks at her, and then, deliberately, does not touch the fine lines at her own eyes that she has never once troubled to hide.* “That,” *she says,* “I can pay. Slowly. It is the only way it is done.”`,
      },
    ],
    close: `*The sun goes down into the cloud sea, and the gold water darkens to amber and then to blue.* *The armillary rings turn slower and settle beside the two crowns.* *Late in the night Xing Lan falls asleep with her head on the rim, and Hua Qing, who never sleeps first, keeps watch over her and you.* *Once she looks up at the Lamp Tower. Its light has been turned away south, toward a village, and she finds she does not mind being left out of it.*`,
  },
];

export const TRIOS: ConcordSceneDef[] = [
  /* ---------------------------------------------------------------- fire, ice, abyss: two bare hands */
  {
    id: "trio_chilian_lengshuang_yemo",
    kind: "trio",
    members: ["chilian", "lengshuang", "yemo"],
    title: "Two Hands, Bare",
    place: "The Aurora Dome, Frostveil",
    pages: [
      `*Chi Lian has had her bed carried up the North Pass.* *Not a bed like hers: her own bed, crimson velvet and black lacquer, hauled over the glaciers by twelve of Captain Hong’s guards who will be complaining about it for a generation, and set down beneath the glass dome at the top of the Frozen Citadel, where the aurora pours green and violet across the sky.* “I refuse to be cold in a queen’s house,” *the Demoness says from under three furs.* “It’s beneath me.” *Ye Mo arrives last, in violet lace with every pin of her headdress in place, and looks at the bed, at the sky, at the Queen of Frostveil sitting very straight on the edge of it in a robe of ice-blue, and smiles with half her mouth.* “Fire, ice and the Abyss in one bed. Somewhere a scribe of Heaven has just dropped his brush.”`,
      `*You have read the page the Script wrote for the three of them, and you tell it, because Chi Lian demands a story and Ye Mo demands that it be cruel.* *In Heaven’s draft the Snow Queen rides south at the end of her chapter with a righteous host and a destined consort at her side, to burn the Velvet Abyss; and the Demoness of the Gorge, tamed by a boy with petals in his hair, rides in the baggage carrying his wine.* *Ye Mo laughs aloud.* “And I?” *You tell her: overthrown by her own Cardinal’s pupil, on her knees in her own hall.* “Heaven has no imagination,” *she says, delighted.* *Chi Lian is not laughing. She has turned on the furs to look at Leng Shuang.* “You’d have burned her,” *she says lightly.* “You’d have been magnificent.” *Leng Shuang does not look away from the aurora.* “We would have been obedient. It is not the same.”`,
      `*Then the Queen of Frostveil does something none of them expects.* *She unbuckles her gauntlets, lays them on the furs, and holds out both bare hands: the left to the Demoness, the right to the Empress.* “In the highlands old soldiers sit so the night before a battle they do not expect to see the end of, hands bare between them, so that the cold takes the hands first and the hearts last. It is not the vow. That We have given twice, to one man, and it is spent.” *A breath.* “We have no battle. We find We do this anyway.” *Chi Lian takes the left hand at once, as if she has been holding it for some time already and is only now allowed to say so.* *Ye Mo does not move.* *She looks at the offered hand as she would look at a cup set before her by a stranger.* “Twelve hundred years,” *she says,* “and nobody has handed me anything without a price written on the end.”`,
      `*She takes it.* *Slowly, holding her gilded nails away from the skin, as if it might break.* *Leng Shuang closes her eyes for exactly one breath.* “I cannot feel your nails,” *she says to the Empress.* “I can feel that you are careful with them.” *Chi Lian draws the cold hand under the furs against her own warm stomach without asking leave, and Ye Mo, after a moment, does the same with the other, and the Queen sits between the two of them with her chin up and her face doing something very unqueenly in the green light.* “Gods,” *says Chi Lian softly.* “You really are freezing, darling.” “We are aware.” *Ye Mo’s mouth curves.* “‘We.’” *She tastes it.* “Which we, Majesty? Tonight it seems to have three of us in it.” *Leng Shuang opens her eyes and looks at you over their heads.*`,
    ],
    ask: `“For ten years ‘We’ has meant one woman and a crown, Sovereign. Tell me what it means in this bed.”`,
    answers: [
      {
        label: `“It means none of you sleeps cold.”`,
        tone: "righteous",
        warms: "chilian",
        reply: `“None of us.” *Chi Lian props herself on one elbow, her hair spilling red-black over the Queen’s shoulder.* “Do you hear that, frost? The boy’s made a decree in your citadel.” *She looks pleased beyond all dignity.* “I slept cold for three hundred years with every brazier in the south burning. Ye Mo sleeps cold in a palace full of poison. You sleep cold on purpose.” *She tucks Leng Shuang’s hand closer.* “Well, not tonight. Not any night, if I have to carry this bed up the pass again myself.” *Ye Mo sighs, a long contented sound.* “She would, too.” *Leng Shuang’s fingers move, very slightly, in the Demoness’s grip.* “That is all,” *she says, and it sounds exactly like yes.*`,
      },
      {
        label: `“Trouble. Heaven’s worst draft, together.”`,
        tone: "demon",
        warms: "yemo",
        reply: `*Ye Mo’s eyes light like the lamps of the Bone Bazaar.* “Trouble.” *She produces the little ivory tablet from somewhere in her lace, which no one can account for, and scores a mark on it with one nail.* “That is for the draft. Three villainesses Heaven meant to set at each other’s throats, sharing a bed under the aurora and plotting nothing at all.” *She considers.* “Yet.” *Chi Lian snorts.* “I’ll plot. Give me till morning.” *Leng Shuang regards them both down the length of her nose.* “Frostveil does not plot,” *she says.* *A pause.* “Frostveil will, however, provide the maps.” *Ye Mo scores a second mark, and laughs until she has to lean on the Queen’s shoulder.*`,
      },
      {
        label: `“Say it, and find out.”`,
        tone: "neutral",
        warms: "lengshuang",
        reply: `*Leng Shuang looks at the hand in Chi Lian’s, and the hand in Ye Mo’s, and the green sky moving over all four of you.* “We,” *she says.* *Then, quieter, as if trying a step on new ice:* “We. The Demoness, who carried a bed over a glacier. The Empress, who has never once been handed anything for nothing. Him.” *Her throat moves.* “And me.” *Nobody laughs.* *Chi Lian presses her lips, very briefly, to the Queen’s bare knuckles, and pretends she was only warming them.* *Ye Mo looks away at the aurora and blinks a great deal.* “Yes,” *says Leng Shuang, in a voice no court in Frostveil has ever heard.* “That is the first time it has meant more than one.”`,
      },
    ],
    close: `*The aurora burns all night, and none of them watches it.* *The Citadel’s bells ring the watches one by one, and the Queen of Frostveil, who wakes at every bell, sleeps through all of them between a demoness and an empress, both her hands still held.* *You lie awake a while longer, listening to three women breathe in the cold, and find that the cold has gone somewhere else for the night.*`,
  },

  /* ---------------------------------------------------------------- three empresses: a game without stakes */
  {
    id: "trio_fengzhi_huaqing_chiyue",
    kind: "trio",
    members: ["fengzhi", "huaqing", "chiyue"],
    title: "A Game Without Stakes",
    place: "The Spire Above the Harbour",
    pages: [
      `*On the ninety-ninth night the eclipse rises red over the Jade Metropolis, and for the first time in an age the Matriarch of the Crimson Eclipse is not at her own feast.* “Let the exiles fight over my soup seat,” *Chi Yue says.* “It’ll do them good.” *Feng Zhi has had a carved couch carried out onto the spire’s balcony, above the pagodas and the lantern-strung canals, and the three of them sit on it in silk and lace with their crowns on the table before them, or what passes for crowns: a little gold diadem, a plain jade pin, a heap of old rings.* *Hua Qing is in the middle, because both the others insisted, and has not yet decided whether it is an honour or a trap.* “Twenty-seven, three thousand and thirty thousand,” *Feng Zhi observes, looking from one to the other.* “We are a sum.” “Don’t do arithmetic at my age, child,” *says Chi Yue.*`,
      `*Feng Zhi lays out her mother’s weiqi board, and Chi Yue produces from her sleeve a bag of red stones cut in the Scarlet Vault and announces that weiqi for three is perfectly simple: she has just invented it.* *The rules change twice in the first hour, each time in her favour.* *Hua Qing rules on every dispute like a Chancellery, with precedent, and you pour the wine.* *Between moves they compare suitors.* “Eleven emperors,” *says Hua Qing.* “Every one of them told me I must be tired.” “I had a dragon,” *says Chi Yue.* “She told me I was lazy. I adored her.” *Feng Zhi, placing a white stone with great care, mentions the treasure-eyed young master Heaven sent to win her at auction.* “And what did you do?” *asks the Empress.* “We let him win the lot,” *says Feng Zhi.* “It was a fake. We had painted it Ourself.”`,
      `*Feng Zhi is losing.* *Not to Chi Yue’s cheating, which is open and magnificent, but to the Empress, who plays the way she rules, without hurry and without mercy, and has quietly surrounded half the board.* *The Princess stops moving, the way she stops when a game turns, and studies her stones.* *Hua Qing looks out at the eclipse.* *Her hand, unhurried, takes a white stone from Feng Zhi’s bowl, sets it on the one point of the board that saves her, and comes back to rest on the arm of the couch.* *Feng Zhi turns the stone over in her fingers, twice.* “Someone used to do that for me,” *she says at last, very low.* *Chi Yue, who has seen everything, says nothing at all, which for her is a speech.* *Hua Qing does not turn from the eclipse.* “I have not once cheated in three thousand years. I find I have a gift for it.”`,
      `*The game is abandoned some time after midnight, the red stones winning by a rule nobody remembers agreeing to.* *The eclipse has crossed half the sky. Feng Zhi has fallen sideways against the Empress’s shoulder and not moved away, and Chi Yue has an arm along the back of the couch behind them both, her ringed fingers idle in Hua Qing’s hair.* “Heaven wrote the three of us very carefully,” *Hua Qing says to the night.* “A princess whose crown would be won by a hero. An empress who would condemn the rebel. The rebel waiting at the top of her stair.” *Her voice is dry.* “It never once wrote us a game we did not need to win.” *Feng Zhi lifts her head from the Empress’s shoulder.* *For once the royal ‘We’ is gone before she speaks.*`,
    ],
    ask: `“I have never once played a game without stakes, Sovereign. Name tonight’s, so that I know what we won.”`,
    answers: [
      {
        label: `“Each other. All three of you won.”`,
        tone: "righteous",
        warms: "fengzhi",
        reply: `*Feng Zhi looks at you as if you had placed a stone she did not see coming.* “Each other.” *She turns it over.* “That is not a stake. That is the board.” *Hua Qing’s mouth moves at one corner.* “Precisely so.” *Chi Yue laughs low in her throat.* “The child’s worked it out. It took me thirty thousand years and a war, and she’s done it in one evening with a bad rule about red stones.” *Feng Zhi settles back against the Empress’s shoulder, deliberately, as if placing herself.* “Then We have won two empresses and the Sovereign of Cloudpeak in a single game.” *A pause.* “I have.” *She closes her eyes.* “Ling will need a new ledger.”`,
      },
      {
        label: `“Heaven’s pen, next game.”`,
        tone: "demon",
        warms: "chiyue",
        reply: `*Chi Yue’s eyes go crimson and delighted.* “Now he talks.” *She sweeps the abandoned stones into one heap with the back of her hand.* “A rematch, then. Three empresses, one board, and the pen of Heaven in the pot.” *Hua Qing raises an eyebrow.* “It isn’t ours to stake.” “It isn’t anyone’s, girl. That’s what makes it fun.” *Feng Zhi is already resetting the board, eyes bright.* “We shall need better rules.” “You’ll get worse ones,” *says the Matriarch, and leans across the Empress to tap the centre point.* “Thirty thousand years ago I stood at the edge of a man’s desk and forgot what I meant to say. I mean to finish the sentence. I’d like witnesses who cheat.”`,
      },
      {
        label: `“None. That was the stake.”`,
        tone: "neutral",
        warms: "huaqing",
        reply: `*Hua Qing turns her head and looks at you, and then the slow, devastating smile comes.* “None.” *She lays her hand flat on the abandoned board.* “I have never in my life sat down to a game I was allowed to lose. Ministers lost to me. Emperors lost to me. Cang and I played one game for three thousand years, and neither of us dared make a move.” *She looks down at the princess on her shoulder, and across at the old rebel.* “Tonight I lost to a rule invented out of spite, cheated for a child, and have no idea of the score.” *Her voice is dry and not dry at all.* “It is the best game I have ever played.”`,
      },
    ],
    close: `*The eclipse sets behind the pagodas, and the lanterns on the canals burn down to sparks.* *At the fourth watch Feng Zhi does not wake to count the harbour; she is asleep between two empresses, and they are asleep too, though Chi Yue will deny it.* *On the board beside the couch the one white stone stays where the Matriarch set it, and in the morning none of the three will let it be swept away.*`,
  },

  /* ---------------------------------------------------------------- mist, spring, stars: the girls before */
  {
    id: "trio_yunxi_xuanji_xinglan",
    kind: "trio",
    members: ["yunxi", "xuanji", "xinglan"],
    title: "The Girls Before",
    place: "The Lamp Tower, Starfall Court",
    pages: [
      `*On meteor nights Xing Lan does not sleep.* *She never has: for five centuries a falling star meant another hero on his way up the stair.* *So tonight two women have climbed the Lamp Tower to keep her company, and you with them.* *Xuan Ji has brought orchids from her terraces in green pots and set them all round the dark velvet couch, with a pot of tea and a bowl of spirit peaches.* *Yun Xi has brought her mist, which has made itself at home among the brass armillary spheres and turns them very gently, like a cat batting at toys.* *The three of them lie together on the couch in loose silk, the Saintess in the middle with her head in your lap, while the stars come down silver past the window.* “By the calendar,” *Xing Lan observes,* “I’m older than the pair of you put together. By the drafts, I’m about twelve.”`,
      `“Then here is a game for twelve-year-olds,” *says Yun Xi, who is the youngest of the three by a century and has decided to be the eldest.* “Each of us tells who she was before anyone put her to work.” *Xuan Ji hums.* “Mm. You first, then, Fairy.” *Yun Xi watches the mist.* “A terrace girl. Loud. I raced the walls faster than both my brothers, and I wanted to see the eastern sea more than I have ever wanted anything.” *A faint smile.* “Then the rain did not come, and I drew a line at the valley mouth, and became restful.” *Xuan Ji pours.* “A herb-seller’s daughter with a tin of mint seed and a very hot pan,” *she says.* “I came over the southern hills to put my name in the rafters of the Conference Hall. Then I married, and put my cauldron in a cupboard, and learned to pour.”`,
      `*They both look at Xing Lan.* *She is quiet for a while, watching a meteor cross the window.* “A potter’s girl with clay in her hair,” *she says at last, crisply.* “When the Court came for me with its cart, I wanted to see the wheels. Silver all the way through, I thought.” *A small sound, nearly a laugh.* “They were painted wood.” *The crystal sphere on its stand wakes and burns with a single bright point, as it does when someone in the room is about to be surprised.* *Yun Xi has reached over and taken one of Xing Lan’s hands.* *Xuan Ji has taken the other, without putting down her cup.* “So,” *says the Matron, unhurried.* “A girl who wanted the sea, a girl who wanted the rafters and a girl who wanted silver wheels. And Heaven made us a guardian, a widow and a prize.” *She sips.* “Mm. Heaven has very poor taste in girls.”`,
      `*Xing Lan lies quiet between them with a hand held on either side, and for once does not seem to be checking anything against a draft.* “I’ve always kept watch alone,” *she says.* “They kept watch on me. It isn’t the same.” *Yun Xi’s mist has drawn a corner of the curtain quietly across the window, so that the falling stars are only a soft silver moving behind silk.* “That is the trick of it,” *says the Fairy.* “You do not stop watching. You let somebody else watch for an hour.” *Xuan Ji sets down her cup at last.* “Mm. Three keepers on one couch and nobody keeping anything. The aunties would faint.” *Her hand moves over Xing Lan’s hair, the way it has smoothed a hundred years of orphans’ hair, and the Saintess, who is five hundred years old, lets her.* *Then all three of them look at you.*`,
    ],
    ask: `“You’ve heard all three girls now, {name}. What would they have made of each other, if Heaven had left them alone?”`,
    answers: [
      {
        label: `“They’d have been friends. You are.”`,
        tone: "righteous",
        warms: "yunxi",
        reply: `*Yun Xi’s fingers tighten round the Saintess’s.* “Friends.” *She says it as though setting down something she has carried up a long stair.* “On the terraces we call it sharing a wall: two girls who sit on the same wall every evening until the lanterns are lit, and are scolded for it together.” *She looks across Xing Lan at the Matron, who is smiling into her tea.* “I have not shared a wall in a hundred years. Now there are two of you I did not see coming, and I am not sorry in the least.” *The mist curls up over the three of them like a drawn quilt.* “Write that down, Saintess, in whichever catalogue Heaven never reads.” *Xing Lan considers it as she would a promising chart.* “Page two,” *she says.* “Page one is taken.”`,
      },
      {
        label: `“They’d have stolen a boat.”`,
        tone: "demon",
        warms: "xinglan",
        reply: `*Xing Lan laughs aloud, which startles all three of them.* “A boat.” *She lifts her head from your lap to look at the others, eyes bright.* “The terrace girl racing for the sea. The herb-seller cooking on deck with a very hot pan. The potter’s girl telling them it will rain at the second bell, and being wrong.” *Xuan Ji hums, deeply amused.* “Mm. And who steers?” *Yun Xi, without the least hesitation:* “I do. I have wanted the sea for a hundred years. Neither of you is pointing the bow.” “You’d sink us at the first headland,” *says Xing Lan, delighted.* “I can see it. Clearly. It’s the first future I’ve wanted to see in five hundred years.” *She lies back down.* “Find us a boat, {name}. I mean it.”`,
      },
      {
        label: `“They’d have argued, then made tea.”`,
        tone: "neutral",
        warms: "xuanji",
        reply: `“Mm.” *Xuan Ji sets her cup down with a soft click of satisfaction.* “That’s the right answer, young man, and I’ll tell you why.” *She refills all three cups without asking anyone.* “Every friendship in the Sanctuary that ever lasted began with a quarrel over a water channel and ended with someone pouring.” *She hands Xing Lan hers.* “The Fairy would have scolded the girl with the pan for being rude. The girl with the pan would have told the potter’s girl that wheels are for carts. The potter’s girl would have been right about the weather, insufferably.” *Yun Xi is laughing into her sleeve.* “And then I’d have poured,” *says the Matron, settling back.* “I always pour. Among friends, I find I don’t mind.”`,
      },
    ],
    close: `*Some time past midnight the three of them fall asleep on the dark couch in a heap of silk and orchids, the Saintess in the middle with her head still in your lap, and none of them keeps watch.* *The meteors fall all night behind the curtain the mist drew.* *At dawn Xing Lan wakes before the others, looks at the window, and does not get up to count anything.* *She only says, to nobody, in a voice of crisp surprise:* “I slept.”`,
  },

  /* ---------------------------------------------------------------- flame, war, eclipse: who stops counting */
  {
    id: "trio_chilian_fengling_chiyue",
    kind: "trio",
    members: ["chilian", "fengling", "chiyue"],
    title: "Who Stops Counting",
    place: "Behind the Hall Above Nothing",
    pages: [
      `*Every ninety-nine days the eclipse turns the whole Abyss red, and the exiles feast at their scarlet table until it passes.* *Tonight Feng Ling won a seat at it by duel over the fish course, and celebrated by putting her opponent in the soup tureen.* *Afterwards Chi Yue takes the three of you back to her own chamber behind the Hall Above Nothing, where a crimson couch has been dragged over the War-Queen’s tiger pelt, because Feng Ling brought the pelt and announced that she does not sleep on other women’s floors.* *Braziers burn in all four corners at her demand.* *In the great window a red nebula hangs over the void like spilled wine.* *Chi Lian and her grandmother sit at opposite ends of the couch, as far apart as the couch allows.* *Feng Ling solves the problem by lying down across the middle, her boots in Chi Lian’s lap and her head in Chi Yue’s.*`,
      `“Comfortable?” *asks Chi Yue, looking down at the head in her lap.* “Very,” *says Feng Ling.* *Chi Lian picks a fleck of black glass off the boot in hers with two fingers and drops it on the pelt.* *For a while there is only wine, and the War-Queen’s stories of the Wastes, which Chi Yue matches one for one with stories of Monarchs she has outlived, until Feng Ling demands a drinking match, loses it in a single cup and demands another.* *Then you notice a small cup of wine set warming on the rim of the nearest brazier.* *Chi Lian put it there when she sat down, without looking, as she has on every rim in the Gorge for three hundred years.* *Chi Yue has noticed it too.* *Her voice, when she speaks, is careful in a way it never is.* “You don’t drink from that one.”`,
      `*Chi Lian lets the question sit in the steam.* *Then, lazily, as if it were nothing:* “The night Mother left, she asked me to warm her a cup of the Gorge vintage. Her favourite. ‘Have it hot for me, Lian’er. I’ll be back before it cools.’” *She turns her own cup in her fingers.* “I’ve kept one hot ever since.” *Chi Yue’s goblet has stopped halfway to her mouth.* “Hua hated wine,” *she says.* “Mine. She hated mine, because it was mine.” *A long breath goes out of her.* “And then she found one that wasn’t.” *Neither of them looks at the other.* *Feng Ling, between them, looks from one to the other, sits up, and pours another cup and sets it on the brazier’s rim beside the first.* “Ma liked millet beer,” *she says to nobody.* “Terrible stuff. This is wine, but she won’t mind. That one’s hers.”`,
      `*The two cups steam side by side on the rim of the brazier.* *Feng Ling lies back down across the pair of them as if nothing has happened.* “You both keep counts,” *she says to the nebula.* “Slates. Days. Everybody in the Abyss knows, and everybody in the Gorge.” *Chi Yue’s fingers, resting in the War-Queen’s hair, go still.* *So do Chi Lian’s on her boot.* “Whoever stops counting first loses,” *says the Matriarch, very evenly.* “It’s a contest.” “It’s a family,” *says Feng Ling.* “Gods. Two quartermasters counting the same tent pegs.” *She stares up at the nebula for a while.* “I don’t know the day Ma died. Somewhere on the salt road, before spring. I’d give a banner to have a day to count to.” *She turns her head and looks at you.*`,
    ],
    ask: `“They’ve each kept a slate for three hundred years and whoever stops first loses, villain. You call it, because neither of them listens to me.”`,
    answers: [
      {
        label: `“A draw. Both slates, tonight.”`,
        tone: "righteous",
        warms: "chilian",
        reply: `“A draw.” *Chi Lian says it as if the word had been taken out of her own mouth.* *She looks down the couch at her grandmother, over the War-Queen’s knees.* “That’s my word, boy. It’s how I end a staring contest I can’t win.” *Chi Yue’s crimson eyes meet hers.* *For a long moment neither of them blinks.* “Draw,” *says the Matriarch quietly.* *Chi Lian’s shoulders come down from somewhere near her ears, where they have been for three hundred years.* “Draw.” *Feng Ling flings both arms up between them.* “Gods be thanked. Somebody carry the old woman’s slate out to the rim in the morning and drop it in the void.” *Chi Yue laughs, short and rough.* “I’ll do it myself. I’ve wanted to for a century.”`,
      },
      {
        label: `“Feng Ling wins. She never counted.”`,
        tone: "demon",
        warms: "fengling",
        reply: `*Feng Ling sits bolt upright.* “Ha!” *She points at the nebula as if it had surrendered.* “I win. Never counted a day in my life. Spoils of war.” *Chi Lian and her grandmother turn on her at the same moment with the same expression, and it is so plainly one family’s face that you have to look away to keep from laughing.* “That’s not how it works,” *says Chi Lian.* “That’s cheating,” *says Chi Yue.* “It’s tribute,” *says the War-Queen.* “I’ll take both slates and hang them in my tent. Nobody counts on my property.” *She lies back down across them.* “Problem solved. Thank me in wine.” *After a moment, very faintly, Chi Lian begins to laugh, and at the other end of the couch, so does her grandmother.*`,
      },
      {
        label: `“Keep counting. Upward, from tonight.”`,
        tone: "neutral",
        warms: "chiyue",
        reply: `*Chi Yue looks at you over the War-Queen’s head, unreadable.* “Upward.” *She turns the idea over like one of her rings.* “Not the days she didn’t write. The days she did.” *She looks down the couch at her granddaughter, past the War-Queen’s knees.* “One mark tonight, then. For two cups on a brazier.” *Chi Lian’s mouth twists.* “You’ll cheat. You’ll mark twice for every letter.” “Of course I will.” *The old woman’s voice is dry and not dry at all.* “Thirty thousand years, child, and I’ve never once had anything worth counting up.” *Chi Lian looks away at the cups and says nothing, and does not move from the couch, which is answer enough.*`,
      },
    ],
    close: `*No one goes to bed.* *The braziers burn down in their corners, the nebula drifts across the window, and the three of them talk until the eclipse pales: of goats, of banners, of a girl who laughed like a bell.* *They fall asleep where they sit, the War-Queen snoring across both their laps and Chi Lian’s head somewhere near her grandmother’s shoulder, which in the morning neither of them will admit to.* *On the brazier’s rim, the two cups are still warm.*`,
  },
];
