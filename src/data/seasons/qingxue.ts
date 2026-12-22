import type { SeasonWriting } from "./types";

/** Su Qingxue’s seasons. */
export const SEASONS_QINGXUE: SeasonWriting = {
  id: "qingxue",
  turn: {
    winter: `*Snow settles on her shoulders and does not melt.* “Point one: winter. Point two: the snow is mine. I was raised in it.” *She looks out across the white courtyard, then at you.* “Point three: the first snow used to mean a vigil. This year it may mean something else. I have not decided what.” *A pause.* “You may help me decide, Sect Master {surname}.”`,
    spring: `“Point one: the thaw has begun. Point two: my frost goes unruly in spring. I have frozen two teacups and a wash basin since dawn.” *Her ears turn faintly pink.* “Point three: that is not because of you.” *She sheathes her sword with great precision.* “Point four: do not stand so close while I practise. It is for the basins’ sake.”`,
    summer: `“Point one: it is summer. Point two: I dislike summer.” *She sits in the deepest shade of the arena, a thin skin of frost on her cup.* “Point three: Azure Peak made us train at noon to temper the will. I will train at dawn now, like a sensible person.” *She glances at you.* “You may join me. The air is cooler near me.”`,
    autumn: `“Point one: autumn. The best season for the sword. The air is clean and nothing distracts.” *A red maple leaf lands on her blade, and she does not flick it off.* “Point two: that is not quite true. In my village the children raced to catch falling leaves; one caught meant one good month.” *She looks away.* “I have caught two already, Sect Master {surname}. I am not counting.”`,
  },
  outfits: {
    winter2: "A white sword-robe under a quilted ice-blue armour vest, fingerless leather bracers, silver hair bound high, frost sword drawn mid-form on a frozen lake at dawn.",
    spring: "A pale ice-blue outing robe embroidered with white plum blossom under a sheer silver over-robe, a jade hairpin, a stick of candied hawthorn in hand, at a village spring fair.",
    spring2: "A short white rain cape of waxed silk over slim blue travelling clothes, a wide bamboo hat, frost sword on her back, on a misty mountain path in spring rain.",
    summer2: "A sleeveless pale blue wrap tunic and loose white trousers rolled to the knee, silver hair in a simple braid, barefoot on a rock beside a misty mountain tarn.",
    autumn: "A layered white and slate-blue robe under a silver-grey cloak, a red maple leaf in her silver hair, sword at her hip, on a misty stair under red maples.",
    autumn2: "A deep sapphire silk evening robe, the first colour beyond white she owns, with silver-embroidered sleeves, silver hair loose with one jade pin, on a moonlit veranda.",
  },
  festival: {
    title: "Ice Lanterns on the Tarn",
    painting:
      "A small black mountain tarn under misty sword cliffs at night: Su Qingxue in ice-blue festival robes kneels beside the Sovereign on a flat rock, setting a carved ice lantern with a candle inside afloat among others, valley lights far below.",
    pages: [
      `*Su Qingxue takes you to a place she says no one else knows: a small dark tarn high above the Azure Mist valley, under the cliffs where Azure Peak’s disciples once came to wash their blades.* “Point one: lanterns were forbidden at Azure Peak. Attachments dull the blade.” *She kneels on the flat rock at the water’s edge and lays her frost sword across her knees.* “Point two: the village below lit thousands every festival. I could see them from the sword-yard. I counted them instead of sleeping.” *Far below, the valley is already speckled with gold.* “Point three: I was seven, and I wanted one very badly, and I had nothing but a sword and water.” *She draws the blade an inch, and the edge of the tarn turns white.*`,
      `*She lifts a block of ice out of the water as if it weighed nothing, sets it on the rock, and begins to carve.* *It is not sword work. It is smaller and stranger than that: two fingers laid along the flat of the blade, a turn of the wrist, and curls of frost fall away until a lantern stands on the stone, clear as glass, plum blossom cut into its sides.* *She sets a stub of candle inside and lights it. The ice glows from within, blue and gold.* “An ice lantern leaves no trace. It burns, it floats, it is gone by morning. No one can throw it in a brazier.” *Her voice does not change. Her ears have gone faintly pink.* “I have made one every festival for fifteen years.”`,
      `*She makes a second, then a third, faster now, and hands them to you to set on the water.* *They drift out across the black tarn, little rooms of light, the cold breathing off them in mist.* “The first was always for my mother. I do not know where she is buried. My village burned, and the elders did not stay to dig.” *She lowers her own lantern onto the water very gently, as if it might wake someone.* “So I give her one that melts. Then it is in the water, and the water goes down the mountain, and somewhere it must reach her.” *She is quiet a moment.* “Point four: you are the first person I have brought here. You may comment on the carving. Favourably.”`,
    ],
    ask: "“Point five: the valley wishes as the lanterns go out of sight. I have never wished aloud. What will you wish for, Sect Master {surname}?”",
    wishes: [
      {
        label: "Walls that hold and gates that open",
        reply: `*She considers it the way she considers a stance, from every side.* “Point one: walls that hold, so that no child on our mountain ever needs a well-lid. Point two: gates that open, so that anyone who needs a wall can find ours.” *A short nod.* “That is a good wish. That is a sect worth the timber.” *She cuts another lantern, quick and clean.* “I will set this one for Cloudpeak. I will make its walls thicker, so it stays lit longer.”`,
      },
      {
        label: "To see Heaven’s paper, so it can be cut",
        reply: `*Her blade stops mid-stroke.* “Point one: that is my wish. I have had it since I learned there was a paper.” *She looks at you sidelong, frost glittering on her lashes.* “Point two: you will see it before I do. You see everything first.” *She resumes carving, very precise.* “Point three: when you find it, show me. I will make the first cut. You may make the second. That is only fair.”`,
      },
      {
        label: "That she sets the sword down more often",
        reply: `*She looks at the frost blade across her knees as if it had spoken.* “Set it down.” *Her fingers tighten on the hilt, and then, slowly, deliberately, open.* “It has been in reach of my hand since I was six.” *She lays the sword on the rock between you: out of her reach, within yours.* “Point one: this is not easy. Point two: I am doing it anyway.” *A pause.* “For the length of one lantern. Do not wish me a long one.”`,
      },
    ],
    close: `*The lanterns drift to the far side of the tarn and gutter out one by one, and the ice goes back to water without a sound.* *All but one: the smallest, carved last and sealed with a breath of frost.* “It will not melt.” *She sets it in your hands, its little flame burning inside a shell of cold.* “Point six: that is not sentiment. It is technique.”`,
    keepsake: {
      name: "Su Qingxue’s Ice Lantern",
      desc: "A small lantern carved from tarn ice, plum blossom cut into its sides, sealed with Su Qingxue’s frost so that it never melts. Its candle stub stays cold to the touch.",
      icon: "A small clear ice lantern carved with plum blossoms, a candle glowing blue-gold inside, a wisp of frost mist curling off it.",
    },
  },
  boudoir: {
    winter: [
      "Su Qingxue stands barefoot at an open window in falling snow, a short fur-lined white silk robe hanging open over a frost-white lace balconette and briefs, silver hair loose, frost on the sill.",
      "Su Qingxue sits on a bed by a brazier in a sheer ice-blue lace chemise, a silver-grey fur mantle open off her shoulders, the window shut on the snow, her frost sword racked across the room.",
    ],
    spring: [
      "Su Qingxue kneels before a potted white plum in bloom in a pale blue lace dudou embroidered with silver frost-flowers and lace briefs under a sheer white gauze skirt, spring rain on the screens.",
      "Su Qingxue lies back across white sheets dusted with plum petals in a white lace bodice laced down the front and narrow lace briefs, a gauze robe sprigged with blossom open beneath her, arms over her head, lamplight.",
    ],
    summer: [
      "Su Qingxue stands before a bronze mirror on a hot night in a sheer sapphire silk slip on two thin straps over a sapphire lace bralette and briefs, the first colour she has worn, moths at the lantern.",
      "Su Qingxue sits on the rim of a great stone bath, legs in cold misting water, in a pale aqua lace teddy under a soaked ice-blue silk wrap fallen open, silver hair dripping down her bare back.",
    ],
    autumn: [
      "Su Qingxue sits cross-legged on her bed in a slate-blue silk sleeping robe fallen from one shoulder over a dove-grey lace bralette and briefs, notebook and brush in her lap, red maple leaves on the floor, candlelight.",
      "Su Qingxue leans on a moonlit veranda post in a silver lace camisole and short silver lace drawers, a maple-red shawl at her elbows, bare legs, a red maple leaf in her silver hair, cold autumn moon.",
    ],
  },
  nights: {
    winter: {
      title: "The Vigil",
      pages: [
        `*The first snow comes at dusk, and you find Su Qingxue at her window with it already open.* *She stands barefoot on the cold boards in a short robe of fur-lined white silk, untied and hanging open over a balconette and briefs of frost-white lace, one hand at its edge, her silver hair loose to her waist. Snow blows in past her and settles on her shoulders, and does not melt; it never melts on her.* “Point one: close the door. Point two: do not close the window.” *She does not turn.* “Tonight is the night of the raid. Sixteen years. Azure Peak taught me to stand vigil on it, outside in the snow, until dawn, without moving. Grief is a discipline, the elders said.” *Frost creeps across the sill beneath her hand.* “I have done it every year. I meant to do it again.”`,
        `“Instead I have stood at this window for an hour, and found I did not want to go out.” *She says it as if confessing a broken vow.* “Point three: that frightens me. If I stop standing vigil, I am afraid I will forget. Her face is already gone. I remember the well-lid better than I remember my mother.” *Her knuckles whiten on the silk.* “The cold of it. The smell of wet oak. The light round its edge going orange, then black. Her voice telling me to count to a thousand and not come up until I heard her.” *Snow lands on her lashes.* “I counted to a thousand all night. In the morning it was the elders who lifted the lid.” *She turns her head at last.* “It is very cold by this window, {name}. I had not noticed until you came.”`,
        `*She shuts the window herself. Then she lets the white robe go, there by the sill, and pulls on a chemise of ice-blue lace so thin it is like water poured over her, and hangs a mantle of silver-grey fur open from her shoulders, and sits on the edge of the bed beside the brazier.* *Her frost sword lies across the room on its rack, where she has begun to leave it. She looks at it once.* “Point four: the Script took my surviving and made a page of it, so that some hero could have a sad saintess to love. I know that now.” *She draws the fur closer.* “But my mother did not know there was a Script. She only knew there was a well. She put me in it with the kitchen knife, and went back to the door with nothing.” *Her chin lifts.* “That was not written for anyone. That was hers.”`,
        `“So I will not stand in the snow tonight.” *Her voice is quite steady.* “I think the vigil was Azure Peak’s. They wanted a grief that kept me cold and useful: the sword in reach, the door open a hand’s width, never sleeping too deep.” *She holds one hand out from inside the fur, palm up, the way she offers a blade for inspection.* “But I do not know how to keep a vigil warm. No one taught me. I have only ever had two forms of grief: standing in the snow, and not thinking of it at all.” *The brazier ticks. Outside, the snow thickens against the shut window.* “Point five: I would like a third form. I would like you to show me one.”`,
      ],
      ask: "“Point six: will you keep the vigil with me tonight, or will you take me away from it? Choose. I cannot.”",
      answers: [
        {
          label: "Keep it with her, until dawn",
          reply: `*She nods once, as if accepting terms.* *You sit with her on the edge of the bed with the fur round you both, and keep it: not in silence, as Azure Peak did, but with her talking, low, about whatever she can remember.* *A blue door. A dog with one ear. Her mother’s hands plaiting grass.* *Somewhere past the third watch she stops numbering them.* “I remembered her laugh,” *she says, astonished.* “Just now. I had lost it for sixteen years.” *Her head comes down onto your shoulder.* “That is the third form, then. Speaking. Point seven: I intend to keep doing it until dawn.”`,
        },
        {
          label: "Take her away from it, under the furs",
          reply: `*Her ears go scarlet so fast it is almost a sound.* “That is not a vigil.” *You agree. You tell her that her mother put her in a well so that she would live, not so that she would stand in the snow every year being cold on her behalf.* *She stares at you. Then she lets the fur fall open.* “Point seven.” *Her voice is not steady at all.* “You are disrespectful, and I think she would have liked you.” *She pulls you down by the collar.* “Be warm at me, then. Thoroughly. It is what she wanted for me. I am almost certain.”`,
        },
        {
          label: "Keep vigil for the living: name whom she guards",
          reply: `*She frowns, considering it as she would a new form.* “The living.” *Then she begins, and you count them with her on your fingers: Lin Yue, whom she guards like a younger sister; Lu Chen, who asks her to rate every form he learns; the juniors who learned their first three stances from her; an old gate sweeper at Azure Peak who receives tea every winter, unsigned.* *The list is longer than she expected. She keeps going.* “Point seven,” *she says at last, quietly.* “My mother kept one person alive. I am keeping forty-one.” *Her breath fogs and fades.* “She would think that a very good count.”`,
        },
      ],
      close: `*The snow falls all night against the shut window, and no one stands in it.* *Some time before dawn the brazier goes out, and neither of you gets up to tend it; the fur is warm enough, and she is warmer than she has ever admitted.* *At first light she wakes, looks out at the white courtyard, and does something she has not done on this morning in sixteen years. She goes back to sleep.*`,
    },
    spring: {
      title: "The Fourth Plum",
      pages: [
        `*Spring rain patters on the screens, and Su Qingxue is kneeling on the floor of her room before a potted plum tree, regarding it as if it were an opponent.* *She wears a dudou of pale blue lace embroidered with silver frost-flowers, lace briefs, and a skirt of white gauze so fine the lamplight passes straight through it, and her silver hair is half pinned and half down, as if she was interrupted.* “Point one: do not touch it.” *The little tree is in full white bloom.* “Point two: it is the fourth. I killed the other three.” *Her ears go pink.* “Not deliberately. I was only near them. Whenever I am moved by anything, frost comes off me, and they do not survive it.”`,
        `“The first died the morning after my first night with you. I woke, and it was white with rime to the tips, every bud black.” *She does not look away from the tree.* “The second, the day you came back from a campaign with blood on your sleeve. The third, when you laughed at something I said. I was not even trying to be amusing.” *She reaches towards the blossom and stops a finger’s width away.* “Point three: this one has lived nine days. I have been very careful. I have not let myself feel anything in this room.” *A breath.* “I find that I am tired of being careful.”`,
        `*She rises. The gauze skirt falls when she unties it, and she pulls the blue lace off over her head without ceremony, and puts on, from a folded pile on the bed, something white and lace that she has plainly bought and never worn: a bodice that cups close and laces down the front, briefs no wider than a sword-knot, and a gauze robe sprigged with blossom that she does not tie.* *She lies back across the white sheets, where a few plum petals have already fallen, and looks up at you with her arms above her head.* “There. Now I am going to feel a great many things, and the tree will have to take its chances.” *Already frost is tracing ferns across the pillow beside her silver hair.*`,
        `*You lie down beside her. The frost reaches your sleeve, cool and feathery, and melts there.* “There,” *she says, very quietly.* “That. That is what I mean.” *She lays her fingertips on your chest, and a delicate white bloom of rime spreads across your skin where they rest, and fades.* “When I was a girl the elders said my frost was my purity. Proof that I felt nothing that could corrupt the blade.” *Her fingers do not move.* “It is the opposite. It comes when I feel too much. Every time you have held me, I have frozen something.” *Her voice tightens.* “I have never asked. I have been too much of a coward to ask.”`,
      ],
      ask: "“When I hold you and the frost comes, does it hurt you? Tell me truly. I would rather know than be careful for the rest of my life.”",
      answers: [
        {
          label: "Tell her it is cool water on a hot day",
          reply: `*She searches your face for the lie and does not find it.* “Cool water.” *You tell her it is the first touch of a spring at the end of a long road, and you would not trade it for any warmth in the Nine Provinces.* *She closes her eyes.* *The frost on the pillow spreads, delicate and unashamed, and climbs the bedpost, and she lets it.* “Point one: I believe you. Point two: that is very inconvenient, because now I will not be careful at all.” *She opens her eyes, and they are bright.* “Point three: I did not mean point two as a complaint.”`,
        },
        {
          label: "Say it shows exactly where she wants your hands",
          reply: `*For a moment she does not understand. Then she does, and her whole face goes crimson beneath the silver hair.* “{fullName}.” *It is her angry voice, and it does not work at all.* “That is a tactical observation.” *You agree that it is a very useful one.* *She glares, and the frost on the pillow blooms outward like a flag of surrender.* “Point one: I despise you. Point two: you are correct. Point three:” *she takes your hand, deliberately, and moves it,* “you may continue gathering intelligence.”`,
        },
        {
          label: "Say the trees died of fear, not frost",
          reply: `*She frowns.* “Fear.” *You tell her she held herself so tight, so as not to feel, that when it broke loose it broke all at once, like ice sliding off a roof. Frost let out a little at a time is only dew.* *She thinks about it in silence. Then she breathes out slowly, the way she breathes into her seventh form, and lets herself feel one thing: your hand on hers.* *Across the room the white plum stirs. A single blossom on its lowest bough grows a rim of frost, fine as lace, and stays white inside it.* “Point one,” *she whispers.* “It lived.”`,
        },
      ],
      close: `*The rain goes on softly against the screens. Frost comes and goes on the sheets all night, and the plum tree across the room stands in it, every blossom furred white at the edges and still alive.* *At dawn she is asleep on her front with her silver hair everywhere, and there is a fern of rime traced across the small of her back that she refuses to believe in until you show her the mirror.*`,
    },
    summer: {
      title: "The First Colour",
      pages: [
        `*The summer night is airless, and Su Qingxue has frozen the water jug twice without meaning to.* *When you come in she is standing before the bronze mirror with her back very straight, in a slip of sheer sapphire silk held up by two thin straps over sapphire lace, and nothing white about her at all except her hair.* *She does not turn round. She meets your eyes in the bronze.* “Point one: say nothing yet.” *A moth bumps against the lantern behind her, over and over.* “Point two: I bought it myself, in the Qingyun market. The silk merchant asked if it was for my sister. I said yes. Then I said no. Then I paid him twice by mistake.”`,
        `“Azure Peak dressed me in white from the morning they lifted the lid.” *She smooths the sapphire silk over her hip, once, as if the colour might come off on her hand.* “White robes, white ribbons, white boots. A saintess must look like snow, so that the people know she is clean.” *Her mouth tightens.* “I had a red sash once, at nine. A merchant’s daughter gave it to me at the gate. Elder Pei burned it in front of the whole yard and made me watch.” *She turns at last. Her arms come up as if to cover herself, and then, slowly, deliberately, go down again.* “I am twenty-two, and this is the first colour I have ever chosen. I have no eye for it. I was never allowed one.”`,
        `*The heat presses at the window. After a while she gives up, takes your hand, and leads you through to the bathing room, where the great stone tub stands full.* *She lays her palm on the water and it goes cold at once; mist rolls off its surface into the hot air.* *She steps in in the sapphire silk, considers, steps out again, exchanges it for a teddy of pale aqua lace and a thin wrap of ice-blue silk from the hook, and sits on the rim with her legs in the cold water. The wrap soaks through in moments and clings to her, and her silver hair drips down her bare back.* “The blue was too precious to get wet,” *she explains with dignity.* “I have only one.”`,
        `*You sit on the rim beside her. The mist off the cold water is the only cool thing in the province, and she leans into your shoulder, wet and chilled, as if you were the warmth she has come in from.* “Point three: Lin Yue says peach. Bai Ruoxi says black, because it hides blood. Ye Wan'er has said crimson to my face every morning since the plum blossom, which is why I did not buy crimson.” *She draws a pattern in the water with one bare foot.* “Point four: I do not want to know what colour suits the Saintess. The Saintess is gone.” *She looks up at you, lashes wet, very serious.* “I want to know what you see. When you look at me, and no one has told you what I am supposed to be.”`,
      ],
      ask: "“If no one had ever dressed me in white, what colour would you have chosen for me?”",
      answers: [
        {
          label: "Deep water before dawn: the colour she chose",
          reply: `*She blinks.* “The colour I chose.” *You tell her: the blue of deep water just before the sun touches it. You saw it in the bronze before she turned, and thought she had chosen well before she said a word.* *For a moment she is silent. Then, quietly:* “I chose it because it was the colour of the sky on the first night I slept without a blade in reach. I looked out of the window afterwards, and thought, that one.” *Her ears go red.* “Point five: that was a confession. Do not repeat it to anyone. Especially not Ye Wan'er.”`,
        },
        {
          label: "None at all",
          reply: `*She stares at you, then down at herself in the wet silk, then at you again.* “That is not a colour.” *You agree that it is not.* *The water ripples round her ankles while she works out whether to be offended.* “Point five.” *Her voice is perfectly level and her ears are on fire.* “That is the most improper answer anyone has ever given me, and I asked a great many improper questions at Azure Peak, as an inspector.” *She stands, dripping, and the ice-blue wrap does not survive the next moment.* “Point six: I find that I agree with you.”`,
        },
        {
          label: "Every colour, one at a time, as she likes",
          reply: `“Every colour.” *She considers it as if it were a training schedule.* “One at a time. As I like.” *You tell her she is owed twenty-two years of colour. She should try them all, badly and well, keep only what she loves, and wear white again some day if she wants to, because then it will be hers.* *She holds your gaze the way she holds a guard: level, without blinking.* “White, because I choose it.” *She smiles, small and real.* “Point five: I will need a great deal of silk. Point six: you will come to the market with me, and when the merchant asks whether it is for my sister, you will answer him.”`,
        },
      ],
      close: `*She leaves the sapphire slip folded over the screen where she can see it, and does not let you near the cold bath again without her.* *Near dawn the heat breaks at last in a warm rain. You wake to find her at the window in the sapphire silk and lace, holding her arm up to the grey light and turning it to watch the colour change, frowning like a girl at her first form.*`,
    },
    autumn: {
      title: "Entry Forty-One",
      pages: [
        `*The autumn wind has been at the maples all day, and red leaves have blown in through her window and lie scattered on the floor like dropped seals.* *Su Qingxue sits cross-legged in the middle of her bed in a loose sleeping robe of slate-blue silk over a bralette and briefs of dove-grey lace, the robe fallen from one shoulder and left there. A notebook lies open in her lap, a brush in her hand, and she is frowning at a blank page.* “Point one: do not look.” *She closes it, opens it again, then holds it against her chest.* “Point two: you remember the inspection notebook. Twenty entries, all suspicious. The day you found it, I swore to myself I would never begin one for the things I liked about you.” *Her ears begin to colour.* “I began it that night. It has no volume number. It is not that kind of book.”`,
        `*She opens it and reads aloud in her report voice, without looking up.* “Entry one: hands the juniors’ swords back hilt first. Entry six: answers questions before they are finished, which is rude, and which I like. Entry fourteen: does not sleep well. Hides it. Badly.” *She turns a page.* “Entry twenty-three: laughed at the goose story. Did not laugh at me.” *Another.* “Entry thirty-eight: stood in front of the lightning. I wrote that one in red. It is the only red ink I own.” *Her voice has gone very quiet.* “There are forty entries, {name}. I have been keeping it a long time.” *She lays her finger on the next page, which is empty.* “Entry forty-one I cannot write.”`,
        `*She sets the notebook down, open, and goes out onto the veranda, because she thinks more clearly in the cold.* *She has let the slate-blue robe fall on the way, and changed: a camisole of silver lace and short lace drawers of the same pale silver, a maple-red shawl at her elbows, and nothing on her legs but moonlight.* *She leans against the veranda post with her arms folded. A red maple leaf has caught in her silver hair and she has not noticed.* “The elders taught me to report. Facts, in order, numbered. A saintess does not say what she feels. She says what she observed, and lets the elders decide what it means.” *She looks at the moon as if it had given her an order.* “So I can write forty things you did. I cannot write the one thing I...” *She stops.*`,
        `*You go out to her. The night is cold enough that her breath shows; for once, so does yours.* “Point three: I have tried every night since the maples turned. I have a page of crossings-out.” *She does not unfold her arms.* “Every word I write turns into a report. ‘Is often present.’ ‘Has proved reliable.’ ‘The subject is...’” *She shuts her eyes.* “I can kill a man with a frost blade at forty paces, and I cannot write one sentence that says what I mean about you, because no one ever let me practise.” *The leaf slips from her hair at last and spins down past her bare shoulder.* *She catches it without looking, the way she catches everything, and holds it out to you on her palm.* “Point four: I do not know how to do this. Help me.”`,
      ],
      ask: "“Entry forty-one. Will you tell me what to write, or will you make me find the words myself?”",
      answers: [
        {
          label: "Tell her to write it plainly, in three words",
          reply: `*She stares at you.* “Three words.” *She knows which three; you watch her know it.* *She goes back inside without another word, kneels by the bed, takes up the brush, and writes. It takes her a long time, for three words. Her hand shakes on the second.* *Then she sets the brush down and looks at the page as if it were a wound that has closed cleanly.* “That is not a report,” *she says, very quietly.* “That is the first thing I have ever written that is only mine.” *She does not show you. She does not need to.*`,
        },
        {
          label: "Offer to make her say it aloud instead",
          reply: `“Aloud.” *She looks at you as if you had suggested she duel the Grand Elder unarmed.* “That is worse. That is far worse.” *You offer to make it easier: you will ask her questions, and she may answer only yes or no, as at her inspection in the Scripture Tower.* *Her eyes narrow.* “You are going to ask me improper questions.” *You do. Several. Close to her ear, in the cold.* *She answers yes to every one, more quietly each time, and at the last she answers with the three words instead, and goes scarlet to the collarbone.* “That was entrapment,” *she whispers.* “Point five: do it again.”`,
        },
        {
          label: "Let her find it herself, with you beside her",
          reply: `*She nods slowly, as if you have refused her a shortcut in a form and she knows you are right.* “Myself.” *She brings the notebook out to the veranda and sits on the cold boards with it on her knee, and you sit beside her and say nothing.* *She writes, and crosses it out. Writes, and crosses it out. On the fourth try she stops crossing out.* *She reads it over, and her mouth softens.* “It is not elegant. It sounds like a girl of fourteen.” *She closes the book with great care.* “Point five: it is true. That is what you meant. A clumsy true line is better than a perfect report.”`,
        },
      ],
      close: `*The notebook lies open on the floor all night, its forty-first page drying in the cold air from the window, the maple leaf laid across it like a seal.* *Somewhere in the night the silver lace ends up on the veranda boards, and the door is shut: entirely, not a hand’s width open.* *At dawn she is asleep with her cheek on your chest, and her face, for once, has nothing whatever to report.*`,
    },
  },
};
