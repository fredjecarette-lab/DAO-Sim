import type { SeasonWriting } from "./types";

/** Gu Qingcheng’s seasons. */
export const SEASONS_QINGCHENG: SeasonWriting = {
  id: "qingcheng",
  turn: {
    winter: `“Winter, Sect Master. The season when debts come due. Every house in the Metropolis settles its accounts before the new year, and lies about the remainder.” *She closes a ledger bound in red silk.* “I have closed ours early. You are in credit. I have not yet decided how you will be paid.”`,
    spring: `“Spring. The Metropolis marries off its daughters, and every matchmaker in the city would sell her own mother for my list of grooms who lie.” *A thin, pleased smile.* “I sell it cheaply to the brides and ruinously to the matchmakers. Everything is a question of pricing, Sect Master. Even blossom.”`,
    summer: `“Summer. Couriers sweat, ink runs, and men say the truest things on rooftops at midnight because it is too hot to sleep.” *She plies a sandalwood fan.* “I do my best business in summer. Come and sit on my roof, Sect Master. I will tell you which of your neighbours is lying about his grain.”`,
    autumn: `“Autumn, Sect Master. The harvest accounts come in, and every steward in the Nine Provinces discovers a gift for fiction.” *She dips her brush and smiles at the page.* “I adore autumn. It is the season when liars are most industrious and least careful. Sit. Read with me. It is better than any play.”`,
  },
  outfits: {
    winter2: `A high-collared black brocade coat with crimson phoenix roundels and gold clasps, red kid gloves and a red silk umbrella, on a snowy lantern-lit Metropolis street.`,
    spring: `A spring robe of pale jade green trimmed with oxblood phoenixes, a gold phoenix hairpin and a sheer red stole, on a teahouse balcony in blossom with a ledger.`,
    spring2: `A deep crimson oiled-silk rain cloak with a gold-edged hood over black robes, stepping from a lacquered sedan chair into a wet courtyard under a paper umbrella.`,
    summer2: `A sleeveless oxblood silk evening gown with a high gold phoenix collar, bare arms, a sandalwood fan, on the Phoenix Pavilion’s rooftop terrace above the harbour at dusk.`,
    autumn: `Full black and crimson court robes with gold phoenix embroidery, layered sleeves and a jade belt, presiding over a long ledger table in a lamplit hall, maples outside.`,
    autumn2: `A plain dark grey travelling robe with a hidden red silk lining and a veiled bamboo hat, a sealed letter in hand, on a misty harbour quay among autumn leaves.`,
  },
  festival: {
    title: `Lanterns of Settled Debts`,
    painting: `Gu Qingcheng in oxblood and gold phoenix festival silk beside the Sovereign on the tiled rooftop of the Phoenix Pavilion above the Jade Metropolis at night, harbour lights below, a thousand sky lanterns rising, a red lantern in her hands.`,
    pages: [
      `*The Phoenix Pavilion has seven floors, and on festival night every one of them is working.* *Clerks bow as Qingcheng passes. Couriers flatten themselves against the stair. At the top she unlocks a small door with a key from her sleeve, and you step out onto the tiles under the open sky.* *The whole Jade Metropolis spreads below, every roof crowded, every hand holding a lantern.* “In this city, Sect Master, lantern night is for debts.” *She settles on the ridge tiles as if they were a throne.* “A merchant writes the sum he has paid off on his lantern and sends it up, so Heaven can see he owes nothing. It is the most sincere hypocrisy in the Nine Provinces. I adore it.”`,
      `*Her own lantern is red paper on a frame of black bamboo, and it has no sum written on it.* *Instead she takes a single folded page from her sleeve and fits it inside, beside the wick, where the flame will find it.* “Every year I send up one secret I will never sell.” *She smooths the fold.* “Not because it is worthless. Because selling it would cost someone who never owed anyone anything. A maid. A clerk’s widow. A girl handed to the wrong house.” *She counts on her fingers without looking.* “Nine years free, nine lanterns. This is the tenth.” *You ask what is on it.* *She smiles.* “Sect Master. If I told you, it would be for sale.”`,
      `*Below, the first lanterns rise from the merchant quarter, then from the harbour, then from every roof at once, until the sky over the Metropolis is a slow river of light going up.* *Somewhere above the clouds the Upper Court will be lighting its own, in perfect order. Qingcheng does not look up.* *She hands you a red lantern of your own and a lit taper instead, and watches you over it with her head a little on one side.* “Yours is blank. I find blank paper very unsettling, Sect Master. It means a man has not yet named his price.”`,
    ],
    ask: `“In this city a lantern goes up with a sum on it. Yours is blank. So tell me, Sect Master: what are you hoping to collect?”`,
    wishes: [
      {
        label: `Full coffers and honest stewards for Cloudpeak`,
        reply: `“Honest stewards.” *She laughs softly into her sleeve.* “You are a romantic, Sect Master. I had not budgeted for that.” *She watches your lantern climb.* “Full coffers I can arrange. Half my clients would pay handsomely to be forgotten by your treasury.” *Her brush hand moves, as if already drafting.* “Honest stewards are dearer. They must be paid well enough that lying becomes a poor investment. Leave that to me.”`,
      },
      {
        label: `To read Heaven’s accounts and find the error`,
        reply: `*Her fan stops.* “Heaven’s accounts.” *She looks up at the river of lanterns, every one a little sum offered to the sky.* “Every ledger has an error, Sect Master. Somewhere a clerk was tired, or greedy, or afraid. I found the Tribunal’s by reading it for nine years by a cold lamp.” *She looks back at you, and her eyes are very steady.* “Heaven’s will be older, and longer. I should like to be in the room when you find it.”`,
      },
      {
        label: `That she never owes anyone what she didn’t choose`,
        reply: `*For a moment the composure slips, a hair, like a seal pressed off true.* “You wished that. For me.” *She watches the lantern go up, then looks at her own hands.* “Most men who climb onto my roof wish for something I can sell them.” *She takes a breath and puts the courtly face back on, carefully, the way she would reseal a letter.* “I do not like to be in anyone’s debt, Sect Master. You have just made that very difficult.”`,
      },
    ],
    close: `*The tenth red lantern goes up with the rest and burns its secret somewhere over the harbour.* *At the little door she stops you with two cool fingers on your sleeve and tucks something into your hand: a tiny red paper lantern, stamped with her phoenix seal.* “A receipt,” *she says.* “Let it never be said the Phoenix Pavilion does not give receipts.”`,
    keepsake: {
      name: `Gu Qingcheng’s Receipt Lantern`,
      desc: `A tiny red paper lantern stamped with her phoenix seal. Folded inside, in her finest hand: ‘Received of the Sect Master: one lantern night. Paid in full. Interest outstanding.’`,
      icon: `A tiny folded red paper lantern stamped with a gold phoenix seal, a slip of written paper peeking out.`,
    },
  },
  boudoir: {
    winter: [
      `A black velvet robe edged in sable hanging open over a crimson lace corset, garters and sheer black stockings, reclining on a red lacquer daybed by a glowing brazier, a red ledger in her lap, snow at the lattice.`,
      `Hair down for once, an oxblood lace dudou stitched with a gold phoenix and matching lace briefs, a white fur stole slipping from her shoulders, on the edge of a steaming cedar bath, snow on the lattice.`,
    ],
    spring: [
      `A jade-green lace slip cut high on the thigh, a rain-damp gauze robe sprigged with peach blossom slipping off one shoulder, leaning in a balcony door of the Phoenix Pavilion, wet petals on the rail.`,
      `A peach lace bralette and high-cut briefs, a string of old gold coins knotted low at her hips, a sheer crimson scarf trailing from her elbows, lying on red silk sheets, petals scattered, rain on the paper screens.`,
    ],
    summer: [
      `Stepping out of a lotus-tiled rooftop bathing pool at night, an ivory lace bodysuit under a wet sheer gold silk wrap slipping off her shoulders, hair pinned high and dripping, harbour lights below.`,
      `A black lace bodice and high-cut black lace briefs, bare legs crossed, seated on a low rooftop table among scattered letters, fanning herself with sandalwood on a hot starry night.`,
    ],
    autumn: [
      `An amber lace teddy under a russet brocade robe hanging open, a red cord loose at her waist, bare legs crossed on her ledger desk by candlelight among open account books, red maple leaves on the window.`,
      `A gold lace corset with garters and sheer stockings, a long jade silk sash looped loose about her elbows, on a moonlit balcony under falling gold ginkgo leaves, amber wine in hand.`,
    ],
  },
  nights: {
    winter: {
      title: `An Unbalanced Account`,
      pages: [
        `*The last night but one of the year, and the Shadow Hall is dark except for her room.* *Qingcheng reclines on a red lacquer daybed before a brazier, a ledger bound in red silk open on her lap.* *She wears a robe of black velvet edged in sable, open from collar to hem over a corset of crimson lace and the garters and sheer black stockings that go with it, as if the books were a lover she had dressed for.* *Snow ticks at the lattice.* “Sit, my lord. I am closing the year. It is the only ritual I keep.” *Her brush moves down a column without hurry.* “Every debt owed to me, every debt I owe. Settled before the new year, or written off. I never carry a balance into spring.”`,
        `*She sets the brush down and flexes her right hand, slowly, finger by finger. You have seen her do it before, always when she thinks no one is looking.* “Nine winters in the Citadel I copied the Patriarch’s ledgers in an unheated archive. He did not believe in braziers for clerks. Heat makes the ink run, he said, and the hand lazy.” *She turns her wrist towards the coals.* “By the third winter I could not close this hand in the mornings. By the ninth I wrote straight through it.” *She smiles, very faintly.* “It still remembers. Every first frost. A receipt I cannot burn.”`,
        `*She closes the ledger, rises and goes behind the lacquer screen. When she comes out, the velvet and the crimson hang over the screen’s edge.* *Her hair is down. You have only ever seen it down in the dark, after the lamp: by the brazier’s light it falls dark red past her waist, and she looks younger, and far less armoured.* *She wears a dudou of oxblood lace with a gold phoenix stitched across it and briefs of the same lace, a white fur stole slipping from her shoulders, and she sits on the edge of a steaming cedar bath and lowers her right hand into the water to the wrist.* “Nobody but you has seen my hair down since the Citadel, and you only by touch. A woman with her hair down in the light is a woman who has stopped negotiating.”`,
        `“I have balanced every account this year but one.” *She watches her hand in the water.* “Yours.” *She does not look up.* “I have tried, my lord. I have listed what you gave: a wing of my own, a seal, a contract with one clause, a closed door on my birthday. I have listed what I gave in return. It does not balance. It has never balanced.” *Her voice is ledger-flat, which with her means the opposite.* “A debt I cannot settle is a debt someone can call in. I spent nine years making sure no one could call me in. And here I sit in the snow with my hair down, owing.”`,
      ],
      ask: `“So tell me, my lord, since I cannot make it come out: what do I owe you at the year’s end?”`,
      answers: [
        {
          label: `Nothing. Close the book`,
          reply: `“Nothing.” *She says it as if you had offered her counterfeit coin.* “Nothing is not a number, my lord. Nothing is how men begin when they mean to collect later.” *You tell her that you have never once collected from her and never will, and that some things are not loans.* *She lets the quiet accrue interest, her hand still in the water.* “Gifts,” *she says at last, carefully, as if the word might cut.* “I was a gift once. I have never known how to receive one.” *She draws her hand from the bath and dries it on the fur stole.* “Then I shall practise. Teach me.”`,
        },
        {
          label: `Everything, with interest. I’ll collect tonight`,
          reply: `*Her eyes come up, and something gleams in them that is not ledger-flat at all.* “Everything.” *She rises from the bath’s edge, the fur stole sliding from her shoulders.* “With interest.” *You tell her the rate is ruinous, compounded nightly, and that you have read her own contracts and learned from the best.* *She laughs, low and delighted, the first unguarded sound she has made all evening.* “Oh, you wicked man. You’ve made it a debt I understand.” *She steps close and slides her warm right hand inside your collar.* “Very well, my lord. I shall pay in instalments. Beginning now. Count carefully.”`,
        },
        {
          label: `Leave it open. A closed account is a finished one`,
          reply: `*She rests her chin on one knuckle and lets the moment appreciate, as if you had shown her a column she had been adding wrongly for years.* “Leave it open.” *She draws her hand slowly from the water.* “Every account I have closed, I closed to be free of someone. The Empress. The Patriarch. The whole Upper Court.” *She looks at the red ledger on the daybed.* “If I never close yours, it is never finished. I simply go on owing you, and you go on owing me, year after year.” *The faintest colour rises in her face.* “That is the most romantic thing a man has ever said to me, and you said it in accountancy.”`,
        },
      ],
      close: `*The red ledger stays where it lies on the daybed, and nobody reads it again tonight.* *The brazier burns low, and the snow goes on settling against the lattice, and her hair stays down until morning.* *At dawn it is spread across your chest, dark red on white, and her right hand lies open and warm in yours, and she does not flex it once.*`,
    },
    spring: {
      title: `The First Character`,
      pages: [
        `*Spring rain on the Metropolis, and below the Phoenix Pavilion a wedding procession goes by under red umbrellas, its drums muffled by the wet.* *Qingcheng leans in the balcony door to watch it, in a slip of jade-green lace cut high on the thigh, a rain-damp gauze robe sprigged with blossom slipping off one shoulder, peach blossom pasted to the wet rail beside her hand.* “The Liu girl,” *she says.* “Nineteen. I sold her the truth about the groom’s gambling last month. She married him anyway, on better terms.” *A small approving nod.* “She negotiated her own dowry back. I taught her that. Spring is my favourite season for weddings, my lord. Everyone is bargaining.”`,
        `*She comes in from the rain and sits at the writing table by the door, and without seeming to think about it she wets a brush and writes a single character on a scrap of paper: the first character of her own name.* *Then another, and another, the same character, down a column.* *You have seen these scraps before, in her wastebasket, every spring.* “Habit.” *She does not stop.* “The Empress taught me to write. I was fourteen, in her spring garden, under the peach trees. She stood behind me, held my hand in hers and drew this.” *The brush stops.* “Every spring my hand writes it by itself. The hand that made me valuable enough to give away.”`,
        `*Later she lies across red silk sheets with the rain whispering on the paper screens, peach petals scattered where the wind carried them in.* *She wears a bralette and high-cut briefs of peach lace, a sheer crimson scarf trailing from her elbows and a string of old gold coins knotted low on her hips, which chime when she moves.* “Every coin is a debt someone paid me,” *she says, when she catches you looking.* “I wear them on difficult nights. To remember that I can be paid.” *She reaches over and, very lightly, draws the character on your bare chest with one fingertip. The stroke order is perfect.*`,
        `“She was kind to me, my lord. That is what no one understands, when I say I keep a long page for her.” *Her fingertip finishes the last stroke over your heart and rests there.* “She was the first person who ever held my hand to teach me something. She laughed when I got it right. I loved her the way a girl loves the only warm thing in a cold palace.” *The coins chime softly.* “And then, the morning after my sixteenth birthday, she gave me away like a jade ornament, and I have hated her for eighteen years.” *She looks at her own finger on your chest.* “And every spring I write the character she taught me, and I miss her.”`,
      ],
      ask: `“Tell me honestly, my lord. Is it weakness, to miss the woman who sold me?”`,
      answers: [
        {
          label: `Not weakness. You loved her. She failed you`,
          reply: `*She closes her eyes.* “She failed me.” *She says it slowly, testing the weight.* “Eighteen years I have said she sold me. As if I were the thing that changed hands, and she merely the merchant.” *Her hand flattens on your chest.* “But I did no wrong. She did. I loved her, and that was not a mistake. It was the only right thing in that palace.” *A long breath goes out of her, and the coins go quiet.* “Then I may miss the woman under the peach trees, and still send the Empress my bill.” *A faint smile.* “I can keep two columns, my lord. I do it every day.”`,
        },
        {
          label: `Write to her. Send the bill and a blossom`,
          reply: `*Her eyes open, and she props herself up on one elbow, the scarf sliding.* “Together.” *You tell her: one page of her account, itemised, every year of it, and one peach blossom from the rail pressed inside, and let the Empress decide which she is reading.* *Qingcheng stares at you.* “That is the cruellest thing I have ever heard.” *A slow smile spreads.* “And the kindest. She will not know whether to weep or call her guards.” *She reaches past you for the brush on the table.* “I shall write it tomorrow. Tonight, my lord, you will hold still while I practise my stroke order.”`,
        },
        {
          label: `Her hand taught yours. What it writes now is yours`,
          reply: `*She looks at her own fingertip, still resting on your skin.* “Mine.” *You tell her that the Empress taught her one character and gave her away, but every ledger she copied, every cipher she broke and every contract she has written since was her own hand, and that the hand outgrew its teacher long ago.* *She is silent a while.* *Then she writes on your chest again, slowly: not the old character, but one you do not know.* “There,” *she says.* “That one I invented. It means: mine, and chosen.” *She lays her palm flat over it.* “No one taught me that. Least of all her.”`,
        },
      ],
      close: `*The rain goes on, soft and steady, and the last of the wedding drums fade down the street.* *The coins end up on the floor among the peach petals, and the scarf somewhere else entirely, and she does not chime again until dawn.* *In the morning there is a fresh scrap of paper on her writing table, and for the first spring in eighteen years, it is blank.*`,
    },
    summer: {
      title: `A Key on a Chain`,
      pages: [
        `*High summer, and the Phoenix Pavilion keeps a secret on its roof: a bathing pool tiled with blue lotuses, open to the sky, where the harbour wind can reach it.* *Qingcheng is stepping out of it when you climb through the little door, in an ivory lace bodysuit and a wrap of sheer gold silk the water has made into a second skin. Her hair is pinned high and dripping down her neck.* *She does not hurry. She never hurries.* “You took the stair, my lord. I left the door unlocked for you.” *She wrings out one sleeve.* “I want you to notice that. I am about to tell you why it matters.”`,
        `*She sits on the warm tiles at the pool’s edge with her feet in the water, the harbour glittering below.* “In the Citadel, the Patriarch’s archive was locked from the outside every night. With me in it.” *She says it the way she would read out a tariff.* “Nine years. The clerks said it was to protect the ledgers. In summer the room was an oven. I used to lie on the stone floor by the door, where a little air came under, and copy by the moonlight through the crack.” *She lifts a wet foot and lets the water run off her toes.* “The first thing I bought with stolen coin, my lord, was not a dress. It was a lock. And its key.”`,
        `*She dries herself in the warm wind and dresses again, if it can be called that: a bodice of black lace and a high-cut scrap of the same at her hips, and nothing else but the night.* *She sits on the low table on the roof among scattered letters, crossing her legs, a sandalwood fan in one hand.* *With the other she draws a fine gold chain from the folds of a robe on the table. On it hangs a small iron key, worn smooth.* “Every door I own answers to this. My rooms. My archive. The Pavilion. I have slept with it round my neck for nine years.”`,
        `*She turns the key in the lamplight.* “In summer I sleep up here, with every door below me open. It is the only season I can bear it.” *The fan moves slowly.* “I have never given this key to anyone. Not Wan’er. Not Su Tang. Not one lover, and there have been several, my lord, so do not look so interested.” *She holds it out on its chain between you, not quite offering it.* “I find I want you to have it. And that frightens me more than the Patriarch ever did. A key is a door someone else can lock.”`,
      ],
      ask: `“If I gave you the key to every door I own, my lord, what would you open first? Think. I will judge you by the answer.”`,
      answers: [
        {
          label: `None of them. I’d leave every door open`,
          reply: `*She lowers the key slowly.* “Open.” *You tell her that a door someone else holds the key to is not hers, so you would take it, and leave every door exactly as she wants it, which is open.* *She looks at the key, then at you, and the fan in her other hand forgets to move.* “Then in your hands it is not a key. It is a promise.” *She lifts the chain over your head and settles the iron against your chest.* “Very well. Hold it. Never use it. That is the arrangement.” *Her fingers linger on the chain.* “I shall sleep beautifully.”`,
        },
        {
          label: `Your bedroom. Locked from the inside, both of us`,
          reply: `*She laughs, low and startled, and the fan snaps shut.* “From the inside.” *She tilts her head, considering you like a counter-offer she had not seen coming.* “Not a cage. A choice.” *You say: every night she chooses, and the key stays on her own neck.* *She rises from the table among the letters and loops the chain round both your wrists, loosely, like a ribbon at a wedding.* “Terms accepted, my lord.” *Her mouth curves.* “Though I should point out that it is summer, and far too hot for bedrooms. I sleep on the roof. The roof has no door at all.”`,
        },
        {
          label: `I’d give it back. Keep your own keys`,
          reply: `*She looks at you as if you were a clause she had not drafted, the fan still.* “Back.” *You tell her that the girl in the archive needed someone to unlock the door, but the woman on this roof bought her own lock and her own key, and that is the only kind of key worth having.* *Something moves behind her eyes, quick and bright.* “Most men would take it. Out of curiosity, or greed, or love.” *She hangs the chain back round her own neck.* “You are the first to hand me back what I already own and make it feel like a gift.” *She leans down and kisses you, slowly.* “That was the right answer. Infuriatingly.”`,
        },
      ],
      close: `*The harbour lights go out one by one below, and the lotus pool goes still under the stars.* *She sleeps on the roof, as she said she would, on a heap of silk cushions with every door below her open, and the little iron key rests where it rests, warm from someone’s skin.* *At dawn the gulls wake her, and she does not reach for the chain once.*`,
    },
    autumn: {
      title: `Receivables: One Sovereign`,
      pages: [
        `*The harvest accounts have come in from every province, and the Shadow Hall smells of ink and maple smoke.* *Qingcheng has been at her desk since dawn. Now, near midnight, she is sitting on it, in a teddy of amber lace under a russet brocade robe hanging open, a red cord loose at her waist, bare legs crossed, among the open books of half the stewards in the Nine Provinces.* *Red maple leaves stick to the wet window behind her.* “Thirty-one stewards, my lord. Twenty-six lying. Four lying badly.” *She marks a page.* “The last one is honest. I have had him watched for a month. I am beginning to find it suspicious.”`,
        `*She draws a slim book from under the stack. Not red silk this time: black, small, worn soft at the corners.* *She holds it in her lap a long moment before she gives it to you.* *Inside, in her finest hand, column after column, dated: ‘Received: a closed door, on my birthday. Received: a contract with one clause. Received: tea, brought unasked, the night of the harbour. Received: he laughed at my joke about the Patriarch’s beard.’* *Hundreds of lines.* “I cannot stop keeping receipts, my lord.” *Her voice is precise and very quiet.* “Even of this. Especially of this.”`,
        `*She takes the book back and walks out onto the balcony, untying the red cord as she goes. The brocade and the amber lace stay on the threshold.* *She has put on a corset of gold lace with garters and sheer stockings, and looped a long sash of jade-green silk loose about her elbows; it covers what it chooses and nothing more.* *The moon is full over the ginkgo trees, and their gold leaves come down around her as she leans on the rail with a cup of amber wine.* “Do you know why I keep it?” *She does not wait.* “So that if it ends, I have proof it happened.”`,
        `*A ginkgo leaf lands in her wine. She does not remove it.* “The Empress’s love left no record. One day I was her favourite and the next I was a gift, and there was not one line anywhere to say I had been loved first.” *She drinks around the leaf.* “So I keep yours. Every kindness, dated and witnessed. If Heaven corrects you, or you tire of me, or I am wrong about all of it, the book will still be true.” *She turns the cup in her fingers.* “But a ledger of love is a strange thing to sleep beside. I have begun to think it is a way of waiting for the bill.”`,
      ],
      ask: `“Should I burn this one too, my lord, as I burned the Tribunal’s? Or is a woman allowed to keep receipts of being loved?”`,
      answers: [
        {
          label: `Keep it, and let me add a page`,
          reply: `*She looks at you sidelong.* “Add.” *You hold out your hand for the book and her brush, and beneath her last line you write, in your own hand: ‘Received: one Gu Qingcheng, who keeps receipts. Kept.’* *She reads it twice by moonlight.* “That is not how a ledger works. You cannot enter the clerk as a receipt.” *Her voice has gone unsteady.* “It is very poor accountancy, my lord.” *She closes the book with your page inside and holds it against her chest, the gold leaves still falling.* “I shall never correct it.”`,
        },
        {
          label: `Read it to me. Every line`,
          reply: `*Her eyebrows rise.* “All of it. Aloud.” *You settle against the rail and tell her you have nowhere to be until dawn.* *She hesitates, then opens the book and begins, in her courtly voice, as if reading an inventory to an auditor: the door, the clause, the tea.* *By the fortieth line her voice has stopped being courtly. By the hundredth she is laughing, and by the hundred and twentieth she has to stop, because you have kissed the corner of her mouth after every entry and she has lost her place.* “You are ruining the audit,” *she says.* “Continue.”`,
        },
        {
          label: `Keep it. But stop waiting for the bill`,
          reply: `*She looks at you the way the Upper Court once looked at her ledgers: covetously, and too late, the leaf turning in her wine.* “Stop waiting.” *You tell her that the Empress gave her away because to the Empress she was a coin, and that a receipt is proof of payment, not a promise of a bill: nothing written in that book was ever owed.* *She looks down at the worn black cover.* “Proof of payment,” *she says slowly.* “Not a debt. A record of what was freely given.” *She runs her thumb down the worn spine, where nine years of the Patriarch’s ledgers taught her hands to look for a broken seal, and finds none.* “Then I may read it on a good night, not a bad one. That is a different book entirely.”`,
        },
      ],
      close: `*The ginkgo leaves fall until the balcony is gold, and the jade sash comes undone at some point, as sashes do, and she does not trouble to knot it again.* *The black book lies on the rail all night, open to the wind, and for once she does not mind who reads it.* *At dawn she is awake before you, propped on one elbow, writing a new line in it by the grey light, and she will not let you see.*`,
    },
  },
};
