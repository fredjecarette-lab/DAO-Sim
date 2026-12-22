// Entwined Fates, batch A: questlines in which two companions' stories collide.
// Rules live in src/data/pairArcs.ts; see docs/COMPANION_FRAMEWORK.md §4 and §10.
// Each arc has at least one companion from pack A or B. Romance choices appear only in arcs
// between two women; men get brotherhood, rivalry or enmity, and mixed pairs stay comrades.
// Speech inside narration uses “curly quotes”; *asterisks* mark actions.
import type { PairArc } from "../../types/companionStory";

export const PAIR_ARCS_A: PairArc[] = [
  // =====================================================================================
  // YE WAN'ER ✕ SU QINGXUE: rivals, and the attraction neither will admit
  // =====================================================================================
  {
    id: "pa_marquis_red_letter",
    a: "waner",
    b: "qingxue",
    title: "The Marquis's Red Letter",
    summary: "Wan'er's father remembers her at last, to sell her to Azure Peak. The Saintess objects, loudly, for reasons she won't name.",
    kind: "rivals",
    minChapter: 3,
    minAffection: 45,
    steps: [
      {
        title: "Remembered, Twenty-Four Years Late",
        hook: "A red-sealed letter arrives for Ye Wan'er: the Crimson Moon marquis who never acknowledged her has remembered she exists, long enough to betroth her to a grandson of Azure Peak's Grand Elder. Su Qingxue read it over her shoulder.",
        scene:
          "*Wan'er reads the letter aloud at breakfast in her best theatre voice, one foot up on the bench, as if it were a comedy sent for her amusement.* “Remembered at last~ and sold in the same sentence. Father always did love an economical plot.” *Qingxue sets down her chopsticks very precisely.* “The groom is Lan Qi. I have met him. He beats his servants with a scabbard because it leaves no cut.” *Wan'er's smile does not move, but her knuckles whiten on the paper.* “Then he and I will have so much to talk about~” *Qingxue turns to you, formal as a drawn blade.* “Sect Master {surname}. One: this is a Crimson Moon and Azure Peak alliance against Cloudpeak. Two: she is going to do something unforgivable. I would like to know which of those concerns you more.”",
        choices: [
          {
            label: "“She goes nowhere she doesn't choose to go.”",
            outcome:
              "Wan'er laughs, tears the letter into neat quarters and drops them in Qingxue's tea. Qingxue fishes them out, pieces them together on the table and keeps reading, frowning, as if she might find the groom's weak point in the brushwork.",
            aAff: 3,
            bAff: 3,
            righteous: 2,
          },
          {
            label: "“Accept. A betrothal is a key to their house.”",
            outcome:
              "Wan'er's eyes light like lanterns. “Oh, my saint. You mean I'm the knife.” Qingxue stares at you as though you had drawn steel at the table. “You would use her as a door.” “Darling,” Wan'er purrs, “I've always wanted to be a door.”",
            aAff: 4,
            bAff: -2,
            demon: 1,
            setFlag: "pa_wq_accepted",
          },
          {
            label: "Ask Qingxue why this matters so much to her.",
            outcome:
              "“Justice,” Qingxue says at once. Then, more slowly: “...and no one should be touched like that.” Wan'er stops pretending to eat. For the rest of the meal neither of them looks at the other, very carefully.",
            aAff: 2,
            bAff: 2,
            romance: "spark",
            req: { minAffection: 55 },
          },
        ],
      },
      {
        title: "Two Plans, One Groom",
        hook: "Wan'er means to attend the betrothal banquet and poison the groom with a smile; Qingxue means to attend and duel him honestly before both families. Each has asked you to come, and each has told you not to tell the other.",
        scene:
          "*You find them both in the Celestial Martial Arena, which is unfortunate, because each came there to practise in secret.* *Wan'er sits on the rail tipping a pale powder into a hollow hairpin; Qingxue is running her sword forms, and Wan'er, without looking up, murmurs the name of each movement half a breath before Qingxue makes it.* *The frost sword stops a finger's width from Wan'er's throat.* “You know my forms.” “I know everyone's forms, Saintess. I'm a professional~” “You know the ninth. I have performed the ninth in front of no one.” *Wan'er's smile falters for exactly one heartbeat, and in that heartbeat both of them look at you.*",
        restHours: 20,
        choices: [
          {
            label: "Back Qingxue's duel: honest, public, final.",
            outcome:
              "Wan'er sighs as if you had cancelled a festival, then slips the hairpin into her sleeve “for emergencies”. Qingxue thanks you stiffly, and then, much less stiffly, asks Wan'er which of her forms is weakest. Wan'er tells her. Correctly.",
            aAff: -1,
            bAff: 4,
            righteous: 2,
            setFlag: "pa_wq_duel",
          },
          {
            label: "Back Wan'er's poison: quiet and certain.",
            outcome:
              "Wan'er kisses your cheek and twirls the hairpin. Qingxue sheathes her sword with a click like a closing door. “Then I will come as her maid,” she says, “so that someone in that hall is watching her back.” Wan'er nearly drops the pin.",
            aAff: 4,
            bAff: -2,
            demon: 2,
            setFlag: "pa_wq_poison",
          },
          {
            label: "“Both. She duels him; you choose the wine.”",
            outcome:
              "They stare at each other. “That is a terrible plan,” says Qingxue. “It's a beautiful plan,” says Wan'er. They argue the details on the arena rail until midnight, and by the end they are sitting much closer than the argument requires.",
            aAff: 3,
            bAff: 3,
            setFlag: "pa_wq_both",
          },
          {
            label: "Ask Wan'er how long she has watched the ninth form.",
            outcome:
              "“Since the night you practised it in the rain,” Wan'er says lightly, “thinking no one could see.” The frost sword lowers. Nobody speaks. The hairpin rolls off the rail and neither of them bends to pick it up.",
            aAff: 2,
            bAff: 3,
            romance: "spark",
            req: { minAffection: 55 },
          },
          {
            label: "[Dread] Send the Grand Elder one line on Cloudpeak paper.",
            outcome:
              "You write only: “I hear your grandson is to marry.” By dawn the Grand Elder has answered in his own hand, three pages of courtesies, and his grandson will come to the banquet knowing exactly whose guest Wan'er is. Wan'er is delighted: he will be sweating before she says a word. Qingxue is appalled at how well it worked, and keeps a copy of the letter in her sleeve.",
            aAff: 3,
            bAff: 1,
            demon: 2,
            req: { minDread: 40 },
          },
        ],
      },
      {
        title: "The Betrothal Banquet",
        hook: "The banquet at the Crimson Moon manor: red lanterns, Azure Peak elders, the marquis on his dais and a groom with a scabbard. Qingxue has come disguised as Wan'er's maid, and it is going very badly.",
        scene:
          "*Qingxue holds a tea tray like a shield and glares at anyone who asks her for tea.* *Wan'er glides up the hall in crimson silk, every eye on her, and kneels to her father with a smile so lovely it is plainly a threat.* *Lan Qi rises, takes her chin between two fingers and speaks the Script's line to the hall: “A Crimson Moon witch will make a fine lesson in obedience.”* *Behind her, a teacup cracks on the tray.* *Fate Sight shows the marquis's thread knotted to the groom's, both flecked with borrowed gold: the match is a page Heaven wrote to fence Cloudpeak in.* *Wan'er glances back at you, then at her furious ‘maid’, and waits for her cue.*",
        restHours: 36,
        choices: [
          {
            label: "Nod to Qingxue. Let the duel begin.",
            outcome:
              "The maid's robe hits the floor and the Azure Peak Saintess stands in the hall with her frost sword drawn, and every elder in the room goes grey. Nine forms; Lan Qi falls to the eighth. “By the Alliance's own law of challenge,” Qingxue announces, “this betrothal is void.” Wan'er, still kneeling, begins to laugh and cannot stop.",
            aAff: 3,
            bAff: 4,
            righteous: 3,
          },
          {
            label: "Nod to Wan'er. Let the wine do it.",
            outcome:
              "Lan Qi drains the cup she offers him and goes rigid, not dead: he simply begins confessing, loudly and in detail, every servant he has beaten and every bribe his grandfather has taken. The Azure Peak elders flee the hall. Qingxue, holding her tray, looks as if she cannot decide whether to arrest Wan'er or kiss her.",
            aAff: 5,
            bAff: 1,
            demon: 3,
            req: { flag: "pa_wq_poison" },
          },
          {
            label: "Duel and wine, in that order.",
            outcome:
              "Qingxue disarms him in three exchanges; Wan'er toasts the victor and the defeated groom drinks to his own downfall before he realises what is in the cup. On the road home, under a fat red moon, the two of them walk ahead of you, still arguing over whose part was the climax.",
            aAff: 4,
            bAff: 4,
            romance: "spark",
            req: { flag: "pa_wq_both" },
          },
          {
            label: "Let the match stand. Take the marquis's house.",
            outcome:
              "You accept on Wan'er's behalf with perfect courtesy. That night she walks you through her father's vaults by lamplight, and a week later Lan Qi's ‘scandal’ breaks the match for you. Qingxue will not speak to either of you for three days, and spends all three watching Wan'er.",
            aAff: 4,
            bAff: -3,
            demon: 2,
            stones: 300,
            req: { flag: "pa_wq_accepted" },
          },
        ],
      },
      {
        title: "Snow on the Crimson Eaves",
        hook: "Back at Cloudpeak, Wan'er has climbed onto the Inner Pavilion roof with a jar of wine and has not come down. Qingxue has been standing under the eaves for an hour, pretending to guard it.",
        scene:
          "*Snow drifts onto the tiles; Wan'er's crimson sleeve is the only colour on the roof.* “Father wrote again~ He says I've disgraced the family. It's the first letter of his I'll keep.” *Qingxue climbs up, badly, refusing your hand, and sits a careful foot away from her.* “You were not acting at the banquet. When he touched your face.” “I am always acting, Saintess.” “No,” Qingxue says. “You are not. I have watched you since the day I came up this mountain. I would know.” *The wine jar stops halfway to Wan'er's lips, and both of them, very slowly, look at you.*",
        restHours: 24,
        req: { minAffection: 55 },
        choices: [
          {
            label: "Climb down. Some scenes need no audience.",
            outcome:
              "As you reach the ladder you hear Wan'er say, very quietly, “...stay, then, Saintess.” In the morning Qingxue's sword forms are off by a hair, and Wan'er watches every one of them from the rail without saying a single mocking word. She is smiling.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "Sit between them. “Then say it to us both.”",
            outcome:
              "Wan'er laughs and says Qingxue's name properly for the first time, no title, no mockery. Qingxue says she has never, with anyone, and then says nothing at all, because Wan'er has kissed her. When Wan'er turns to you with snow on her lashes, she stops a breath short, laughs, and taps your lips with one cold finger instead: “Later, my saint. Tonight is hers.” The wine jar rolls down the roof. You climb down alone, and the eaves keep the rest.",
            aAff: 4,
            bAff: 4,
            aTrust: 2,
            bTrust: 2,
            romance: "deepen",
          },
          {
            label: "“Your hearts belong to me. Not to each other.”",
            outcome:
              "Frost blooms on the roof tiles under Qingxue's hand; she climbs down without a word. Wan'er laughs too brightly and finishes the wine alone. They are rivals again by breakfast, sharper than ever, and Wan'er still watches the ninth form.",
            aAff: -2,
            bAff: -2,
            demon: 2,
            romance: "break",
          },
        ],
      },
    ],
    epilogue:
      "The betrothal is ash and the marquis has stopped writing. Ye Wan'er still mocks Su Qingxue at every meal, and Su Qingxue still mocks back, and now they both know exactly why.",
  },

  // =====================================================================================
  // LU CHEN & HAN FENG: brothers
  // =====================================================================================
  {
    id: "pa_sabre_black_reed",
    a: "luchen",
    b: "hanfeng",
    title: "The Sabre of Black Reed Pass",
    summary: "Han Feng's old guard sabre is a door prize at a prince's tourney. Lu Chen means to win it back, whether the old man likes it or not.",
    kind: "brothers",
    minChapter: 3,
    minAffection: 40,
    steps: [
      {
        title: "Prize Number Nine",
        hook: "A notice from Qingyun Border Market: the Imperial Guard's recruiting tourney offers, as ninth prize, “the sabre of the traitor Han Feng”. Lu Chen has already signed up, and Han Feng has already found out.",
        scene:
          "*Han Feng hurls the notice into the Spirit Kitchen fire, then fishes it out again with his bare hand, swearing.* “Thirty-one men died holding that pass, and the blade that held it with 'em is a door prize. Heh. Fitting.” *Lu Chen plants himself in the doorway, fists clenched.* “Then I'll win it back! Master always said a sword belongs to the hand that earned it, and you earned it, Elder Han!” “You'll get your head handed to you, kid. That tourney belongs to the prince. His household picks the winners.” *Lu Chen turns to you, chin up, eyes much too bright.* “Big Brother {surname}! Tell him I can do it!”",
        choices: [
          {
            label: "“You can. But not alone.”",
            outcome:
              "Lu Chen whoops loud enough to rattle the pots. Han Feng groans into his gourd about two idiots on one mountain, but that evening you catch him unrolling his old captain's hand-wraps and checking them for rot.",
            aAff: 4,
            bAff: 2,
            righteous: 1,
          },
          {
            label: "“Han Feng should fight for it himself.”",
            outcome:
              "The old guard goes still. “I'm a traitor, Sect Master. They'd hang me at the gate.” “Then they'd have to get past me!” Lu Chen shouts, and Han Feng laughs despite himself, a cracked, surprised sound.",
            aAff: -1,
            bAff: 3,
            bTrust: 2,
          },
          {
            label: "Read the notice with Fate Sight. Smile.",
            outcome:
              "The ink is threaded with gold: the prince farms luck from his own tourney, every year, like a man tapping a sap tree. “Enter,” you tell Lu Chen. “I want to see what his luck is made of.” Han Feng looks at your face and, for once, says nothing.",
            aAff: 2,
            bAff: 2,
            demon: 1,
            setFlag: "pa_lh_fatesight",
          },
        ],
      },
      {
        title: "Tempering, the Hard Way",
        hook: "Han Feng has decided that the only way to keep the boy alive is to break him first: three nights of training under the Cloudpeak waterfall, in snowmelt.",
        scene:
          "*Steam rises off Lu Chen's shoulders under the freezing fall; Han Feng sits on a rock above with his gourd, calling strikes like a drill sergeant.* “Again! The prince's champion won't wait for you to finish your speech!” *Lu Chen staggers, falls, and comes up spitting water and quoting his late master.* *On the third night Han Feng throws a rock, then a real strike, and Lu Chen's practice sword slides past the old man's guard and draws a thin line of blood across his knuckle.* *The waterfall roars. Han Feng holds his bleeding knuckle up to the light like a coin he suspects is forged.* “...Heh. At Black Reed Pass, that'd have bought us a day.”",
        restHours: 12,
        choices: [
          {
            label: "Strip to the waist and join them under the fall.",
            outcome:
              "Three men in the snowmelt, two of them laughing and one of them swearing at both. By dawn Lu Chen can hold a guard with numb hands, and Han Feng has stopped calling it training and started calling it ‘the regiment’.",
            aAff: 3,
            bAff: 3,
            aTrust: 2,
            bTrust: 2,
          },
          {
            label: "Tell Han Feng to ease off. The boy is spent.",
            outcome:
              "“Aye, Commander.” Han Feng wraps the boy in his own coat. Lu Chen sulks that he could have gone another hour, and is asleep before he finishes the sentence.",
            aAff: -1,
            bTrust: 3,
          },
          {
            label: "Teach Lu Chen to see Heaven lean on a strike.",
            outcome:
              "You show him the tell: the half-breath where the wind shifts or the footing softens for no reason. Lu Chen gets it on the ninth try and goes very quiet. “That's... cheating, Big Brother. Heaven cheats.” “Yes,” says Han Feng. “It always did.”",
            aAff: 4,
            aTrust: 3,
            setFlag: "pa_lh_luckread",
            req: { flag: "pa_lh_fatesight" },
          },
        ],
      },
      {
        title: "The Prince's Bracket",
        hook: "At Qingyun Border Market the bracket is drawn: Lu Chen faces the prince's own champion in the final, a gold-threaded young guard who has never lost a bout. Han Feng is in the crowd with his hood up, which no one believes is a disguise.",
        scene:
          "*A ring of packed earth under snapping imperial banners; the sabre lies on a red cushion beside a fat, smiling prince, a cousin of the one Han Feng once guarded, who has never forgiven the family's disgrace.* *The champion's thread blazes gold: every footing he takes is firm, every gust is at his back.* *Lu Chen takes two cuts in the first exchange and an ‘unlucky’ slip in the second, and the prince's laughter carries across the square.* *Then Han Feng's hood falls back. The prince sees him, and his crooked jaw goes white.* “Guards! The traitor!” *Lu Chen, bleeding, steps between the old man and twenty spears and shouts, “He's my brother! Come through me!”*",
        restHours: 36,
        choices: [
          {
            label: "Walk into the ring beside them. Calmly.",
            outcome:
              "You do not raise your voice; you only suggest, pleasantly, that the final be finished before anyone is arrested. Twenty spears waver. Lu Chen wins the bout the hard way, on his feet and honest, and the prince hands over the sabre with the smile of a man swallowing a lemon.",
            aAff: 4,
            bAff: 4,
            righteous: 2,
          },
          {
            label: "“Lu Chen. Wind, left foot, now.”",
            outcome:
              "Lu Chen sees the gust coming one breath early and steps out of it; the champion's lucky footing carries him straight onto the flat of his own blade. The square roars. In front of three thousand witnesses the prince has to put the sabre into Han Feng's hands himself.",
            aAff: 5,
            bAff: 3,
            righteous: 1,
            req: { flag: "pa_lh_luckread" },
          },
          {
            label: "Pull the champion's thread. Let Heaven's lean drain out of him.",
            outcome:
              "You reach through Fate Sight and draw the gold out of the champion like a splinter. His footing goes soft, the wind turns in his face, he trips over nothing, and the prince's banner pole snaps as he falls; the sabre slides off its cushion and lands at Han Feng's feet. Lu Chen cheers. Han Feng only watches you, and pours himself a long drink.",
            aAff: -1,
            bAff: 3,
            demon: 3,
            stones: 200,
          },
          {
            label: "[Renown] Step up to the rope. Let the square see who stands behind him.",
            outcome:
              "You step up to the rope, and a murmur runs through three thousand people: the master of Cloudpeak, the gentle one from the ballads. Someone starts chanting Lu Chen's name, then the whole square does, and the will of a crowd is a kind of luck too: under it the champion's gold thread flickers like a lamp in a draught. Lu Chen wins clean. The prince hands over the sabre to the sound of his own people jeering, and Han Feng laughs until he has to sit down on the steps.",
            aAff: 5,
            bAff: 4,
            righteous: 2,
            req: { minRenown: 40 },
          },
        ],
      },
      {
        title: "One Gourd, Three Cups",
        hook: "Han Feng has the sabre back and has not drawn it once. Tonight he has asked Lu Chen and you to the cliff above the Spirit Kitchen at dusk.",
        scene:
          "*Han Feng lays the sabre across his knees and pours three cups, then a fourth, then stops counting and simply pours.* “Kid. This was a captain's blade. I'm not a captain any more.” *He holds it out to Lu Chen hilt-first.* *Lu Chen does not take it. For once in his life he says nothing at all, and his eyes fill.* “Master always said...” *he begins, and cannot finish.* “Your master was a fool who raised a good boy. Take the damn sabre, little brother.”",
        restHours: 20,
        choices: [
          {
            label: "“Swear it properly. I'll stand witness.”",
            outcome:
              "Three cups, one oath, the old soldier's words and the young swordsman's, and your hand over both of theirs. Lu Chen takes the sabre at last and bows so low he nearly goes over the cliff. Han Feng catches him by the collar without looking.",
            aAff: 5,
            bAff: 5,
            righteous: 2,
          },
          {
            label: "“Keep it, Han Feng. Teach him with it.”",
            outcome:
              "Han Feng weighs the blade, then nods once. “A captain teaches. Fine. He'll hate me.” “I won't!” says Lu Chen. He does, by the end of the first week, and loves him anyway.",
            aAff: 3,
            bAff: 4,
            bTrust: 3,
          },
          {
            label: "Pour the fourth cup on the earth. For thirty-one.",
            outcome:
              "Han Feng watches the wine sink into the ground and taps the empty gourd twice against his knee. Then he puts the sabre into Lu Chen's hands, closes the boy's fingers around the hilt himself, and says the thirty-one names aloud, one by one, so that someone young will remember them.",
            aAff: 3,
            bAff: 5,
            bTrust: 3,
          },
        ],
      },
    ],
    epilogue:
      "The guard's sabre hangs in Lu Chen's room beside his own sword. Han Feng still calls him ‘kid’, except now and then, when he thinks no one is listening, ‘little brother’.",
  },

  // =====================================================================================
  // FAIRY YUN XI & LIN YUE: the guardian and her ward
  // =====================================================================================
  {
    id: "pa_guardian_holiday",
    a: "yunxi",
    b: "linyue",
    title: "The Guardian Takes a Holiday",
    summary: "Lin Yue wants to guard Azure Mist for a season so the woman who raised her can rest. Yun Xi does not know how.",
    kind: "sisters",
    minChapter: 3,
    minAffection: 50,
    steps: [
      {
        title: "Still Braiding Her Hair",
        hook: "Yun Xi has come to Cloudpeak for the new moon and is braiding Lin Yue's hair, as she has since Lin Yue was nine. Lin Yue has been trying to say something for an hour.",
        scene:
          "*Yun Xi's fingers move through the girl's hair with a century's patience, plaiting in a sprig of Azure Mist lotus.* “Hold still, Little Yue. You have always fidgeted at the third twist.” *Lin Yue holds still, then blurts:* “I want to guard the valley. For a season. In your place... so you can rest. You've never rested, not once in a hundred years, and I…” *The temperature in the room drops until the tea skins over.* “No,” Yun Xi says gently, and finishes the braid. *Lin Yue turns around, cheeks red, and looks to you, and for once she doesn't apologise.*",
        choices: [
          {
            label: "“She is not nine any more, Fairy.”",
            outcome:
              "Yun Xi's hands go still in her lap. “No. She is nineteen, Sect Master, and there is a black knot in her thread.” But she does not say no again. Lin Yue squeezes your sleeve under the table so hard it hurts.",
            aAff: -1,
            aTrust: 2,
            bAff: 4,
          },
          {
            label: "“It's Yun Xi's valley. Let her decide.”",
            outcome:
              "Lin Yue's face falls, then firms in a way you have not seen before. “Then I'll ask again tomorrow. And every new moon after that.” Yun Xi looks at her ward as if seeing a stranger she rather likes.",
            aAff: 3,
            bAff: -1,
            bTrust: 2,
          },
          {
            label: "“Then test her. Spring, mist and gate.”",
            outcome:
              "Yun Xi lets her broom rest against the balustrade, considers you, then inclines her head. “Three trials. If she passes, I shall take my holiday, and if she fails, she braids no one's hair but her own.” Lin Yue is already on her feet.",
            aAff: 2,
            bAff: 3,
          },
        ],
      },
      {
        title: "The Spring That Stopped",
        hook: "The first trial: the high lotus spring above the valley gate, the first Lin Feng drained on his ring's advice three years ago, is still a dry stone bowl, whatever became of his luck since. If Lin Yue can wake it with her Gentle Dew vein, the valley will listen to her. Bring dew grass for the rite.",
        scene:
          "*The spring is a cracked bowl of white stone, dead lotus stems standing in it like burnt-out incense.* *Lin Yue kneels in the dust and lays her palms flat, as she would on a fevered chest, and the Gentle Dew vein glows soft green beneath her skin.* “It's like a pulse that stopped... not dead. Waiting for someone to ask.” *Hours pass; sweat runs down her temples; the stone stays dry.* *Twice Yun Xi's hand drifts toward her shoulder, and twice she draws it back.* *Then, deep in the bowl, something trickles, and Lin Yue's knees buckle.*",
        restHours: 24,
        req: { resources: { dew_grass: 10 } },
        choices: [
          {
            label: "Steady Lin Yue. Let her finish it herself.",
            outcome:
              "You hold her up by the shoulders and say nothing. The trickle becomes a thread, the thread a stream, and the first lotus in three years lifts its head out of the water. Yun Xi turns away so neither of you will see her face, and fails.",
            aAff: 2,
            bAff: 4,
            righteous: 1,
          },
          {
            label: "Nod to Yun Xi. “Help her. Together.”",
            outcome:
              "Mist and dew together: the guardian's cool qi and the healer's warm one, and the bowl fills to the brim in a single breath. “You cheated,” Lin Yue laughs, soaked. “I helped, Little Yue. There is a difference.” Yun Xi is smiling like a girl.",
            aAff: 4,
            bAff: 2,
            setFlag: "pa_yl_together",
          },
          {
            label: "Feed the spring your own qi, so she thinks it was her.",
            outcome:
              "Lin Yue weeps with joy over her spring. Later, Yun Xi finds you alone. “You lied to her for her own good, Sect Master. I have done that for ten years.” It is not quite a reproach; it is closer to recognition.",
            aAff: 2,
            aTrust: 2,
            bAff: 4,
          },
        ],
      },
      {
        title: "The Valley Without Its Fairy",
        hook: "Yun Xi is spending her season at Cloudpeak, and Lin Yue keeps the mist alone. On the seventh night her cousin Lin Hao comes up the valley road with torches and a writ: the fairy's ward is to be ‘brought home’.",
        scene:
          "*The mist lies thin and nervous over the valley road; Lin Yue stands at the gate stones in Yun Xi's spare white robe, the hem rolled up three times.* *Torches. Lin Hao laughs when he sees her.* “Little cousin, playing guardian? The clan elders want you home. A girl with your thread belongs to the family, whatever your brother says about it.” *Through Fate Sight her black thread pulls taut, as if the Script has turned back to an old page.* *Far off at Cloudpeak, Yun Xi rises mid-sentence, already feeling the mist tremble, and turns to you with a face of ice.* “I am going.” *Lin Yue's voice comes faintly through the mist-link, small and absolutely steady:* “Don't. Please. Let me.”",
        restHours: 36,
        choices: [
          {
            label: "Take Yun Xi's hand. “Trust her.”",
            outcome:
              "Lin Yue thickens the mist until Lin Hao's men walk in circles until dawn. They wake at the bottom of the valley with their torches neatly put out and every blister bandaged. Yun Xi does not let go of your hand the whole night.",
            aAff: -1,
            aTrust: 3,
            bAff: 5,
          },
          {
            label: "Go with Yun Xi, but stay hidden in the mist.",
            outcome:
              "You watch from the white together, ready, and never need to step out. Lin Yue finds out a month later and is not angry at all. “I'd have done the same,” she says, “to her.”",
            aAff: 3,
            bAff: 2,
          },
          {
            label: "Send Lin Hao a nightmare down his thread.",
            outcome:
              "Lin Hao's luck curdles; he screams at shadows and flees with his men behind him. The valley is safe. Lin Yue writes to you that night, a short note: “Senior Brother, that wasn't the mist. ...Thank you. I think.”",
            aAff: 1,
            bAff: 1,
            demon: 2,
          },
          {
            label: "“Go together, through the mist-link.”",
            outcome:
              "Yun Xi closes her eyes and pours her mist across three hundred li into her ward's hands. Lin Hao sees the valley rise up in the shape of two women, one tall and one small, and runs so fast he leaves his writ behind. Lin Yue keeps it, framed.",
            aAff: 4,
            bAff: 4,
            righteous: 1,
            req: { flag: "pa_yl_together" },
          },
          {
            label: "[Golden Core] Stay at Cloudpeak. Let them feel your core from here.",
            outcome:
              "You never leave the mountain. You only open your eyes and let the weight of a Golden Core settle over the valley road like snowfall. One by one Lin Hao's torches gutter. He reads his writ aloud to the dark, very fast, and goes home. Lin Yue, alone at the gate stones, laughs out loud: she knows exactly whose silence that was. Yun Xi, beside you, says only, “You have grown,” as if you were a sapling she once watered.",
            aAff: 3,
            bAff: 3,
            aTrust: 2,
            req: { realmIndex: 5 },
          },
        ],
      },
      {
        title: "Who Braids Whose Hair",
        hook: "The season ends. Yun Xi returns to Azure Mist and finds the spring full, the gate unbroken, and Lin Yue waiting at the stones with a comb.",
        scene:
          "*Yun Xi sits on the spring's rim, stiff as a girl at her first lesson, while Lin Yue unpins a hundred years of severe white hair.* “Hold still. You fidget at the third twist.” *A laugh escapes the guardian, startled out of her like a bird.* “Where did you learn that?” “From you.” *Lin Yue's fingers are clumsy, then sure; she plaits in a sprig of Cloudpeak plum blossom instead of lotus.* *Over the girl's shoulder Yun Xi meets your eyes, and for the first time since you met her she looks her age, all hundred and twenty years of it, and not one of them lonely.*",
        restHours: 48,
        choices: [
          {
            label: "“Rest, Fairy. That was the whole point.”",
            outcome:
              "She does, for one entire afternoon, her head in Lin Yue's lap by the spring. It is, Lin Yue reports afterwards, the longest she has ever seen her sleep.",
            aAff: 4,
            bAff: 3,
          },
          {
            label: "“The valley has two guardians now.”",
            outcome:
              "Yun Xi names Lin Yue co-guardian before the valley's elders, and the mist settles around the girl's shoulders like a shawl. The valley sends Cloudpeak a tribute of lotus seed and stones in thanks.",
            aTrust: 3,
            bAff: 4,
            righteous: 2,
            stones: 150,
          },
          {
            label: "Ask Yun Xi what she did with her season off.",
            outcome:
              "The guardian colours to the ears. “I learned that ‘rest’ at Cloudpeak means tea with the Sect Master until the lamps burn down, Sect Master, and one evening when it very nearly meant something else.” Lin Yue claps both hands over her ears. “I don't want to know! I don't want to know!”",
            aAff: 5,
            bAff: 2,
            req: { minAffection: 70 },
          },
        ],
      },
    ],
    epilogue:
      "Azure Mist has two guardians now, and the lotus spring has not run dry since. Once each new moon, someone braids someone's hair, and they take turns.",
  },

  // =====================================================================================
  // HUA QIAN & LU CHEN: comrades (mixed; never romantic)
  // =====================================================================================
  {
    id: "pa_dead_flies_live_contract",
    a: "huaqian",
    b: "luchen",
    title: "Dead Flies, Live Contract",
    summary: "Someone has taken a Blood-Lotus contract on Lu Chen. The assassin who keeps leaving flies in his boots is the only one who can find her.",
    kind: "comrades",
    minChapter: 4,
    minAffection: 45,
    steps: [
      {
        title: "A Fly in the Wrong Boot",
        hook: "Lu Chen found a dead fly in his boot this morning, as usual. Wrapped around it was a Blood-Lotus contract slip with his own name on it, which is not usual at all.",
        scene:
          "*Lu Chen bursts into your hall holding the slip at arm's length like a snake.* “Big Brother {surname}! She's taken a contract on me! After everything!” *Hua Qian is already in the rafters.* “Didn't take it.” *She drops down without a sound.* “Someone did. Warning you.” *Lu Chen blinks, slowly.* “...You were warning me. With a fly.” “Fly was habit.” *She looks at you, not at him.* “New guild. Old poison. Three moons. The one who took it is young.”",
        choices: [
          {
            label: "“Then we find her before the moon does.”",
            outcome:
              "Hua Qian nods once and vanishes. Lu Chen stares at the empty rafters and then at you. “Big Brother... was that her being nice?” “Yes.” “Huh!” He is cheerful for the rest of the day, which annoys her immensely.",
            aAff: 3,
            bAff: 3,
            righteous: 1,
          },
          {
            label: "“Lu Chen stays inside the walls until it's over.”",
            outcome:
              "“I'm not a teacup!” Lu Chen protests. “Teacup,” says Hua Qian from somewhere above, and he spends the afternoon sulking in the arena, inside the walls, exactly where you put him.",
            aAff: 2,
            bAff: -2,
            bTrust: 2,
          },
          {
            label: "“Let him walk the walls. Bait catches fish.”",
            outcome:
              "“I'll do it!” Lu Chen says instantly, which rather spoils the point of not telling the bait. Hua Qian looks at you with professional approval and at him with professional despair.",
            aAff: 3,
            bAff: -1,
            demon: 1,
            setFlag: "pa_hl_bait",
          },
        ],
      },
      {
        title: "The Redemption Speech",
        hook: "Lu Chen has decided to meet the assassin and talk her out of it, the way he has been trying to talk Hua Qian out of things since the night she failed to kill you. Hua Qian has decided he is an idiot and is coming anyway.",
        scene:
          "*Midnight on the outer wall; Lu Chen sits cross-legged on the parapet with two cups of tea, no sword, and a lantern beside him like a target.* *Hua Qian crouches in the shadow of the bell tower, counting breaths.* *A shape slips over the wall: thin, nineteen at most, in a borrowed black robe, a throat-petal blade shaking in her hand.* “Seventeen,” *Hua Qian whispers, and it is the first time you have heard her sound afraid.* *Lu Chen holds out a cup.* “It's jasmine. You look cold. Sit down. I want to hear why.”",
        restHours: 20,
        choices: [
          {
            label: "Let the boy talk. Keep Hua Qian's blade sheathed.",
            outcome:
              "The girl sits. She drinks. She tells him, in pieces, about a number tattooed on her wrist at six. By the time she finishes, her lips have started to darken: the contract poison has woken. Hua Qian is beside her before she falls.",
            aTrust: 2,
            bAff: 4,
            righteous: 2,
            setFlag: "pa_hl_talked",
          },
          {
            label: "Signal Hua Qian. Take her before she strikes.",
            outcome:
              "It is over in one breath: blade, wrist, wall. “She was listening!” Lu Chen protests. “She was aiming,” says Hua Qian. They argue about it all the way to the sickroom, both carrying the girl.",
            aAff: 3,
            bAff: -1,
          },
          {
            label: "Let her strike. See if he flinches.",
            outcome:
              "The petal blade stops a hair from his throat. He doesn't flinch; he just keeps holding out the tea. The girl stares at him, and her hand starts to shake so hard she drops the knife. Hua Qian's thumb comes off her hilt for the first time since you nodded.",
            aAff: 2,
            bAff: 2,
            demon: 1,
            setFlag: "pa_hl_talked",
            req: { alignment: ["demon", "villain"] },
          },
        ],
      },
      {
        title: "Number Seventeen",
        hook: "The girl's contract poison wakes with the second moon. The Alchemy Hall can slow it, as it can Hua Qian's, but the only cure is the old one: the contract must end, one way or another. Bring bloodvine and spirit ginseng.",
        scene:
          "*The girl lies on a cot in the sickroom, lips black, gripping Lu Chen's sleeve because it is the nearest thing.* *Hua Qian stands at the foot of the bed with her arms folded so tightly her knuckles are white.* “Guild bought her at six. Same as me. Number on her wrist. Same as me.” *Lu Chen looks up, raw.* “Then there's a way. There was a way for you.” “There was him.” *She jerks her chin at you.* “Can't buy every one of us out. Guild breeds more.”",
        restHours: 36,
        req: { resources: { bloodvine: 4, spirit_ginseng: 2 } },
        choices: [
          {
            label: "“Then the target signs her free. Bring talisman paper.”",
            outcome:
              "The seal waits on its target, so you give it the one answer the guild never wrote for: the target's own hand. You draw a counter-contract on talisman paper, a small fate in a mortal brush: the blade spared its mark, and the debt is paid in tea. Lu Chen signs it in large, earnest characters; Hua Qian presses her scarred thumb beside his, the way the Pavilion once sealed hers, and witnesses. The poison reads it and unknots. The girl wakes to find Lu Chen asleep in a chair and Hua Qian pretending not to have been there all night.",
            aAff: 4,
            bAff: 4,
            righteous: 2,
          },
          {
            label: "Burn the branch hall that sealed it.",
            outcome:
              "Hua Qian and Lu Chen go together, the assassin in the dark and the swordsman at the front door, shouting a challenge out of pure stubbornness. The hall burns; the guild-master who sealed the contract does not walk out, and the poison dies with him. They come home with the hall's strongbox and very different opinions on how it went.",
            aAff: 5,
            bAff: 2,
            demon: 3,
            stones: 250,
          },
          {
            label: "Buy her contract outright. She works for us now.",
            outcome:
              "You send the guild a sum and a smile, and they sell her the way they sell everything. She is yours. Lu Chen is uneasy. “She's not a teacup either, Big Brother.” “No,” says Hua Qian. “She's a knife. Better ours.”",
            aAff: 3,
            bAff: 1,
            demon: 1,
            req: { alignment: ["villain"] },
          },
          {
            label: "[Dread] Sit in the guild's branch hall. Say nothing.",
            outcome:
              "You sit in the guild's branch hall at noon for one cup of tea, unarmed, saying nothing, and by dusk the contract comes back to Cloudpeak torn in half with the antidote folded inside. Hua Qian turns the pieces over twice. “Guild doesn't return contracts. Ever.” Lu Chen looks from her to you, delighted and a little unnerved. “Big Brother {surname}! You didn't even say anything!”",
            aAff: 3,
            bAff: 2,
            demon: 1,
            req: { minDread: 40 },
          },
        ],
      },
      {
        title: "Something Alive in the Boot",
        hook: "The girl is alive and has chosen a name. Lu Chen found something in his boot this morning that was not a fly.",
        scene:
          "*Lu Chen holds up a sprig of mountain jasmine, bewildered, as if it might bite him.* *Hua Qian, lounging on the rafters, doesn't look down.* “Don't read into it.” “You put a flower in my boot!” “Fly was dead. Flower's cut. Same thing.” *Below them, the girl who used to be Seventeen is teaching the outer disciples to pick locks, badly, and laughing.* “She chose a name,” *Hua Qian says.* “Chen Hua. Stole half from each of us.” *Lu Chen laughs so loudly the disciples look up, and Hua Qian throws a dead fly at his head out of habit.*",
        restHours: 20,
        choices: [
          {
            label: "“A sword-brother and a blade-sister. Not bad.”",
            outcome:
              "“Not sister,” says Hua Qian. “Colleague.” But she comes down from the rafters to stand next to him, which she has never done before, and they watch their half-named girl ruin a perfectly good lock together.",
            aAff: 3,
            bAff: 4,
          },
          {
            label: "“Train her together. She'll need you both.”",
            outcome:
              "Lu Chen teaches her to hold a sword like someone who means to protect; Hua Qian teaches her where to put it if that fails. Chen Hua learns both and complains about both, which they agree is a good sign.",
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "“Next time, the bait is you, Hua Qian.”",
            outcome:
              "A slow, rare smile. “Deal.” Lu Chen looks between you, horrified. “Wait, I was bait? Since when was I bait?” Neither of you answers.",
            aAff: 4,
            bAff: 1,
            req: { flag: "pa_hl_bait" },
          },
          {
            label: "Ask Chen Hua why she sat down that night.",
            outcome:
              "“He held out tea,” she says, as if that settles it. “Nobody ever held out anything but a knife.” Lu Chen goes red to the ears and cannot find a single word, which has never happened. Up on the rafters, Hua Qian pretends to be asleep, and smiles in it.",
            aAff: 2,
            bAff: 4,
            bTrust: 2,
            req: { flag: "pa_hl_talked" },
          },
        ],
      },
    ],
    epilogue:
      "Chen Hua is the worst lockpick and the best-defended girl on Cloudpeak. Lu Chen still finds things in his boots; some are dead, some are not, and he has stopped trying to tell which ones are fondness.",
  },

  // =====================================================================================
  // GU QINGCHENG & SU TANG: spymistress and apprentice
  // =====================================================================================
  {
    id: "pa_price_of_a_secret",
    a: "qingcheng",
    b: "sutang",
    title: "The Price of a Secret",
    summary: "Qingcheng sets Su Tang her final examination: sell one true secret to the Upper Court, at the right price, and walk away unowned.",
    kind: "mentor",
    minChapter: 4,
    minAffection: 40,
    steps: [
      {
        title: "Everything Has a Price",
        hook: "Qingcheng has set Su Tang her final examination: sell one true secret to a buyer from the Upper Court, at exactly the right price, and walk away owing no one.",
        scene:
          "*Qingcheng lays three things on the Shadow Intelligence Hall table: an abacus, a teacup and a blank contract.* “A secret is collateral, little sister. Sell it too cheap and you are a gossip. Too dear and you are a target. Price it exactly, and you are a house.” *Su Tang, for once, isn't talking.* *She is looking at the blank contract the way Lin Yue looks at a wound.* “And if I pick the wrong one, Lady Gu?” “Then you will learn something. Tuition is never refunded.” *Qingcheng glances at you with the smile of a woman who will be disappointed if you interfere, and slightly more disappointed if you don't.*",
        choices: [
          {
            label: "“Sell something of mine. I'll choose it.”",
            outcome:
              "“My lord, that is cheating,” Qingcheng says, delighted. You give Su Tang a small, true secret about Cloudpeak's eastern vein. Su Tang holds it like a hot coal and, for the first time, prices it without looking at Qingcheng first.",
            aAff: -1,
            bAff: 3,
            bTrust: 2,
          },
          {
            label: "Stay out of it. Watch.",
            outcome:
              "Qingcheng inclines her head a precise degree: approval. Su Tang squares her shoulders, says “Right, then, they say the harbour's busy this time of year…”, and is off, talking, which means she is thinking.",
            aAff: 3,
            bTrust: 2,
          },
          {
            label: "“Sell them a lie that looks exactly true.”",
            outcome:
              "Qingcheng's brush pauses. “Advanced coursework, my lord.” Su Tang's eyes go round, then gleam. “You didn't hear it from me,” she murmurs, already practising, “but between you and me...”",
            aAff: 2,
            bAff: 2,
            demon: 1,
            setFlag: "pa_qs_lie",
          },
        ],
      },
      {
        title: "The Buyer in the Teahouse",
        hook: "The buyer is a soft-spoken Phoenix Guard officer in a Jade Metropolis Harbour teahouse, in Empress Hua Qing's service. He has paid in advance for ‘whatever the maid hears’, which is either a compliment or a trap.",
        scene:
          "*Su Tang pours his tea with a maid's invisible grace, chattering about harbour prices and the weather, and slides a folded slip under his saucer as if wiping a ring of tea.* *The officer reads it, and his cup stops at his lips.* “This is worth more than I paid.” “Then pay more, sir. Between you and me, everyone does.” *In the next booth Qingcheng turns a page of a book she is not reading.* *The officer smiles slowly and slides back a second slip: a counter-offer.* “The Empress will pay anything for word of the healer. Lin Yue. The one with the black thread.” *Su Tang's chatter stops dead.*",
        restHours: 20,
        choices: [
          {
            label: "Let Su Tang answer for herself.",
            outcome:
              "“Not for sale.” Four words, flat as a blade. “The tea's on me.” She leaves him sitting there. In the next booth Qingcheng closes her book with a soft, satisfied snap.",
            aAff: 2,
            bAff: 4,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Signal Qingcheng to take over.",
            outcome:
              "Qingcheng slides into the booth, reprices the whole conversation in three sentences and leaves the officer owing her a favour. Su Tang watches every move, white-faced, and does not thank either of you until much later.",
            aAff: 3,
            bAff: -1,
          },
          {
            label: "Sell him a false Lin Yue: a trail to nowhere.",
            outcome:
              "Su Tang's eyes light. She sells him an entire fake life, a sickbed in a southern town, a coughing girl who doesn't exist, and charges him for the medicine. The Empress's agents will chase it for a season. The purse is very heavy.",
            aAff: 4,
            bAff: 4,
            demon: 1,
            stones: 300,
            req: { flag: "pa_qs_lie" },
          },
          {
            label: "[Soul Transformation] Let your soul stand at his shoulder.",
            outcome:
              "Your soul slips half out of your body and stands at the officer's shoulder, a pale shape only he and Qingcheng can see, and the counter-offer goes back into his sleeve unread. Su Tang sees only a Phoenix Guard turning grey. “Between you and me, sir, you look like you've seen a ghost.” In the next booth Qingcheng turns a page. “My lord,” she murmurs to no one visible, “you were not enrolled in this examination,” and she is smiling.",
            aAff: 2,
            bAff: 3,
            req: { realmIndex: 7 },
          },
        ],
      },
      {
        title: "Unpriced",
        hook: "The examination is over. Qingcheng has a verdict and a gift; Su Tang has a question she has been too frightened to ask.",
        scene:
          "*Qingcheng opens her phoenix ledger to a fresh page and writes in her flawless court hand: ‘Su Tang, senior broker.’* “You may now set your own prices. Including mine.” *Su Tang stares at the page.* “Lady Gu. What's the one thing you never sold? Everyone's got one. Lin Yue's mine.” *Qingcheng's brush pauses. She looks at you over the ledger and does not answer, which is an answer.* “Lesson two,” *she says at last, softly.* “When you find your one thing, guard it with every other secret you own.”",
        restHours: 24,
        choices: [
          {
            label: "“You're both unpriced, as far as I'm concerned.”",
            outcome:
              "Qingcheng laughs, the real laugh, the one she hides behind ledgers. Su Tang turns pink and starts talking about tea prices very fast.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "Give Su Tang a seat on the Shadow Hall council.",
            outcome:
              "Su Tang sits in it as if it might bite. Qingcheng pours her a cup of the expensive tea, the kind she keeps for clients she respects, and Su Tang, who prices everything in cups of tea, cannot speak at all.",
            aTrust: 2,
            bAff: 4,
            bTrust: 3,
          },
          {
            label: "“Now sell the Empress what we want her to know.”",
            outcome:
              "Teacher and student look at each other, then at you, with exactly the same smile. By the end of the month the Phoenix Guard is paying Cloudpeak for news Cloudpeak wrote.",
            aAff: 4,
            bAff: 2,
            demon: 2,
            stones: 250,
            req: { alignment: ["villain", "demon"] },
          },
        ],
      },
    ],
    epilogue:
      "Su Tang keeps her own ledger now, in a hand that is beginning to look like Qingcheng's. On the first page, unpriced, is one name; on the second, in smaller letters, two more.",
  },

  // =====================================================================================
  // MING YUE ♥ LIU QING: lovers, tested by the truth
  // =====================================================================================
  {
    id: "pa_no_sour_notes",
    a: "mingyue",
    b: "liuqing",
    title: "A Song With No Sour Notes",
    summary: "Ming Yue hears every lie as a sour note, and Liu Qing lies for a living. Love is going to need perfect pitch.",
    kind: "lovers",
    minChapter: 5,
    minAffection: 55,
    // They have not spoken since the dock until Ming Yue's own story brings them back together.
    flag: "bond_mingyue_complete",
    steps: [
      {
        title: "A Sour Note at Breakfast",
        hook: "Ming Yue hears falsehood as dissonance, and Liu Qing lies for a living. This morning Liu Qing said she had slept well, and Ming Yue put down her chopsticks and left the table.",
        scene:
          "*You find Ming Yue in the rooftop pavilion with her pipa in her lap, not playing it.* “She said she slept well, darling. It rang like a cracked bell.” *Liu Qing climbs up behind you, robe thrown on, a soft hum at the end of her breath.* “Shall we say I slept... adequately? I was reading reports. It's a small lie, my heart, the kind people tell to be kind.” *Ming Yue's fingers flinch on the strings as though the words were pins.* “Every one of them is small. There are just so many.” *Liu Qing's smile slips, and for once she has no question to answer with.*",
        choices: [
          {
            label: "“No small lies between you. Only to the world.”",
            outcome:
              "Liu Qing hums, considering the terms like a contract. “No lies to her. Lies to everyone else. Shall we say... agreed?” The pipa is silent: true. Ming Yue lets out a breath and picks up her chopsticks again, so to speak.",
            aAff: 3,
            bAff: 2,
          },
          {
            label: "“Ming Yue, learn to stop listening.”",
            outcome:
              "“I can't, darling. It's like asking you to stop seeing colours.” She tries anyway, for Liu Qing, and spends a miserable morning with her fingers in her ears. Liu Qing watches her with an expression you've never seen on her: guilt.",
            aAff: -1,
            bAff: 3,
            bTrust: 2,
          },
          {
            label: "“Liu Qing, let her hear your whole day.”",
            outcome:
              "“Patron,” Liu Qing murmurs, “you have a cruel streak. Mm. Very well.” She holds out her hand to Ming Yue, palm up, like an invitation to a dance she expects to lose.",
            aAff: 3,
            bAff: 1,
            bTrust: 2,
          },
        ],
      },
      {
        title: "The Broker's Day",
        hook: "Ming Yue follows Liu Qing through a full day of brokering at Jade Metropolis Harbour, sitting in the corner of every room with her pipa. You come along as the patron who pays for the tea.",
        scene:
          "*Seven meetings by noon: a guildmaster, a smuggler, a magistrate's wife, an Upper Tribunal clerk pretending to be a silk buyer.* *Liu Qing lies to all of them, beautifully, and Ming Yue's strings answer each lie with a faint, unhappy buzz that only she and you can hear.* *By the eighth meeting Ming Yue is pale; by the ninth she has begun, very softly, to play along: a sour chord when the clerk lies, a sweet one when he slips into truth.* *Liu Qing's eyes flick to her and back, reading her like a ledger, and the clerk leaves having sold far more than he meant to.* *In the empty room Liu Qing laughs, astonished.* “My heart. We could own this city.”",
        restHours: 20,
        choices: [
          {
            label: "“Use her ear. A broker with a lie-bell is priceless.”",
            outcome:
              "The purse from the clerk alone is staggering. Ming Yue plays for three more meetings because Liu Qing asks so prettily. On the boat home she says, quite lightly, “I'm not an instrument, darling,” and Liu Qing doesn't hear the warning in it. You do.",
            aAff: -2,
            bAff: 4,
            demon: 1,
            stones: 300,
            setFlag: "pa_ml_bell",
          },
          {
            label: "“Her ear isn't for sale. Not even to you.”",
            outcome:
              "Liu Qing looks at you, then at Ming Yue, and closes her ledger. “No. Of course not.” The pipa stays quiet: true. Ming Yue leans her head on Liu Qing's shoulder for the whole boat ride home.",
            aAff: 4,
            aTrust: 2,
            bAff: 1,
            righteous: 1,
          },
          {
            label: "“Let Ming Yue decide what she plays.”",
            outcome:
              "Ming Yue decides: she'll play for clerks and smugglers sometimes, if she likes them least. “But not for you, Qing-jie. You, I just want to hear.” Liu Qing has to look out of the window for a while.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "[Renown] Take the tenth meeting yourself, by name.",
            outcome:
              "The tenth guildmaster knows your face from the ballads and offers honest terms before anyone at the table has told a single lie, and for one whole meeting Ming Yue's strings are silent. “Darling,” she breathes afterwards, “that's the first quiet hour I've had all day.” Liu Qing taps her ledger, rueful. “Shall we say... a dangerous precedent, patron? If honesty pays this well, I'm out of a trade.” She is smiling at Ming Yue as she says it.",
            aAff: 4,
            bAff: 2,
            req: { minRenown: 40 },
          },
        ],
      },
      {
        title: "The Anonymous Patron",
        hook: "Four years ago Ming Yue and Liu Qing bought their way off Madam Rong's boat together, or so Ming Yue has always believed. The sums never added up. Tonight, in front of you, she finally asks where the rest of the money came from.",
        scene:
          "*Lamplight, plum wine, and Ming Yue's pipa between them on the table like a third guest.* “Who really paid my contract, Qing-jie?” *Liu Qing pours, unhurried.* “Our savings. Shall we say two very thrifty girls with…” *A string snaps by itself, a sound like a slap.* *Silence; Liu Qing looks at the curling string, and something in her face that has been held up for four years quietly comes down.* “Me. With five years of blackmail money. I never told you because then you'd have owed me, and I didn't want you to stay because you owed me.” *Ming Yue doesn't move. The broken string trembles.*",
        restHours: 36,
        req: { minAffection: 60 },
        choices: [
          {
            label: "Leave them the lamp and the silence.",
            outcome:
              "You close the door softly. Much later you hear the pipa again, restrung, playing the old river song, and two voices singing it, one of them badly and both of them laughing.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "“Ming Yue. Does it ring true?”",
            outcome:
              "“It's the truest thing I've ever heard,” Ming Yue whispers. “It's in tune with every song I ever wrote her.” She reaches across the table and takes the broker's ink-stained hand, and Liu Qing, who answers everything with a question, has nothing to ask.",
            aAff: 3,
            bAff: 3,
            aTrust: 3,
            bTrust: 3,
            romance: "deepen",
          },
          {
            label: "“Now you know what her ear is worth, Liu Qing.”",
            outcome:
              "Liu Qing flinches as if struck. Ming Yue looks from you to her, slowly. “Was I another investment, then? Four years of one?” The pipa doesn't answer, because Liu Qing doesn't. Ming Yue takes it and goes, and does not come back that night.",
            aAff: -2,
            bAff: -3,
            demon: 1,
            romance: "break",
            req: { flag: "pa_ml_bell" },
            setFlag: "pa_ml_broken",
          },
        ],
      },
      {
        title: "Perfect Pitch",
        hook: "Ming Yue has restrung her pipa. She has asked Liu Qing for one evening with no lies at all, not even kind ones, and has asked you to be there to keep score.",
        scene:
          "*The music room smells of fresh silk string and sandalwood; Ming Yue plays something slow and low, and every time Liu Qing speaks, the pipa answers.* “I'm afraid of you,” *Liu Qing says,* and the chord is sweet. “I've wanted you since the boats.” *Sweet.* “I am going to take this robe off now, and so are you, and so is the patron, if he knows what's good for him.” *A chord so sweet that Ming Yue laughs out loud and misses the next note entirely.* *She sets the pipa down with exaggerated care and rises.* “Darling, I think the instrument has heard enough.”",
        restHours: 24,
        choices: [
          {
            label: "Stay. Keep score, as promised.",
            outcome:
              "You keep count as far as the third sash. Then Liu Qing, true to the evening's rule, says the truest thing yet: “Not him. Not tonight. Tonight I want her to myself, and I want him to mind.” The chord is so sweet that Ming Yue laughs and kisses your hand at the door. You do mind. It rings true, and they hear it.",
            aAff: 5,
            bAff: 5,
            romance: "deepen",
            req: { notFlag: "pa_ml_broken" },
          },
          {
            label: "Kiss Ming Yue's brow and leave them to it.",
            outcome:
              "“Patron, you're terrible at business,” Liu Qing calls after you, and it rings perfectly true, and perfectly fond. In the morning they come to breakfast together, and nobody says they slept well, because nobody did.",
            aAff: 3,
            bAff: 3,
            aTrust: 3,
            bTrust: 3,
            romance: "deepen",
            req: { notFlag: "pa_ml_broken" },
          },
          {
            label: "“Then begin again. From the first song.”",
            outcome:
              "Ming Yue picks up the pipa again and plays the first thing Liu Qing ever taught her on the boats, the clumsy children's tune. Liu Qing sings it, word-perfect, and doesn't lie once. Whatever broke between them, it has started to grow back around that.",
            aAff: 3,
            bAff: 3,
            romance: "spark",
          },
        ],
      },
    ],
    epilogue:
      "Liu Qing still lies to the whole Nine Provinces, for profit and pleasure. In one room on Cloudpeak she has never told a single one, and the pipa there plays only sweet chords.",
  },

  // =====================================================================================
  // ZHAO LINYU ✕ PRINCESS FENG ZHI: rival queens of one city
  // =====================================================================================
  {
    id: "pa_two_queens_one_harbour",
    a: "zhaolinyu",
    b: "fengzhi",
    title: "Two Queens, One Harbour",
    summary: "Nine junks full of impossible luck dock at Jade Metropolis. The heiress wants to buy them, the princess wants to tax them, and Fang Yi is back.",
    kind: "rivals",
    minChapter: 5,
    minAffection: 45,
    steps: [
      {
        title: "Nine Junks of Salt",
        hook: "Nine junks have docked at Jade Metropolis Harbour under a merchant flag nobody knows, and every crate is worth ten times its manifest. Zhao Linyu wants to buy the fleet; Feng Zhi wants to tax it; both have come to Cloudpeak to make you choose.",
        scene:
          "*They arrive within the same hour and are seated, by Su Tang's mischief, at the same tea table.* *Zhao Linyu clicks an abacus bead.* “Nine junks, manifested as salt. Actual contents: three heaven-grade cauldrons and a dragon-bone screen. Noted. I'll buy them before lunch.” *Feng Zhi taps her jade seal against her lips.* “We are drafting a tariff on goods that appear by accident. Whatever you buy, you will pay Us half.” “Half of nothing, Highness, once I buy it at a loss.” *Through Fate Sight every crate glitters with borrowed gold, and every thread leads back to one young master whom Heaven has plainly re-inked for another scene, whatever you made of him in the Metropolis.*",
        choices: [
          {
            label: "“It's Fang Yi's luck. Nobody touch it yet.”",
            outcome:
              "Both women go still, then look at the fleet, then at each other, with dawning and identical greed. “Let it ripen,” Linyu says softly. “It is decreed,” says Feng Zhi, not joking at all.",
            aAff: 2,
            bAff: 2,
            demon: 1,
            setFlag: "pa_zf_farm",
          },
          {
            label: "“Linyu buys, Feng Zhi taxes. Both lose a little.”",
            outcome:
              "“A compromise,” Feng Zhi says, as though naming a disease. “Noted,” says Linyu, as though catching one. Both of them accept, and both of them spend the afternoon recalculating to make sure they lost less than the other.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "“Her Highness's harbour. Her Highness's law.”",
            outcome:
              "Feng Zhi inclines her head with royal satisfaction. Linyu clicks her abacus once, very loudly, and writes your name in a column you suspect is titled ‘Later’.",
            aAff: -2,
            bAff: 4,
          },
          {
            label: "“Linyu's coin moves faster than law.”",
            outcome:
              "Linyu has the fleet bought before the princess has finished her tea. Feng Zhi sets her cup down very gently. “We shall remember this, Sovereign.” She will; she has an excellent memory.",
            aAff: 4,
            bAff: -2,
          },
        ],
      },
      {
        title: "The Same Letter Twice",
        hook: "Fang Yi is back in a fine new robe, and the Script has lent his heavenly eye its gold again. He has visited both women in secret with the same offer: help him ruin the other, and he will share the windfall.",
        scene:
          "*Zhao Linyu lays his letter on the table. A heartbeat later Feng Zhi lays down hers.* *They are identical to the brushstroke, except for the name at the top.* *The two women look at each other across the table, and neither reaches for her cup.* “He paid me the same compliment,” Linyu says. “About my eyes.” “About Our eyes,” Feng Zhi agrees, icily. “He has... a template.” *For the first time since you have known them they are on the same side of something, and both look faintly sick about it.*",
        restHours: 20,
        choices: [
          {
            label: "“Answer him together. One letter, both names.”",
            outcome:
              "They draft it side by side, arguing over every character. The result is so polite and so lethal that Su Tang, reading it over their shoulders, has to sit down. Fang Yi's reply comes back with a tremor in the brushwork.",
            aAff: 3,
            bAff: 3,
            righteous: 1,
          },
          {
            label: "“Say yes. Both of you. Let him overreach.”",
            outcome:
              "Two queens, two betrayals, one trap. Fang Yi borrows against both offers at once, as the Script says a lucky boy should, and stakes everything on a harbour he thinks is about to belong to him.",
            aAff: 4,
            bAff: 4,
            demon: 2,
            setFlag: "pa_zf_trap",
            req: { flag: "pa_zf_farm" },
          },
          {
            label: "“Expose him at the Moon-Pearl Hall. Publicly.”",
            outcome:
              "Both letters are read aloud before the whole guild assembly. The hall laughs; Fang Yi flees; and his fleet's credit begins, slowly, to wobble. The two queens accept the applause together and stand exactly one pace apart.",
            aAff: 2,
            bAff: 2,
            righteous: 2,
          },
        ],
      },
      {
        title: "The Harbour Wager",
        hook: "To break Fang Yi's fleet the two queens need the harbour's whole float of credit for one night: the Golden Vault's gold and the Princess's customs seals, staked together. Cloudpeak must put up the collateral.",
        scene:
          "*Midnight in the harbour customs house; lanterns, ledgers, and the smell of tar and sea.* *Linyu's abacus clatters like rain; Feng Zhi stamps seal after seal, and neither has spoken to the other in an hour except in numbers.* *At the third bell the fleet's luck turns: Fang Yi's crates, bought on credit that has just evaporated, are suddenly worth exactly what their manifests say, which is salt.* *Linyu reaches for the last seal without looking, and Feng Zhi puts it into her hand.* *Both of them freeze, as if they had touched a hot stove.* “...Noted,” says Linyu. “It is decreed,” says Feng Zhi, and almost smiles.",
        restHours: 36,
        req: { stones: 1500 },
        choices: [
          {
            label: "Leave Fang Yi solvent. Ruined men don't bid again.",
            outcome:
              "You return just enough of his credit to keep him in business. “A vein worth mining,” Linyu murmurs, approving. Feng Zhi says nothing, but she writes his name on a list of things that will be taxed for a very long time.",
            aAff: 3,
            bAff: 2,
            demon: 1,
            stones: 300,
          },
          {
            label: "Break him completely.",
            outcome:
              "By dawn Fang Yi owns a robe, a heavenly eye and nine junks of salt. Feng Zhi watches the sun rise over the harbour with the expression of a cat who has been given the whole fishmarket. Linyu counts the profits twice, to be sure.",
            aAff: 2,
            bAff: 4,
            demon: 3,
            stones: 300,
          },
          {
            label: "Give the salt to the harbour poor.",
            outcome:
              "Nine junks of salt go to the fishing quarter, where salt is worth more than cauldrons. The city cheers the Princess's name and the Golden Vault's, in that order, and both of them pretend to mind about the order.",
            aAff: 1,
            bAff: 3,
            righteous: 3,
          },
          {
            label: "Harvest his luck as it snaps free.",
            outcome:
              "When Fang Yi's fortune breaks, it breaks like a dam, and you are standing downstream. Gold light pours through the customs house; the two queens feel it on their skin and turn to look at you, and neither of them looks away until the light has gone.",
            aAff: 4,
            bAff: 4,
            demon: 3,
            stones: 300,
            req: { flag: "pa_zf_trap" },
          },
        ],
      },
      {
        title: "Who Pays the Bill",
        hook: "The two queens of the Metropolis have agreed to dine together, in public, for the first time. The whole city is watching to see who pays.",
        scene:
          "*The private room above the Moon-Pearl Hall is gilded, quiet and extremely tense.* *Feng Zhi orders the wine; Linyu orders the food; both order dessert and pretend not to have.* *When the bill comes, two hands reach for it at once and stop an inch apart.* “We are the city,” Feng Zhi says, in her plain voice, the one without the royal ‘We’. “I own the gold, you own the walls,” Linyu says, “and he…” *she nods at you* “…owns both of us, apparently. So. Who's paying?” *They both look at you.*",
        restHours: 20,
        choices: [
          {
            label: "Pay the bill yourself.",
            outcome:
              "Both of them are outraged at being out-courtesied, and both of them stay for another pot of wine to discuss how outrageous it was. The city gossips that the Sovereign of Cloudpeak has bought the Metropolis for the price of a dinner.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "“Split it. To the last copper.”",
            outcome:
              "Linyu is delighted; she divides it on the abacus to the third decimal. Feng Zhi decrees the division legal and binding. It is, by a margin of one copper, the most generous thing either of them has ever done for a rival.",
            aAff: 4,
            bAff: 2,
          },
          {
            label: "“Linyu pays. Her Highness owes her one.”",
            outcome:
              "A debt between them: small, unpayable on purpose. Feng Zhi taps her seal against her lips and smiles. “Then We shall have to dine again.” Linyu writes it in her ledger under ‘Receivables’, and underlines it.",
            aAff: 1,
            bAff: 1,
            aTrust: 2,
            bTrust: 2,
          },
          {
            label: "[Renown] Let the house refuse to take anyone's money.",
            outcome:
              "The proprietor bows to the floor and will not take a copper from the Sovereign of Cloudpeak's table: the honour, he swears, will fill his rooms for a year. Both queens are outraged. “A debt to a restaurateur,” Linyu says faintly. “Noted. Unacceptable.” Feng Zhi taps her seal against her lips. “Then We shall simply have to dine here again until it is paid.”",
            aAff: 3,
            bAff: 3,
            req: { minRenown: 40 },
          },
        ],
      },
    ],
    epilogue:
      "The two queens of Jade Metropolis still fight over every tariff and every seat at your table. Once a month they dine together and argue about the bill, and the city has stopped asking which of them is winning.",
  },

  // =====================================================================================
  // SHEN LIAN & YAO LING: teacher and (much older) disciple
  // =====================================================================================
  {
    id: "pa_disciple_who_outlives",
    a: "shenlian",
    b: "yaoling",
    title: "The Disciple Who Will Outlive Her",
    summary: "Yao Ling has been brewing her own leaves into longevity elixirs for her teacher. Shen Lian is furious, and very slightly moved.",
    kind: "mentor",
    minChapter: 5,
    minAffection: 50,
    steps: [
      {
        title: "Leaves in the Cauldron",
        hook: "Shen Lian came into the Nine-Tripod Alchemy Hall at dawn to find a longevity brew bubbling in her personal cauldron. Floating in it were three of Yao Ling's own leaves.",
        scene:
          "*Shen Lian holds the dripping leaves up between two fingers like evidence at a trial.* “Explain, you ridiculous fungus.” *Yao Ling sits on the cauldron's rim, bare feet swinging, chin up.* “It's a Hundred-Spring Elixir! Mm-hm! Lingzhi leaf is the key ingredient, everyone knows that.” “Leaf from a lingzhi that's dead, child. Not one that talks back.” *Yao Ling's bright voice wobbles.* “You're a hundred and forty. When I was a sprout I watched a whole village grow old and go into the ground. I'm not watching you do it.” *Shen Lian goes quite still, and for once her sharp tongue has nothing on it.*",
        choices: [
          {
            label: "“She'll live long. I'll see to her cultivation.”",
            outcome:
              "Yao Ling looks up at you with enormous, wet eyes. Shen Lian snorts. “You'll see to my cultivation, will you, little Sovereign. Ambitious.” But she pours the brew away gently, as if it were something precious, and does not throw out the leaves.",
            aAff: 3,
            aTrust: 2,
            bAff: 4,
            setFlag: "pa_sy_promise",
          },
          {
            label: "“Don't you dare spend yourself, Yao Ling.”",
            outcome:
              "“It was only three leaves, Sunlight!” “Three this week,” says Shen Lian. “How many next week?” Yao Ling doesn't answer, which is answer enough, and her teacher hugs her so suddenly that both of them look embarrassed.",
            aAff: 3,
            bAff: 2,
            righteous: 1,
          },
          {
            label: "“Drink it, Shen Lian. It's her gift.”",
            outcome:
              "Shen Lian looks at you for a long, cold moment, then tips the whole cauldron out of the window. “I'll not drink my disciple, child. Not for a hundred springs.” Yao Ling cries; you are not sure whose side she is crying on.",
            aAff: -3,
            bAff: 2,
            demon: 2,
          },
        ],
      },
      {
        title: "Two Hundred Years Too Short",
        hook: "Shen Lian hasn't spoken to Yao Ling for two days, the longest silence in eighty years. Yao Ling has been watering the same pot of moss outside the Alchemy Hall the whole time.",
        scene:
          "*The moss is drowning. Yao Ling doesn't notice.* *Shen Lian comes out at last with two cups of the worst tea on the mountain, sits on the step beside her and says nothing for a long while.* “My master was three hundred and twelve when he died, holding my hand,” *she says finally.* “I thought it was the end of the world. It wasn't. It was the beginning of mine.” *Yao Ling sniffles.* “That's a terrible thing to say to a sad person.” “I'm a terrible teacher.” *She bumps the fairy's shoulder with hers, then glances up at you.* “Ask the little Sovereign. He always looks like he's buried more people than both of us. Ridiculous, at his age.”",
        restHours: 24,
        choices: [
          {
            label: "“Then break through, Shen Lian. Add the years.”",
            outcome:
              "Shen Lian laughs, short and startled. “At my age? With my meridians?” But that night her lamp burns late in the Alchemy Hall, and in the morning there is a new formula on the wall, in her hand, titled ‘Spite’.",
            aAff: 3,
            bAff: 4,
            setFlag: "pa_sy_breakthrough",
          },
          {
            label: "“Grief is the price of loving anyone. Pay it.”",
            outcome:
              "Yao Ling is quiet for a long while. “Mm. Like rent.” “Like rent,” says Shen Lian. They sit together and drink the terrible tea, and Yao Ling finally stops watering the moss.",
            aAff: 2,
            aTrust: 3,
            bAff: 2,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Tell them you have buried a whole sect.",
            outcome:
              "You tell them very little: a mountain, a fire, every disciple you ever taught. Shen Lian's cup stops halfway to her mouth. “Child...” she begins, and stops. “No. Not a child, are you.” Yao Ling takes your hand and holds it without a word, the way she holds seedlings.",
            aAff: 4,
            aTrust: 4,
            bAff: 4,
            bTrust: 2,
            req: { minAffection: 60 },
          },
          {
            label: "[Nascent Soul] Let them feel the second self you grew.",
            outcome:
              "You let your Nascent Soul stir once behind your eyes, so both of them feel it: a small second self that will outlast your body by centuries. Yao Ling presses both palms to your chest like a gardener testing soil. “There's somebody in there, Sunlight! Mm-hm! A little you!” Shen Lian's cup stops halfway. “Insufferable child,” she says, and then, more slowly, “...but if a little Sovereign can grow one, an old woman can grow spite.”",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 6 },
          },
        ],
      },
      {
        title: "A Furnace for Teacher and Student",
        hook: "Shen Lian will attempt a dual-qi Longevity Pill, with Yao Ling across the furnace instead of a lover. It has never been done between teacher and student. Bring spirit ginseng and dew grass.",
        scene:
          "*The Nine-Tripod Alchemy Hall glows red; Shen Lian and Yao Ling sit on either side of the cauldron, palms pressed to the bronze, breathing in one rhythm.* “Slower, fungus. You breathe like a squirrel.” “You breathe like a bellows with gout!” *Six hours: their qi braids through the furnace, green and gold, and the pill begins to turn.* *In the fifth hour the Script leans in, and a crack spits along the cauldron's belly, as if Heaven would rather Shen Lian's years ended on schedule.* *Yao Ling's leaves curl toward the fire to seal it.*",
        restHours: 36,
        req: { resources: { spirit_ginseng: 6, dew_grass: 8 } },
        choices: [
          {
            label: "Seal the crack yourself. Let them finish.",
            outcome:
              "Your palm on the bronze, your qi in the crack, and the furnace holds. The pill comes out round and green-gold and smelling faintly of moss. Shen Lian swallows it, coughs, and says it tastes like a disciple's cheek.",
            aAff: 4,
            bAff: 4,
            righteous: 2,
          },
          {
            label: "Let Yao Ling seal it. Trust the student.",
            outcome:
              "She loses three leaves to the fire and does not let go. The pill finishes. Shen Lian scolds her for an hour while picking the scorched leaves out of her hair one by one, very gently.",
            aAff: 2,
            bAff: 5,
            bTrust: 3,
          },
          {
            label: "Turn Heaven's crack back on itself.",
            outcome:
              "You reach through the crack and pull: the Correction's lightning comes down the wrong way, into the furnace, and the pill drinks it. It comes out the colour of a storm. Shen Lian looks at it, then at you, and swallows it without a word.",
            aAff: 3,
            bAff: 3,
            demon: 2,
          },
          {
            label: "Guide Shen Lian's breakthrough as the pill forms.",
            outcome:
              "Her core cracks and reforms under your hand, the pill dissolving into the new one. She looks exactly the same afterwards, but through Fate Sight her thread runs on, and on, far past where it used to end. Yao Ling sees your face and bursts into tears.",
            aAff: 5,
            bAff: 3,
            req: { flag: "pa_sy_breakthrough" },
          },
        ],
      },
      {
        title: "Older Disciple, Younger Teacher",
        hook: "Shen Lian has a few more centuries to be insufferable in. She has called Yao Ling and you to the Alchemy Hall for an announcement.",
        scene:
          "*Shen Lian unrolls a scroll with tremendous ceremony: the lineage of Grandmaster Ling Su, three names long, with a fourth newly inked.* “Yao Ling. Disciple. Heir. Insufferable.” *Yao Ling stares at her name and bursts into tears and laughter at the same time, and the whole hall smells of rain-wet moss.* “When I was a sprout, nobody wrote my name anywhere. They just wrote down my price.” “Well, now you have a lineage, fungus. It's priceless. Don't sell it.” *Over the fairy's head she glances at you with a softness she would deny at swordpoint.*",
        restHours: 20,
        choices: [
          {
            label: "“Congratulations, Heir Yao.”",
            outcome:
              "Yao Ling bows so low her leaves brush the floor, then hugs her teacher, then hugs you, then hugs the cauldron. Shen Lian pretends to be mortified by all four.",
            aAff: 2,
            bAff: 4,
          },
          {
            label: "“And who inherits the teacher?”",
            outcome:
              "Shen Lian's eyes glint. “You inherit my bills, little Sovereign. And my evenings, if you're very good and keep your meridians open.” Yao Ling covers her ears and hums loudly at the cauldron.",
            aAff: 4,
            bAff: 1,
          },
          {
            label: "“Let the heir brew the next pill. Teacher watches.”",
            outcome:
              "Yao Ling brews; Shen Lian watches with her hands clasped behind her back so they will not interfere. The pill is lopsided and perfect. Shen Lian keeps it in a box and never takes it.",
            aTrust: 3,
            bAff: 2,
            bTrust: 3,
          },
          {
            label: "“I promised to see to her cultivation. Both of yours.”",
            outcome:
              "Shen Lian snorts. “So you did, little Sovereign. I remember every promise made in my hall, and I invoice for most of them.” She taps the newest name on the scroll. “Hers first. I've had my centuries.” Yao Ling, who heard every word, will not let go of either of you for some time.",
            aAff: 3,
            aTrust: 2,
            bAff: 3,
            req: { flag: "pa_sy_promise" },
          },
        ],
      },
    ],
    epilogue:
      "There are four names in Grandmaster Ling Su's lineage now, and the youngest teacher has centuries left to nag the oldest disciple. Yao Ling still slips a leaf into her teacher's tea now and then, and Shen Lian always drinks it.",
  },

  // =====================================================================================
  // XIU YIN ♥ YAO LING: lovers
  // =====================================================================================
  {
    id: "pa_hundred_and_first_word",
    a: "xiuyin",
    b: "yaoling",
    title: "The Hundred-and-First Word",
    summary: "Xiu Yin talks to everyone but Yao Ling. Yao Ling has been counting. Then the lingzhi flowers, and everyone starts telling the truth.",
    kind: "lovers",
    minChapter: 6,
    minAffection: 55,
    steps: [
      {
        title: "Counting Words",
        hook: "Yao Ling has been counting Xiu Yin's spoken words in leaves. Xiu Yin talks to Matron Xuan Ji, to Gu Wen, even to you, but around Yao Ling she says nothing at all, and the fairy has started to wilt about it.",
        scene:
          "*Yao Ling empties her apron onto your desk: a little heap of bamboo leaves, each nicked with a tiny tally mark.* “Mm-hm! Four hundred and twelve words to Matron Xuan Ji this month. Ninety to Gu Wen. Sixty-one to you, Sunlight. To me?” *She holds up a single leaf.* “‘Careful.’ Once. When I nearly fell off the trellis.” *Outside the window, faint and precise, a flute begins its dusk ‘practice’.* *Yao Ling turns toward it like a plant toward the sun and doesn't even notice she is doing it.* “Does she hate me? You can tell me. I'm three hundred. I can take it.”",
        choices: [
          {
            label: "“Listen to the flute, Yao Ling. Really listen.”",
            outcome:
              "She listens. The melody is a seed splitting, a shoot climbing, a cap unfurling in the rain: a lingzhi growing, note by note. Yao Ling goes pink to the tips of her leaves and has to sit down on the floor.",
            aAff: 2,
            bAff: 3,
            romance: "spark",
          },
          {
            label: "“Ask her yourself. With words.”",
            outcome:
              "“With words,” Yao Ling repeats, as if it were a foreign technique. She practises on the bamboo outside your window for an hour, then goes to the tower, and comes back having said ‘hello’ and fled.",
            bAff: 2,
            bTrust: 2,
          },
          {
            label: "Tell Xiu Yin she's being counted.",
            outcome:
              "Xiu Yin goes completely silent, then very red. “...She's counting wrong. I say her name every night. To the array. It doesn't… mm. It doesn't count, if she can't hear.”",
            aAff: 2,
            aTrust: 3,
          },
        ],
      },
      {
        title: "Spore Season",
        hook: "Once a century a lingzhi spirit flowers. Yao Ling has begun to glow at night and shed golden spores that make everyone nearby blurt the truth. Xiu Yin needs spirit bamboo to ring the herb terrace with a containment array before the whole sect starts confessing.",
        scene:
          "*The Mystic Herb Terrace shimmers like a lantern festival, and Yao Ling sits in the middle of it giggling helplessly, golden dust lifting from her hair with every breath.* *Su Tang walked past an hour ago and confessed to three thefts and a crush; Gu Wen has locked himself in the clinic.* *Xiu Yin plants bamboo stakes in a perfect ring, a cloth tied over her nose and mouth, measuring each angle twice.* “Don't… come closer,” *she manages, as Yao Ling drifts toward her.* *Yao Ling comes closer anyway, breathes gold onto her and laughs.* *The cloth slips, and Xiu Yin opens her mouth, and you can see her fighting it with every line of formation she has ever learned.*",
        restHours: 20,
        req: { resources: { spirit_bamboo: 10 } },
        choices: [
          {
            label: "Let the spores do their work.",
            outcome:
              "Xiu Yin says, in one breath, the longest sentence of her life: about the bamboo, the window, the margins she burns, the way Yao Ling hums to the plants, and how she has never once been able to finish a sentence near her. Yao Ling stops giggling. The spores settle on both of them like snow.",
            aAff: 3,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "Finish the array with her. Contain it properly.",
            outcome:
              "You set the last stakes together and the ring closes; the gold stays in. Xiu Yin, safe, says nothing at all. But she writes something on a bamboo leaf and hands it through the array to Yao Ling, who reads it and glows twice as bright.",
            aAff: 3,
            aTrust: 3,
            bAff: 2,
          },
          {
            label: "Step between them and breathe the spores yourself.",
            outcome:
              "You tell them, truthfully, that both of them look lovely when they're flustered, and then several more specific things, in some detail. Xiu Yin drops a stake. Yao Ling claps with delight. Nobody on the terrace forgets a word of it.",
            aAff: 2,
            bAff: 4,
            aTrust: 2,
          },
          {
            label: "[Void Tribulation] Hold every spore still in the air.",
            outcome:
              "You let your realm out like a held breath, and across the terrace every golden spore stops where it hangs, a snowfall frozen in mid-air. Yao Ling pokes one, delighted. “Sunlight, you've stopped the weather!” Xiu Yin plants the last stake in the stillness, reaches through the hanging gold for Yao Ling's hand and says, quite steadily, “...Careful,” and Yao Ling, glowing, counts it twice.",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 8 },
          },
        ],
      },
      {
        title: "A Line With No Ink",
        hook: "The flowering is over. Xiu Yin has come to you at midnight with her teacher's notebook and a request: she wants to write one sentence into the old grammar hidden in Cloudpeak's arrays, and she wants to know if she is allowed.",
        scene:
          "*Lamplight on Song Heng's notebook; Xiu Yin's finger traces a line of formation script, the strange grammar her teacher found in the world's oldest arrays.* “The Script writes in this,” *she whispers.* “Every red thread is a sentence. Hers said: ‘offers her heart to the cauldron’. It's crossed out now. But the line is still there, empty.” *Yao Ling stands in the doorway in her night-robe, a blanket around her shoulders, very quiet for once.* “I can write in it. One line, with no ink, like yours.” *Xiu Yin doesn't look at Yao Ling.* “But it would be... mm. A vow. In Heaven's own grammar. I couldn't take it back.”",
        restHours: 36,
        req: { minAffection: 60 },
        choices: [
          {
            label: "“Don't ask me. Ask her.”",
            outcome:
              "Xiu Yin turns, finally. Yao Ling crosses the room, takes the brush from her fingers and puts it back, wet and ready. “Write it,” she says. “Then teach me how to read it.”",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "“Write it. I'll stand between you and Heaven.”",
            outcome:
              "She writes it in the array beneath the Herb Terrace while you keep watch, and the sky over Cloudpeak rumbles once, like a reader turning a page and finding a word it doesn't know. Where Yao Ling's old red thread used to run, something new and faintly green has taken its place.",
            aAff: 4,
            aTrust: 3,
            bAff: 3,
            righteous: 1,
            romance: "deepen",
            setFlag: "pa_xy_written",
          },
          {
            label: "“Don't. Vows in Heaven's grammar are chains.”",
            outcome:
              "Xiu Yin closes the notebook slowly. Yao Ling pads over, sits on the desk and swings her feet. “Then say it in ours,” she says, as if it were simple. Xiu Yin looks as though she has been struck by lightning, and not unhappily.",
            aAff: -1,
            aTrust: 2,
            bAff: 1,
          },
        ],
      },
      {
        title: "Stay",
        hook: "Xiu Yin has asked Yao Ling and you to the bamboo grove at dusk. She has prepared, Yao Ling reports breathlessly, exactly one word.",
        scene:
          "*The grove is lit with tiny formation-lanterns, each burning at precisely the same height.* *Xiu Yin stands with her flute in both hands like a sword she doesn't know how to hold.* *Yao Ling stands in front of her, barefoot in the moss, holding a single bamboo leaf with no tally mark on it yet.* *Xiu Yin opens her mouth, closes it, opens it again; the lanterns flicker with her pulse.* “...Stay,” *she says.* *Yao Ling marks the leaf, tucks it behind her ear and kisses her so hard the flute falls into the moss; then both of them, flushed and laughing, turn to look at you.*",
        restHours: 24,
        choices: [
          {
            label: "Pick up the flute and play, badly, as you leave.",
            outcome:
              "Your terrible rendition of her dusk ‘practice’ follows you out of the grove, and behind you Xiu Yin laughs out loud, which nobody on Cloudpeak has heard before. The lanterns go out one by one, very precisely.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "Take the hand Yao Ling holds out to you.",
            outcome:
              "She pulls you down into the moss between them. Yao Ling names every place she kisses after a different herb; Xiu Yin corrects her, in a voice that keeps breaking, and then gives up correcting anything at all. The lanterns burn down, untended, long before anyone notices.",
            aAff: 4,
            bAff: 5,
            romance: "deepen",
          },
          {
            label: "“Your line is written. Say the rest aloud.”",
            outcome:
              "Xiu Yin takes a breath, and then says more words in one minute than in the whole of last month, every one of them to Yao Ling. Yao Ling runs out of leaves to count them on and starts using yours.",
            aAff: 3,
            aTrust: 3,
            bAff: 3,
            bTrust: 3,
            romance: "deepen",
            req: { flag: "pa_xy_written" },
          },
        ],
      },
    ],
    epilogue:
      "Yao Ling has given up counting Xiu Yin's words; there are too many now. She keeps only the first one, pressed in the margin of an array notebook, beside a line with no ink.",
  },

  // =====================================================================================
  // GU WEN ✕ SHEN LIAN: old rivals (mixed; never romantic)
  // =====================================================================================
  {
    id: "pa_two_breaths_one_furnace",
    a: "guwen",
    b: "shenlian",
    title: "Two Breaths, One Furnace",
    summary: "Gu Wen's old student is burning alive from Shen Lian's stolen formulas. Only the two people who never forgave each other can brew the cure.",
    kind: "rivals",
    minChapter: 6,
    minAffection: 50,
    steps: [
      {
        title: "Gu Wen's Worst Handwriting",
        hook: "A letter from Bamboo Sanctuary: Mu Qingyang, Gu Wen's old student, is burning from the inside. His heaven-sent cauldron has been refining Shen Lian's dual-qi formulas through one body instead of two.",
        scene:
          "*Gu Wen holds the letter out to Shen Lian across the Alchemy Hall, and his hand, which can thread a needle through a meridian, is shaking.* “Hm. Fever for nineteen days. Qi reversing at the Heart Gate. Burns along both arms, like…” “Like a furnace with only one breath in it.” *Shen Lian doesn't take the letter.* “I know what my formulas do when a greedy child brews them alone. I wrote the warning in the margin, Gu Wen. They burned the margin with the rest.” *She turns to you, eyes bright and hard.* “He's asking me to save the boy who holds my master's cauldron. Tell me why I should, little Sovereign.”",
        choices: [
          {
            label: "“Because a dying boy is a patient first.”",
            outcome:
              "Shen Lian taps one fingernail on the cauldron's rim, looking at you, then snatches the letter from Gu Wen's hand. “Hm,” she says, in a cruel imitation of him. “Fever, nineteen days. Pack your needles, you old fool.”",
            aAff: 4,
            bAff: 1,
            righteous: 3,
          },
          {
            label: "“Because you'll name your price, and he'll pay.”",
            outcome:
              "A slow, wicked smile spreads across Shen Lian's face. “Now that is a reason.” Gu Wen closes his eyes. “Whatever it is,” he says. “I'll pay it.”",
            aAff: 1,
            bAff: 4,
            setFlag: "pa_gs_price",
          },
          {
            label: "“You shouldn't. Let Heaven's favourite burn.”",
            outcome:
              "Gu Wen says, very quietly, “Then I go alone.” Shen Lian lets him reach the door before she speaks. “...Idiot. You'll kill him faster than the fever. I'm coming.”",
            aAff: -4,
            bAff: 2,
            demon: 3,
          },
        ],
      },
      {
        title: "The Price of a Formula",
        hook: "At the Sanctuary, Mu Qingyang lies in a sickroom ringed with Alliance guards, the cauldron humming beside his bed. Shen Lian looks at the cauldron, her master's cauldron, before she can make herself look at the boy.",
        scene:
          "*The Nine-Phoenix Cauldron sits on a lacquered stand, its bronze phoenixes worn smooth by her master's hands.* *Shen Lian lays her palm on it, and it rings softly, like a bell recognising a voice.* *The young man on the bed is feverish and defiant even now.* “The heavens sent it to me. I won't give it back.” “The heavens,” Shen Lian says, “are a landslide and a pack of thieving elders.” *Gu Wen takes the boy's pulse without being asked, the way he always does.* “Qingyang. She is the only person alive who can save you. Mind your tongue.”",
        restHours: 20,
        choices: [
          {
            label: "“The price: the cauldron goes home to its heir.”",
            outcome:
              "Mu Qingyang refuses, then rages, then weeps, and then agrees, because the fever agrees for him. Shen Lian does not gloat. She only rests her hand on the cauldron's rim, as you would on the shoulder of someone come home from a war.",
            aAff: 1,
            bAff: 4,
            setFlag: "pa_gs_cauldron",
          },
          {
            label: "“He keeps it. We keep a share of his luck.”",
            outcome:
              "A thread of the boy's gold, tied off to Cloudpeak, to be drawn on later; he signs without understanding. Gu Wen understands perfectly and looks at you as a physician looks at a wound he cannot close. Shen Lian shrugs. “It's not my thread.”",
            aAff: -2,
            bAff: 2,
            demon: 2,
            setFlag: "pa_gs_farm",
            req: { flag: "pa_gs_price" },
          },
          {
            label: "“No price. Save him.”",
            outcome:
              "Shen Lian gives you a long look. “Righteous little Sovereign.” Then she rolls up her sleeves. Gu Wen bows to you, deeply, the way he has bowed to no one since he left the court.",
            aAff: 4,
            bAff: -1,
            righteous: 3,
          },
          {
            label: "[Dread] Let the guards see whose physicians these are.",
            outcome:
              "The Alliance guards see your face and very carefully find reasons to stand further down the corridor; Mu Qingyang watches them go, stops arguing mid-word and holds out his wrist. Gu Wen takes the pulse. “Hm. Frightened patients make poor witnesses to their own symptoms.” Shen Lian is already rolling up her sleeves. “Frightened patients also stop talking, Gu Wen. I'll take it.”",
            aAff: -1,
            bAff: 3,
            demon: 1,
            req: { minDread: 40 },
          },
        ],
      },
      {
        title: "Two Breaths, One Furnace",
        hook: "The counter-elixir must be refined as the formulas were meant to be: two cultivators, palms to one furnace, breath matched for six hours. The only two who know how are the woman who wrote them and the man who testified against her. Bring spirit ginseng and bloodvine.",
        scene:
          "*They sit across the Nine-Phoenix Cauldron, palms to the bronze, and for the first hour neither will match the other's breath.* “You're rushing, Gu Wen.” “You're dawdling. As you did at nineteen.” *In the third hour the qi finally braids, and with it come the words they have stored for forty years.* “You told them the truth, and they burned everything.” “I told them the truth because you'd have lied for me, and I couldn't bear to be the man you lied for.” *The cauldron shudders at the break in rhythm, and both of them look up at you at the same moment.*",
        restHours: 36,
        req: { resources: { spirit_ginseng: 6, bloodvine: 4 } },
        choices: [
          {
            label: "Lay your hand on the furnace. Hold the rhythm.",
            outcome:
              "Three palms on the bronze. You breathe, slow and even, and they fall into your rhythm because it is easier than falling into each other's. The pill turns. Neither says another word for three hours, and it is the most companionable silence they have had in forty years.",
            aAff: 3,
            aTrust: 3,
            bAff: 3,
            bTrust: 3,
          },
          {
            label: "“Finish the argument. The fire can wait.”",
            outcome:
              "They finish it, shouting, palms still on the bronze. Somewhere in the fourth hour Shen Lian laughs, and Gu Wen laughs too, and the pill comes out perfect, because for once they were breathing at exactly the same speed: furious.",
            aAff: 4,
            bAff: 4,
          },
          {
            label: "“Forgive him, Shen Lian. Now, or the boy dies.”",
            outcome:
              "“Forgiven,” she says through her teeth, and it is not true yet, and both of them know it. The pill finishes. Gu Wen thanks you afterwards; Shen Lian doesn't speak to you for a week.",
            aAff: 3,
            bAff: -2,
          },
        ],
      },
      {
        title: "What Honesty Was For",
        hook: "Mu Qingyang will live. The pill is gone, the cauldron is quiet, and Gu Wen has brought a bottle of the spirit-ginseng wine they used to steal as apprentices.",
        scene:
          "*Two mismatched cups on the Alchemy Hall step, bamboo whispering below.* “Hm. Twenty years,” *Gu Wen says.* “I would testify the same way again. And I'm sorry for every day of it.” “Both of those are true. That is what makes you unbearable.” *Shen Lian drains her cup and holds it out for more.* *Gu Wen pours, then reaches for her wrist out of habit, checking her pulse, and she lets him, which she has never done.* “Your liver disagrees with that wine.” “My liver can file a complaint, Gu Wen.”",
        restHours: 20,
        choices: [
          {
            label: "Toast the cauldron's homecoming.",
            outcome:
              "Shen Lian raises her cup to the Nine-Phoenix Cauldron, now standing in Cloudpeak's Alchemy Hall. “To my master. And to an honest fool, who got it back.” Gu Wen chokes on his wine.",
            aAff: 3,
            bAff: 5,
            righteous: 1,
            req: { flag: "pa_gs_cauldron" },
          },
          {
            label: "Toast the boy's next harvest.",
            outcome:
              "Shen Lian clinks your cup; Gu Wen does not. “He was my student,” he says. “Then he'll grow well,” you reply. The wine goes sour in his mouth, and the stones Mu Qingyang's luck sends Cloudpeak that season do not.",
            aAff: -2,
            bAff: 2,
            demon: 2,
            stones: 300,
            req: { flag: "pa_gs_farm" },
          },
          {
            label: "“Rivals again tomorrow?”",
            outcome:
              "“Of course,” they say together, and glare at each other for saying it together. In the morning Gu Wen's clinic and Shen Lian's furnace are open side by side, and each sends the other the patients they are too proud to admit they can't cure.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "Leave them the bottle.",
            outcome:
              "You hear them through the wall until midnight: twenty years of gossip, grievances and pharmacology. At one point Gu Wen is laughing so hard he has to be checked for an arrhythmia.",
            aTrust: 3,
            bTrust: 3,
          },
        ],
      },
    ],
    epilogue:
      "Gu Wen and Shen Lian still disagree about everything, at length, in public. Twice a year they brew together, palms to one furnace, and the pills come out flawless.",
  },

  // =====================================================================================
  // BAI RUOXI ✕ QIN SHUANG: sparring rivals
  // =====================================================================================
  {
    id: "pa_fifteenth_duel",
    a: "ruoxi",
    b: "qinshuang",
    title: "The Fifteenth Duel",
    summary: "Fourteen duels, seven wins each, and a fifteenth on a frozen river that neither will call a draw. Now it is to be fought again, and the Script wants it to end in a tragedy.",
    kind: "rivals",
    minChapter: 6,
    minAffection: 45,
    steps: [
      {
        title: "Fourteen Duels, Seven Each",
        hook: "A challenge letter is pinned to the arena gate with a thunder-sabre: Qin Shuang demands the fifteenth duel be fought again, properly this time, to settle three years of insults about a frozen river. Bai Ruoxi wants you to judge. So does Qin Shuang. Neither will say why it has to be you.",
        scene:
          "*Ruoxi reads the letter aloud in the Celestial Martial Arena, without inflection.* “‘Fourteen bouts. Seven each. The river does not count. You fight like a frozen fish. Fifteenth again at the new moon. Bring the Sovereign. He judges. Nobody else.’” *Qin Shuang sits on the arena wall, swinging her boots.* “What? He's the only judge on this mountain who can see Heaven cheat!” “One,” Ruoxi says, “that is a compliment to him. Two: you have never once paid me a compliment.” “That doesn't count! You're not him!” *Both of them look at you, then quickly away from each other.*",
        choices: [
          {
            label: "“I'll judge. Fairly, and nothing else.”",
            outcome:
              "“Good,” says Ruoxi. “Good,” says Qin Shuang, a beat later and louder. They shake hands on it, crush each other's knuckles on purpose, and walk away flexing their fingers.",
            aAff: 3,
            bAff: 3,
            righteous: 1,
          },
          {
            label: "“Loser cleans the arena for a month.”",
            outcome:
              "Qin Shuang whoops. Ruoxi counts the arena's flagstones aloud, all three hundred and twelve of them, as if already pricing her victory. Su Tang opens a betting book within the hour.",
            aAff: 2,
            bAff: 4,
          },
          {
            label: "“Fight for something real. Name a stake.”",
            outcome:
              "“Her notebook,” says Ruoxi instantly. Qin Shuang goes white, then red. “...Fine. The first page of your new art.” They both look slightly sick at what they have just bet, and neither will take it back.",
            aAff: 4,
            bAff: 2,
            setFlag: "pa_rq_stake",
          },
        ],
      },
      {
        title: "The Bai Clan's Gift",
        hook: "Su Tang's betting book has drawn one very large wager against Bai Ruoxi. It came from Frostveil, sealed with the Bai clan crest, along with a gift for Qin Shuang.",
        scene:
          "*Qin Shuang drops the gift on Ruoxi's table hard enough to crack it: a jade slip, the first chapter of the Shattered Glacier art the Bai elders gave away.* “Some old fossil sent me this. ‘To help you defeat the traitor.’” *Ruoxi looks at the slip and does not touch it.* “My clan's art. My clan's insult. Three things: they bet against me, they paid you to win, they think you need it.” “I don't need it!” *Qin Shuang's voice cracks across the arena.* “I've never needed anyone's luck. I've been beaten by it forty-one times!” *Both of them turn to you.*",
        restHours: 20,
        choices: [
          {
            label: "“Give it to Ruoxi. It's hers.”",
            outcome:
              "Qin Shuang shoves the slip across the table. Ruoxi holds her clan's art for the first time since the snow, weighs it on two fingers like a blade, then sets it aside unread. “I have a better one now,” she says. “But thank you.” Qin Shuang nearly falls off the bench.",
            aAff: 4,
            bAff: 2,
            righteous: 2,
          },
          {
            label: "“Burn it. Neither of you fights with stolen art.”",
            outcome:
              "Qin Shuang throws it into the brazier herself, with a shout. Ruoxi watches it burn down to the last curl of ash. Then: “That was correct.” From her, it is a eulogy and a compliment at once.",
            aAff: 3,
            bAff: 4,
          },
          {
            label: "“Bet against the Bai clan. Heavily.”",
            outcome:
              "Su Tang's eyes shine as you double the elders' stake. Ruoxi almost smiles. “Then I must win.” “Then I must lose?” Qin Shuang yells. “No,” you say. “Then the elders must.”",
            aAff: 3,
            bAff: 3,
            demon: 1,
            stones: 300,
          },
        ],
      },
      {
        title: "Thunder Against Frost",
        hook: "New moon. Half the sect lines the arena walls. Fate Sight shows a gold thread from Frostveil reaching for the ring: the Script wants a ‘tragic accident’ this time, and does not care which of them it falls on.",
        scene:
          "*Thunder-sabre and glacier glaive meet in the centre of the ring, and the first exchange throws frost and sparks over the front rows.* *Qin Shuang counts aloud; Ruoxi counts silently; their tallies match to the strike.* *At the forty-third exchange you see it: a hairline crack opening in the flagstone beneath Ruoxi's lead foot, the kind of crack that kills a duellist with a sabre already swinging.* *Qin Shuang sees it too, one breath early, the way you taught her.* *She has a fraction of a heartbeat to choose: pull the strike, or win.*",
        restHours: 48,
        choices: [
          {
            label: "Say nothing. Let her choose.",
            outcome:
              "She pulls the strike and throws herself sideways, taking Ruoxi down with her, and the flagstone shatters where Ruoxi's foot had been. They lie in the rubble, tangled and gasping. “Draw,” you call. Neither argues, which is a first.",
            aAff: 4,
            bAff: 5,
            righteous: 2,
            setFlag: "pa_rq_draw",
          },
          {
            label: "Halt the duel and break the stone yourself.",
            outcome:
              "You step into the ring and grind the cracked flagstone to powder under your heel. Both of them round on you, furious. “That doesn't count!” “Agreed,” says Ruoxi. Then they see the crack's edges, and go quiet.",
            aAff: 2,
            aTrust: 3,
            bAff: 2,
            bTrust: 3,
          },
          {
            label: "Snap the elder's gold thread through the stone.",
            outcome:
              "You reach through the crack and pull the borrowed thread out by its root. Somewhere in Frostveil an elder who bet on tragedy falls ill. The stone closes; the duel goes on, clean, and Ruoxi wins it by a single strike.",
            aAff: 4,
            bAff: 3,
            demon: 2,
          },
          {
            label: "Call out the stakes. Let them fight on.",
            outcome:
              "They hear you, both of them, and both step over the crack as if it weren't there. Qin Shuang wins by a hair on the hundredth exchange. Without a word, Ruoxi takes the first page of her new art from her sleeve and hands it over.",
            aAff: 3,
            bAff: 5,
            req: { flag: "pa_rq_stake" },
          },
        ],
      },
      {
        title: "The Score Kept",
        hook: "Whatever the arena said, the two of them have spent the evening in the infirmary on neighbouring cots, comparing bruises. They have sent for you to settle the official tally.",
        scene:
          "*Qin Shuang has her battered notebook open on her knees and a pencil behind her ear.* “Fifteen. Seven, seven, and... that one. Write it down, judge.” *Ruoxi, on the next cot, a bandage over one eye, turns her head on the pillow to look at her with the other.* “Write: ‘Qin Shuang. Best opponent.’” *The pencil falls out of Qin Shuang's hand.* “...That's a compliment.” “It is a fact. Compliments are for people I dislike.” *Qin Shuang goes red to the ears and silent, which is the rarest thing on Cloudpeak.*",
        restHours: 20,
        choices: [
          {
            label: "Write ‘Draw’, and ‘sisters-in-arms’ beneath it.",
            outcome:
              "Qin Shuang reads it twice, then snaps the notebook shut. “That doesn't… fine. That counts.” Ruoxi turns her face to the wall, but you see her mouth move: counting something that isn't duels.",
            aAff: 3,
            aTrust: 2,
            bAff: 3,
            bTrust: 2,
          },
          {
            label: "“Sixteenth duel. Same judge.”",
            outcome:
              "“Again!” Qin Shuang shouts, and winces at her ribs. “Again,” says Ruoxi, much quieter, and holds out her hand across the gap between the cots. Qin Shuang takes it and doesn't let go until the physician throws you all out.",
            aAff: 4,
            bAff: 4,
            req: { flag: "pa_rq_draw" },
          },
          {
            label: "“The fifteenth goes to Qin Shuang. Rules are rules.”",
            outcome:
              "Qin Shuang crows so loudly that the physician comes running. Ruoxi accepts the verdict with a curt nod. “Eight to seven. Noted. The sixteenth will be short.” It sounds like a threat, and like a promise.",
            aAff: 1,
            bAff: 4,
          },
          {
            label: "[Renown] Enter the tally in Cloudpeak's annals, sealed.",
            outcome:
              "You copy the whole tally into Cloudpeak's annals under your own seal, and Ruoxi observes that anything in the Sovereign's annals will be read in every province for a thousand years. Qin Shuang goes pale. “Everyone? Even the river?” “Everyone,” says Ruoxi, “will read that you were my best opponent.” Qin Shuang hides her face in the notebook and does not come out for some time.",
            aAff: 3,
            bAff: 3,
            req: { minRenown: 40 },
          },
        ],
      },
    ],
    epilogue:
      "The tally in Qin Shuang's notebook is still close and still in dispute. On the inside cover, in Bai Ruoxi's blunt hand, two words that are not a compliment: ‘Best opponent.’",
  },

  // =====================================================================================
  // BAI ZHAN ✕ YAN FEIYAN: enemies over a dead brother
  // =====================================================================================
  {
    id: "pa_bai_ke_letter",
    a: "baizhan",
    b: "yanfeiyan",
    title: "The Rest of Bai Ke's Letter",
    summary: "Bai Zhan knows every line of his brother's last letter now. The marshal who signed the ration list has never heard it, and Bai Zhan wants him to.",
    kind: "enemies",
    minChapter: 7,
    minAffection: 55,
    // After you first read him the letter (his third bond scene) and he faced the marshal over the ration list (t09).
    afterScenes: ["baizhan_m3", "baizhan_t09"],
    steps: [
      {
        title: "The Second Line",
        hook: "Bai Zhan can read his brother's last letter himself now, slowly, with a finger under each character. Tonight he wants it read aloud once more, with Yan Feiyan in the room, and he wants the voice to be yours.",
        scene:
          "*Bai Zhan sets the letter on the table like a spearhead, and Yan Feiyan, summoned without explanation, stands to attention out of habit.* “Road's long, Captain,” *Bai Zhan says to you, not looking at the marshal.* “I know it by heart. He doesn't. Read it to him. My voice won't hold for this one.” *The first line, in a boy's careful hand: ‘Big brother, the food's late again. The Marshal says we'll eat tomorrow.’* *Yan Feiyan's jaw tightens. He doesn't sit.* *You unfold the rest.*",
        choices: [
          {
            label: "Read every line aloud, exactly as written.",
            outcome:
              "Bai Ke asked to be put at the bottom of the list himself, so the sick could eat first. The last line asks his brother to thank the Marshal, ‘who always eats last, if he eats at all.’ Yan Feiyan sits down at last, hard, as if his legs have been cut.",
            aAff: 2,
            aTrust: 4,
            bAff: 1,
            bTrust: 2,
            setFlag: "pa_by_read",
          },
          {
            label: "Read it silently first. Choose what to say.",
            outcome:
              "You read it, fold it, and tell them a gentler version, without the line about the marshal. Bai Zhan, who knows every word, looks at you hard and says nothing. Yan Feiyan watches your face and knows exactly what you've left out.",
            aAff: -1,
            bAff: 2,
          },
          {
            label: "Hand it to Yan Feiyan. “You read it.”",
            outcome:
              "The marshal reads it in his parade-ground voice, and the voice breaks on the third line and does not recover. Bai Zhan listens to the end with his eyes shut and his hand white on his spear.",
            aAff: -1,
            bAff: 3,
            bTrust: 2,
            setFlag: "pa_by_read",
          },
        ],
      },
      {
        title: "Rations for One",
        hook: "Since the letter, Yan Feiyan has been giving away every meal he's handed. On the fourth day he collapsed in the barracks yard, and it was Bai Zhan who carried him to the sect clinic.",
        scene:
          "*Bai Zhan sits beside the clinic cot with his spear across his knees, watching the marshal breathe.* “He'd starve himself to square it. Like that pays anyone.” *Yan Feiyan opens one eye.* “How many?” “What?” “How many have eaten. Before me.” *Bai Zhan stares at him, then laughs, short and ugly and wet.* “All of them. Every one of your eight hundred. Eat your damn porridge, Marshal.”",
        restHours: 24,
        choices: [
          {
            label: "Bring three bowls. Eat with them.",
            outcome:
              "Three men and three bowls of Spirit Kitchen porridge, in silence. Yan Feiyan eats only after both of you have started. Bai Zhan notices, and pushes his own bowl an inch closer to the marshal, and says nothing.",
            aAff: 3,
            bAff: 3,
            righteous: 1,
          },
          {
            label: "“Feed him yourself, Bai Zhan. Spoon and all.”",
            outcome:
              "Bai Zhan glares at you, then does it, grimly, spoonful by spoonful, like a man feeding a horse he hates. Yan Feiyan, mortified, eats every bite. Neither of them ever mentions it again.",
            aAff: 2,
            aTrust: 3,
            bAff: 2,
            bTrust: 3,
          },
          {
            label: "“Let him starve if he wants. It's his debt.”",
            outcome:
              "Bai Zhan stands so fast the stool falls over. “It's not his debt to pay, and it's not yours to call in, Captain.” He sets the bowl in the marshal's hands himself and walks out without looking at you.",
            aAff: -2,
            bAff: -2,
            demon: 2,
          },
        ],
      },
      {
        title: "Spear and Sabre at Dawn",
        hook: "Bai Zhan has asked for a duel in the open, before both their men: not to kill, he says, but because some things only a spear can say. Fate Sight shows the Correction circling the ring, hungry for an ‘accident’.",
        scene:
          "*Dawn on the Celestial Martial Arena; eight hundred veterans on one side, Cloudpeak's caravan guards on the other, all silent.* *Bai Zhan's gilded spear and Yan Feiyan's broad sabre meet, and the sound rolls over the mountain like a temple bell.* *Bai Zhan fights like a road: patient, relentless, always coming.* *Yan Feiyan fights like a gate: he does not give one step.* *At the hundredth exchange the spear's reforged haft groans, and Fate Sight shows the Script's thread pulling taut: a ‘lucky’ snap that would put the broken point through the marshal's throat.*",
        restHours: 36,
        choices: [
          {
            label: "Catch the spearhead between two fingers.",
            outcome:
              "The haft snaps; the point stops a finger's width from Yan Feiyan's throat, pinched in your hand. Eight hundred veterans breathe out at once. Bai Zhan looks at the point, then at the marshal, and drops the broken haft. “Enough said,” he says.",
            aAff: 4,
            bAff: 4,
            righteous: 2,
          },
          {
            label: "Let the haft break. Trust the marshal's guard.",
            outcome:
              "Yan Feiyan turns the point with his bare forearm and bleeds all over the flagstones, and laughs, a hoarse parade-ground bark. “Noted, carry on.” Bai Zhan, despite himself, laughs too.",
            aAff: 2,
            bAff: 3,
          },
          {
            label: "Call out Bai Ke's name.",
            outcome:
              "Both men stop dead, mid-strike, as if the boy himself had walked into the ring. The Correction's moment passes, unused. Bai Zhan lowers his spear first. Yan Feiyan salutes him, and holds it until Bai Zhan returns it.",
            aAff: 5,
            bAff: 5,
            req: { flag: "pa_by_read" },
          },
          {
            label: "Harvest the Correction's thread as it snaps.",
            outcome:
              "You let the Script pull and take the thread from its hand at the last instant: the haft cracks harmlessly, and the borrowed fortune pours into Cloudpeak instead. Neither soldier knows what you did. Both of them feel lucky for a week.",
            aAff: 2,
            bAff: 2,
            demon: 3,
            stones: 250,
            req: { alignment: ["demon", "villain"] },
          },
        ],
      },
      {
        title: "Iron Gate Wine",
        hook: "Yan Feiyan has opened a wine jar he says he has been saving since the Iron Gate. He has asked Bai Zhan, and you, to the brazier in the legion's camp.",
        scene:
          "*Night, the Iron Legion's camp below Cloudpeak, a single brazier and a jar of wine older than Bai Ke would be.* *The marshal pours three cups and counts them twice.* “I don't ask forgiveness, Bai Zhan. I put the sick at the bottom of the list. I'd do it again to save eight hundred.” *Bai Zhan turns his cup in his scarred fingers.* “I know. Bai Ke knew. He put himself there.” *The fire pops. Neither man looks up from it.* “Road's long, Marshal. Doesn't mean we walk it as friends.” *He hasn't drunk yet; he is waiting, you realise, to hear what you'll say.*",
        restHours: 24,
        req: { minAffection: 65 },
        choices: [
          {
            label: "“Then walk it as brothers. I'll swear with you.”",
            outcome:
              "Three cups, three names, and a fourth spoken into the fire. Bai Zhan drinks first. Yan Feiyan drinks last, as he always does, and for once nobody minds.",
            aAff: 5,
            bAff: 5,
            righteous: 2,
          },
          {
            label: "“Enemies who guard each other's backs. Enough.”",
            outcome:
              "Bai Zhan nods first and speaks second, as he always does. “Enough.” They drink. In the months after, nobody on Cloudpeak ever sees them agree on anything, or sees either of them let anyone else near the other's blind side.",
            aAff: 2,
            aTrust: 3,
            bAff: 2,
            bTrust: 3,
          },
          {
            label: "Pour the third cup into the fire for Bai Ke.",
            outcome:
              "The brazier hisses and flares. Yan Feiyan stands and salutes the flame; after a moment Bai Zhan stands beside him and does the same. They sit down again a little closer together than before.",
            aAff: 4,
            bAff: 3,
          },
          {
            label: "[Renown] Tell them of the stone rising at the Iron Gate.",
            outcome:
              "No court would raise a stone to a ‘traitor’ legion's dead, but the border towns are raising one now because the Sovereign of Cloudpeak asked, and no magistrate dares pull down a stone with your name on it: twenty-two hundred names, and Bai Ke's first. Bai Zhan's cup stops halfway. “First. He'd have hated that. He put himself last.” Yan Feiyan drinks, for the first time anyone can remember, before everyone else. “Then for once the list is in the right order.”",
            aAff: 4,
            bAff: 3,
            righteous: 1,
            req: { minRenown: 40 },
          },
        ],
      },
    ],
    epilogue:
      "Bai Zhan still carries the letter, read to the last line at last. On the parade ground the marshal still eats last, and the spear captain stands at his side to make sure he eats at all.",
  },
];
