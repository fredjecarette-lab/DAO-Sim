// Entwined Fates: questlines between two companions. See docs/COMPANION_FRAMEWORK.md.
// Batch B: arcs centred on the Ashen Wastes, Velvet Abyss, Upper Citadel, Starfall and Eclipse cast.
// Romance choices (spark/deepen/break) appear only in arcs between two women.
import type { PairArc } from "../../types/companionStory";

export const PAIR_ARCS_B: PairArc[] = [
  /* ------------------------------------------------------------------ Feng Ling × Leng Shuang */
  {
    id: "b_frost_and_smoke",
    a: "fengling",
    b: "lengshuang",
    title: "Eleven Years of Insults",
    summary: "Two queens, one border, eleven years of letters made entirely of insults. Now they share your roof, and the letters keep coming.",
    kind: "rivals",
    minChapter: 7,
    minAffection: 45,
    steps: [
      {
        title: "The Letter Under the Door",
        hook: "A letter in Feng Ling's hand was slipped under the Snow Queen's door last night. Leng Shuang wants her reply delivered, and she wants you to carry it.",
        scene:
          "*Leng Shuang sits by a window rimed with frost, a sheet of paper held between two white-gloved fingers as if it were a dead mouse.* “She writes that Our border fortresses look like 'iced cakes left out in the rain'. She has written that before. In the spring of the fourth year.” *She produces a reply, folded into a perfect square.* “You will deliver this. Do not read it. That is all.” *In the courtyard below, Feng Ling leans on a pillar, sharpening a sabre that is already sharp, and does not look up at the window. She looks up at the window.* “Pretty one! Did the ice cake answer?”",
        choices: [
          {
            label: "Deliver it faithfully, seal unbroken.",
            outcome:
              "Feng Ling tears it open on the spot and laughs so hard she has to sit down. “‘Your banners look like laundry.’ Ha! She's improved.” She writes her answer on the back of it and hands it straight back to you, and somewhere above, a window frosts over with something very like satisfaction.",
            aTrust: 3,
            bTrust: 4,
            righteous: 1,
          },
          {
            label: "Read it first. Courier's privilege.",
            outcome:
              "Under the insults, in smaller characters, the Snow Queen has written: ‘The pass road is flooding. Move your eastern camp before it drowns. This is not concern. It is tidiness.’ You reseal it perfectly. Feng Ling moves the camp that afternoon and never asks how you looked so innocent.",
            aAff: 2,
            bTrust: -1,
            setFlag: "b_fl_ls_letters",
          },
          {
            label: "“Walk the twenty paces and say it to her face.”",
            outcome:
              "Leng Shuang stares at you as though you have suggested she walk into the sea. Then she rises, crosses the courtyard and delivers the letter by hand. Feng Ling is so startled she nearly drops the sabre. Neither of them speaks. Both of them stay, glaring, for almost an hour.",
            aAff: 3,
            bAff: 2,
            romance: "spark",
            setFlag: "b_fl_ls_spark",
          },
          {
            label: "Add a postscript of your own, praising both queens.",
            outcome:
              "Your postscript calls the Snow Queen's insults 'elegant' and the War-Queen's 'magnificent'. Both queens summon you separately that evening to complain that you flattered the other one more. You spend a very pleasant night being complained at, twice.",
            aAff: 3,
            bAff: 3,
            stones: 80,
          },
        ],
      },
      {
        title: "The Walking Border Stone",
        hook: "Your surveyors report that the old boundary stone between Frostveil and the Ashen Wastes has moved a hundred paces back and forth for eleven years. Both queens claim the land. Both moved the stone.",
        scene:
          "*A war-map covers your council table, and the boundary is drawn on it in two colours, both of them furious.* “We moved it once,” says Leng Shuang. “To where it belongs.” *Feng Ling snorts.* “She moved it nine times. I moved it ten, because I count better.” *She jabs a finger at a valley between the two realms.* “And now Duan Lie's luck is pulling half my deserters into that valley, and her scouts keep 'finding' them. Heaven wants us fighting over a rock so he can walk in and take both crowns.” *The Snow Queen's silence lasts long enough to frost the inkwell.* “...For once, the barbarian is correct.”",
        choices: [
          {
            label: "Split the valley: one garrison under both banners.",
            outcome:
              "It takes a night of shouting to agree on a flag. In the end the Celestial Artifact Forge stitches the frost-lily and the twelve banners onto one cloth, and both queens call it hideous. Both send their best captains to guard it.",
            aTrust: 3,
            bTrust: 3,
            righteous: 2,
          },
          {
            label: "Let them duel for it in the Martial Arena.",
            outcome:
              "Ice against ash for an hour, until Feng Ling ends up pinned beneath a frozen sabre with the Snow Queen's knee on her chest and both of them breathing very hard. Neither moves while the snow settles on them both. “Draw,” says Leng Shuang, rising too quickly. “Draw,” agrees Feng Ling, much too quietly.",
            aAff: 3,
            bAff: 3,
            romance: "spark",
            setFlag: "b_fl_ls_spark",
          },
          {
            label: "“Neither of you. The valley belongs to Cloudpeak.”",
            outcome:
              "Two queens look at you with identical, appalled respect. You garrison the valley yourself, collect toll from both sides and lend each of them the other's road at a modest price. They will spend weeks deciding which of them you cheated worse.",
            aAff: -2,
            bAff: -2,
            stones: 250,
            demon: 1,
          },
          {
            label: "Read aloud the letters both of them kept.",
            outcome:
              "You have both bundles, eleven years tied in ribbon, every letter kept. You read the one about the flood, and the one Feng Ling sent when Frostveil's harvest failed, the one that came with forty wagons of grain and the words 'Choke on it'. The council chamber goes very quiet. Neither queen looks at the other. Both of them are red to the ears.",
            aAff: 4,
            bAff: 4,
            bTrust: 2,
            romance: "spark",
            setFlag: "b_fl_ls_spark",
            req: { flag: "b_fl_ls_letters" },
          },
          {
            label: "[Dao Sovereign] Lift the stone one-handed. Make them share.",
            outcome:
              "You lift the boundary stone that eleven years of soldiers shifted with oxen and ropes, one-handed, and set it down between the two queens so that each must take an end. Feng Ling staggers. “Your end's dragging, pretty one.” “Our end,” says Leng Shuang through her teeth, “is perfectly level.” They carry it into the valley together, arguing every step, and set it down at exactly the halfway point without once agreeing that it is.",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 9 },
          },
        ],
      },
      {
        title: "Ice in the Wine",
        hook: "After the war council Feng Ling challenged Leng Shuang to a drinking contest: Ashen fire-wine against Frostveil's glacier spirit. They want you to judge.",
        scene:
          "*Twelve empty cups stand on the table, and the Snow Queen has not blinked once.* “Your wine,” she says, “tastes of burnt saddle.” *Feng Ling, cheeks flushed, leans across the table until their noses nearly touch.* “And yours tastes of nothing at all. Like kissing a mountain.” *A pause.* “...Not that I've kissed a mountain.” *Leng Shuang's crown has slipped a little to one side, and she does not fix it.* “You moved the stone,” she says, too softly for a queen, “so that I would write to you.” *Feng Ling opens her mouth, shuts it, and empties another cup instead.*",
        req: { minAffection: 55 },
        restHours: 24,
        choices: [
          {
            label: "Judge honestly: “Answer her, Feng Ling.”",
            outcome:
              "Feng Ling glares at you, then at the table, then, very deliberately, at the Snow Queen. “Yes,” she says. “Eleven years of yes. Happy?” Leng Shuang is not happy. She is something far less dignified. She leaves before she can say so, and forgets her crown on the table.",
            aAff: 2,
            bAff: 4,
            romance: "deepen",
            setFlag: "b_fl_ls_spark",
          },
          {
            label: "Carry the loser to bed. Make a show of deciding which.",
            outcome:
              "Leng Shuang falls first, and argues the point. You carry her to her chambers with Feng Ling heckling all the way down the corridor. At the door the Snow Queen pulls you in by the collar, then reaches past you and pulls the War-Queen in after. The door shuts on three people laughing, and on what the Inner Pavilion maids will not discuss, except with each other.",
            aAff: 4,
            bAff: 4,
            romance: "spark",
          },
          {
            label: "Call it a draw and send them to separate beds.",
            outcome:
              "They obey, both of them sulking. In the morning you find them on the same bench in the frost garden, nursing headaches and not talking, which for these two is very nearly a declaration.",
            aTrust: 2,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Pull them both close: “You two answer to me.”",
            outcome:
              "The tension between them snaps toward you instead, two queens leaning into your arms, each eyeing the other over your shoulder like a rival general. Whatever had been growing between them cools into competition, and the contest they are now waging is for you.",
            aAff: 5,
            bAff: 4,
            romance: "break",
            demon: 1,
          },
        ],
      },
      {
        title: "The Scripted Surrender",
        hook: "Heaven corrects the queens. Red fate threads have looped round both their wrists, and in a dream-fog their legions are marching toward Duan Lie's camp to kneel.",
        scene:
          "*At dawn the two queens stand back to back on the border ridge as fog pours over the valley, and their soldiers walk into it with empty eyes.* “Heaven wants Us on Our knees before that boy,” says Leng Shuang, and the thread on her wrist pulls like a leash. “Kneel…” *She stops herself, horrified that the word came out of her own mouth.* *Feng Ling's sabre is out and shaking.* “It's in my head too, pretty one. ‘Surrender to the war-god. He is fated.’” *She spits.* “I'd rather marry the fog.” *Through Fate Sight you can see the two threads plainly: both run down into Duan Lie's camp, and they cross once, in the middle of the valley.*",
        restHours: 36,
        choices: [
          {
            label: "Cut both threads with Fate Sight. Free them.",
            outcome:
              "The threads part with a sound like a harp string snapping, and the fog thins at once. Two legions blink awake halfway down the slope, and two queens sit down on the ridge together, shaking. Feng Ling offers her wineskin without a word. Leng Shuang drinks from it.",
            aTrust: 4,
            bTrust: 4,
            righteous: 3,
          },
          {
            label: "Tie their two threads to each other instead.",
            outcome:
              "You catch both red threads where they cross and knot them together, so that the luck meant for Duan Lie loops between two queens and goes nowhere at all. The fog collapses. Both of them feel the knot, and both look at each other, and for once neither has an insult ready.",
            aAff: 3,
            bAff: 3,
            romance: "deepen",
            req: { flag: "b_fl_ls_spark" },
          },
          {
            label: "Harvest the war-god's destiny from both threads.",
            outcome:
              "You draw the stolen fortune up the threads like a fisherman hauling a net. It pours into Cloudpeak's coffers, and Duan Lie, far away, stumbles in the middle of a victory speech. The queens are free and somewhat alarmed by how much you enjoyed that.",
            aAff: 2,
            bTrust: -1,
            demon: 3,
            stones: 300,
          },
          {
            label: "Let the fog take them halfway. Arrive as the rescuer.",
            outcome:
              "You wait until both legions are a hundred paces from Duan Lie's pickets, then snap the threads with a word. Two queens wake up in the enemy's shadow and owe you their crowns. They suspect the timing. They cannot prove it, and the gratitude is real anyway.",
            aAff: 4,
            bAff: 4,
            aTrust: -2,
            bTrust: -2,
            req: { alignment: ["villain"] },
          },
        ],
      },
      {
        title: "One Border, No Stone",
        hook: "The queens have written a treaty together, which nobody believed possible. They want you to seal it as witness.",
        scene:
          "*The treaty is two pages long. The first is in Leng Shuang's precise script; the second is in Feng Ling's shouting brush; both are signed at the bottom with the same brush, the ink still wet.* “The stone,” says Feng Ling, “goes in your study. You're the only one neither of us will steal it from.” *Leng Shuang folds her hands.* “The valley will be held in common. The night watch will be held in common.” *Feng Ling coughs into her fist.* “She means we'll be checking each other's sentries. Personally. Often.” *The Snow Queen does not deny it, and for the first time you see her smile without frost in it.*",
        restHours: 30,
        choices: [
          {
            label: "Seal it as written, and bless the common watch.",
            outcome:
              "Your seal glows on the page. Feng Ling whoops and kisses the Snow Queen on both cheeks, Ashen style, and Leng Shuang allows it, Frostveil style: absolutely rigid, and scarlet. They leave together to inspect a sentry post that does not exist yet.",
            aAff: 3,
            bAff: 3,
            romance: "deepen",
            righteous: 1,
            req: { flag: "b_fl_ls_spark" },
          },
          {
            label: "Seal it, and keep the stone where you can move it.",
            outcome:
              "The boundary stone sits on your desk like a paperweight, and both queens understand exactly what it means: peace between them holds as long as you want it to. Feng Ling laughs. Leng Shuang does not. Both bow a little lower on their way out.",
            aTrust: -1,
            bTrust: -1,
            aAff: 2,
            bAff: 2,
            stones: 200,
            req: { alignment: ["villain", "demon"] },
          },
          {
            label: "Add a clause: an annual duel, for old times' sake.",
            outcome:
              "Both queens agree at once, much too quickly. The first duel is scheduled for midwinter. Neither asks who will win. Both start training the same night, in the same courtyard, pretending not to watch each other.",
            aAff: 3,
            bAff: 2,
            aTrust: 2,
            bTrust: 2,
          },
        ],
      },
    ],
    epilogue:
      "The letters still come, eleven years' worth and counting, now delivered by hand. They are still entirely insults. Both queens keep every one.",
  },

  /* ------------------------------------------------------------------ Yan Ming × Dugu Xue */
  {
    id: "b_temper_and_edge",
    withCompanions: ["tieshan"],
    a: "yanming",
    b: "duguxue",
    title: "Temper and Edge",
    summary: "Yan Ming has mended every blade Dugu Xue broke since she was fifteen. Now she means to forge the one that never breaks, and to learn why Xue keeps breaking them.",
    kind: "friends",
    minChapter: 7,
    minAffection: 45,
    steps: [
      {
        title: "The Metal That Remembers",
        hook: "Yan Ming says only one iron will hold Dugu Xue's sword-intent: the iron of the Dugu Sword Tomb. Xue refuses to go back. Bring starsteel for the core either way.",
        scene:
          "*The Artifact Forge glows red, and Yan Ming has spread three dozen broken blades across her workbench, every one of them Xue's.* “Look at the breaks, Sovereign. Clean. Same angle every time. She's not breaking them on enemies.” *She raps the bench.* “She's breaking them on purpose, the moment they start to feel like hers.” *Dugu Xue, leaning in the doorway with her arms crossed, does not deny it.* “Swords die. People die. Better the sword.” *Yan Ming's big laugh doesn't come. “Then I'll make one that won't. But I need the Tomb's iron, Xue. It's the only metal that already knows you.”*",
        req: { resources: { starsteel: 12 } },
        choices: [
          {
            label: "“We go to the Tomb. All three of us.”",
            outcome:
              "Dugu Xue looks from the broken blade on her back to you. “By the Tomb,” she says at last, which is a vow and a curse at once. Yan Ming starts packing her hammer before anybody can change their mind.",
            aTrust: 3,
            bTrust: 4,
            righteous: 1,
            setFlag: "b_ym_dx_tomb",
          },
          {
            label: "Steal the Tomb iron from Duan Lie's war camp.",
            outcome:
              "The war-god carried off the Tomb's iron as a trophy, as heroes do. Your Shadow Hall carries it off again by night, along with his favourite saddle. Yan Ming laughs until she cries; Dugu Xue says nothing, but runs a thumb over the ingots as if they were faces.",
            aAff: 3,
            bAff: 2,
            demon: 2,
            stones: 150,
          },
          {
            label: "Keep Xue busy sparring while Yan Ming goes alone.",
            outcome:
              "You duel Dugu Xue for three days straight, and she enjoys every hour. Yan Ming comes back from the Tomb grey-faced and quiet and tells neither of you what she saw down there. Xue notices. Xue notices everything about Yan Ming.",
            aTrust: 2,
            bAff: 4,
          },
          {
            label: "[Dread] Ask the war camp to return the Tomb's iron.",
            outcome:
              "You send one courier to Duan Lie's quartermaster with your compliments, and three days later the Tomb's iron arrives at the Forge in a cart, with a very polite letter and nobody's saddle. Yan Ming's big laugh shakes the bellows. “No saddle? Pity. I'd have made it a hammer grip.” Dugu Xue runs a thumb over the ingots, then looks up at you, narrow-eyed. “By the Tomb. They gave it back without a fight. What did you do to them?”",
            aAff: 3,
            bAff: 2,
            demon: 1,
            req: { minDread: 40 },
          },
        ],
      },
      {
        title: "Ninety-Nine Children",
        hook: "Whether you walked in or Yan Ming did, the Tomb must be faced: Dugu Xue has to name what is buried there before the iron can be worked.",
        scene:
          "*The Dugu Sword Tomb is a ravine of rusted blades planted in the earth like grave markers, ninety-nine of them, every one sized for a child's hand.* *Dugu Xue walks the rows and touches each hilt.* “Dugu Feng. Dugu Ran. Dugu Little Bean, he never got a proper name.” *Her voice does not shake; her hand does.* “The trial said one walks out. I walked out. That's the whole story.” *Yan Ming sets down her hammer, which she has not let go of since the Wastes, and takes Xue's shaking hand in both of her sooty ones without a word.*",
        restHours: 24,
        choices: [
          {
            label: "Help her bury the swords properly, one by one.",
            outcome:
              "It takes until dusk. Xue digs every grave herself and lets you and Yan Ming carry the earth. When the last blade is down she sits in the dirt and laughs once, cracked and astonished. “That's the first time anyone helped.”",
            aTrust: 3,
            bTrust: 5,
            righteous: 2,
            req: { flag: "b_ym_dx_tomb" },
          },
          {
            label: "“Melt them into the new blade. Let them fight beside you.”",
            outcome:
              "Xue goes white, then very still, then nods. Yan Ming lays ninety-nine little swords in the crucible with a smith's reverence. The iron that pours out is darker than any you have seen, and when Xue touches it, it hums.",
            aAff: 2,
            bAff: 3,
            bTrust: 2,
            setFlag: "b_ym_dx_ninetynine",
          },
          {
            label: "Step back and leave them alone together.",
            outcome:
              "You walk to the ravine's mouth and keep watch. Behind you, Yan Ming is talking low and warm, and then she isn't talking at all, and when they come out at moonrise Xue's eyes are red and Yan Ming's mouth is a little red too, and neither of them looks at you.",
            aAff: 3,
            bAff: 3,
            romance: "spark",
            setFlag: "b_ym_dx_spark",
          },
          {
            label: "Drink the Tomb's leftover sword-intent yourself.",
            outcome:
              "Ninety-nine dead children's killing intent pours into your meridians like cold fire. Xue watches you swallow her whole past and does not stop you. “Good,” she says hoarsely. “Now someone else carries it.” Yan Ming says nothing at all on the long road home.",
            aTrust: -2,
            bAff: 4,
            demon: 3,
            req: { alignment: ["demon"] },
          },
        ],
      },
      {
        title: "Seven Days at the Anvil",
        hook: "The blade is folded and needs a living hand in the quench while it drinks qi. Dugu Xue insists it must be hers. The forge is unbearably hot.",
        scene:
          "*Seven days in, the forge at full roar, and nobody in the room is wearing much.* *Yan Ming works bare-armed and sweat-sheened, hammer ringing; Dugu Xue stands at the quench trough with her hands bound to the tang, jaw clenched as the steel drinks her qi.* “Hold still, Xue.” “I am holding still.” “You're shaking.” “It's hot.” *Yan Ming steps in close behind her to steady her grip, chest to back, and both of them go very quiet, and the blade in the water sings a note so pure the bellows stop.*",
        restHours: 36,
        choices: [
          {
            label: "Work the bellows and say nothing. Let it happen.",
            outcome:
              "You keep the fire high and your mouth shut. Yan Ming does not step back. Xue does not ask her to. When the blade comes out of the quench, perfect, Xue turns in the circle of Yan Ming's arms and kisses her like a lunge, all commitment and no defence, and Yan Ming laughs into it.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
            setFlag: "b_ym_dx_spark",
          },
          {
            label: "Step in and put your hands over both of theirs.",
            outcome:
              "Three pairs of hands on one hilt, three bodies in the heat, and the blade drinks all your qi at once and rings like a bell. Afterwards nobody is in any hurry to move. Yan Ming murmurs that the quench water has gone warm. Xue says that isn't the water. The forge door is shut until morning.",
            aAff: 5,
            bAff: 4,
          },
          {
            label: "Fold your own Dao into the steel.",
            outcome:
              "You press a thread of your will into the cooling blade. It will cut anything Xue points it at, and it will never, ever be pointed at you. Yan Ming feels the binding and frowns. Xue feels it and grins. “A leash,” she says. “Fine. A good one.”",
            aTrust: -2,
            bAff: 3,
            bTrust: 2,
            setFlag: "b_ym_dx_bound",
            req: { alignment: ["villain", "demon"] },
          },
        ],
      },
      {
        title: "Attempt Forty-Two",
        hook: "The new blade is finished. Dugu Xue wants to test it on the only thing she has never broken: Tie Shan's shield.",
        scene:
          "*Half the sect has gathered in the Martial Arena, and Tie Shan, mild as milk, plants his door-sized shield.* “Forty-first attempt was a good one,” he says. “I made beef stew after.” *Dugu Xue raises the dark new sword, and Yan Ming, at the edge of the sand, covers her own eyes.* *The strike lands like thunder. Tie Shan slides back three paces. The shield has a notch in it for the first time in its life, and the blade does not even have a scratch.* *Xue stares at the sword, then across the arena at Yan Ming, and her face does something it has not done in fifteen years.*",
        restHours: 20,
        choices: [
          {
            label: "“Name it. Both of you.”",
            outcome:
              "They argue for an hour. Yan Ming wants 'Ninety-Nine'; Xue wants 'Stew', because of Tie Shan. They settle on 'The Hundredth', for the one child who walked out and is still walking. Tie Shan approves and makes stew anyway.",
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Tell Yan Ming quietly: “She's looking at you. Go.”",
            outcome:
              "Yan Ming crosses the arena in six strides, picks Dugu Xue up and swings her round, sword and all, while half the sect cheers and Tie Shan politely studies his shield. Xue, upside down, is laughing. Nobody on Cloudpeak has heard her laugh like that before.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
            req: { flag: "b_ym_dx_spark" },
          },
          {
            label: "“Now test it on me.”",
            outcome:
              "Xue's eyes light up like a festival. The duel lasts until sunset and ends with her flat on her back, laughing, the blade unbroken in her fist. “Again,” she says. Yan Ming throws a water bucket over you both and declares the forge closed for celebration.",
            aAff: 2,
            bAff: 5,
            stones: 120,
          },
          {
            label: "“The ninety-nine are in the steel. Say their names.”",
            outcome:
              "Xue lifts the blade and, in a voice that carries across the arena, reads the names of every child in the Tomb. The whole sect falls silent. When she finishes, Yan Ming is weeping openly and makes no apology for it.",
            aTrust: 4,
            bTrust: 5,
            righteous: 2,
            req: { flag: "b_ym_dx_ninetynine" },
          },
        ],
      },
    ],
    epilogue:
      "Dugu Xue has not broken a sword since. She still visits the forge every evening, she says, for maintenance. Yan Ming has stopped pretending that is what it is.",
  },

  /* ------------------------------------------------------------------ Xing Lan × Qing Mo */
  {
    id: "b_letter_from_next_spring",
    a: "xinglan",
    b: "qingmo",
    title: "A Letter from Next Spring",
    summary: "Three hundred years of letters between the woman who reads fate and the woman who writes it down. Today one arrived that Qing Mo has not written yet.",
    kind: "friends",
    minChapter: 10,
    minAffection: 50,
    steps: [
      {
        title: "Dated Next Spring",
        hook: "A letter in Qing Mo's hand has reached Xing Lan, dated next spring. Qing Mo has not written it. Her ink, it seems, has started writing ahead of her.",
        scene:
          "*Xing Lan holds the letter at arm's length, as she holds most things.* “‘Dearest reader of the stars.’ She has never once called me dearest. She calls me 'esteemed correspondent' and, in footnotes, 'that impossible girl.'” *Qing Mo has gone the colour of fresh paper.* “Strictly speaking, I did not write that. I will not write that. The record will show…” “The record,” says Xing Lan, cutting her off, “is in my hand, with your seal on it.” *She turns to you, and for once she has not already read the ending.* “Well. Do we open the rest?”",
        choices: [
          {
            label: "“Seal it. You'll read it in spring, like you're meant to.”",
            outcome:
              "Xing Lan, who has never once been made to wait for a page, gives you a long cold look and then, astonishingly, agrees. Qing Mo exhales for the first time in a minute. The letter goes into a lacquered box on your desk, and both women find excuses to walk past it.",
            aTrust: 4,
            bTrust: 4,
            righteous: 1,
          },
          {
            label: "Read it yourself first, then decide.",
            outcome:
              "It is mostly about weather and politics. The last line is not. You fold it again without a flicker of expression, and both women spend the rest of the evening trying to read your face, which neither of them can, which drives both of them to distraction.",
            aAff: 2,
            bAff: 1,
            setFlag: "b_xl_qm_lastline",
          },
          {
            label: "Let Xing Lan read it aloud, every word.",
            outcome:
              "She reads it like an indictment, cool and fast, until the last line, where she stops dead. She does not read the last line. She folds the letter and puts it in her sleeve, and Qing Mo, who knows exactly what kind of thing she would end a letter with, leaves the room at speed.",
            aAff: 3,
            bAff: 2,
            romance: "spark",
            setFlag: "b_xl_qm_spark",
          },
        ],
      },
      {
        title: "Annotations",
        hook: "Qing Mo, in a quiet panic, is rewriting three hundred years of letters into proper chronicle form, footnoted, so that nothing in them can be misread. Xing Lan wants them left alone. Bring spirit ink.",
        scene:
          "*The archive looks as if a storm of paper has gone through it, and Qing Mo kneels in the middle with ink to the wrists.* “Letter one hundred and twelve. ‘Your handwriting has improved.’ Annotation: this is a remark about handwriting.” *Xing Lan stands over her, arms folded.* “It was not a remark about handwriting. I'd watched you learn the new script for nine years. I was proud of you.” *Qing Mo's brush stops dead.* “...That is not in the record.” “It is in the margin,” says Xing Lan. “Where I've always written the true things. You never read the margins.”",
        req: { resources: { spirit_ink: 10 } },
        restHours: 24,
        choices: [
          {
            label: "Take the brush gently out of Qing Mo's hand.",
            outcome:
              "She lets you. Without it she does not seem to know what to do with her hands, so Xing Lan takes one of them, as if by accident, and turns the letter over to show her three hundred years of margins. Qing Mo reads until dawn. She does not annotate a single line.",
            aAff: 3,
            bAff: 4,
            romance: "spark",
            setFlag: "b_xl_qm_spark",
          },
          {
            label: "Help annotate. Make the letters official history.",
            outcome:
              "You and Qing Mo bind the letters into a proper Annal, and the ink glows: their friendship is now a matter of permanent historical record. Xing Lan calls it 'the least romantic thing ever done to a correspondence'. She keeps the first copy under her pillow.",
            aTrust: 2,
            bTrust: 4,
            righteous: 1,
          },
          {
            label: "Quote the future letter's last line aloud.",
            outcome:
              "You say it quietly: ‘I have been in love with your margins for two hundred years.’ Qing Mo drops the inkstone. Xing Lan does not look away from her for a long, long time. “That,” she says at last, “has not been written yet.” “Then I suppose I shall have to write it,” says Qing Mo, faintly.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
            setFlag: "b_xl_qm_spark",
            req: { flag: "b_xl_qm_lastline" },
          },
          {
            label: "“Burn them. The Scribe reads everything written.”",
            outcome:
              "Both women go pale, because you are right. Xing Lan burns the letters herself, one by one, and Qing Mo writes each one down from memory into a book that only exists inside her own head. It is a terrible loss, and quite possibly the cleverest thing either of them has ever done.",
            aTrust: 3,
            bAff: -2,
            bTrust: 2,
            setFlag: "b_xl_qm_burned",
            req: { alignment: ["villain", "neutral"] },
          },
        ],
      },
      {
        title: "Gold Ink in the Margins",
        hook: "The Scribe has noticed. Every letter between the two women now arrives with a line struck out in gold ink: a Correction, aimed at whatever they have started to say.",
        scene:
          "*Xing Lan spreads three fresh letters on the table, each with one sentence crossed out in a gold so bright it hurts.* “Here I wrote that the plum trees are early. Struck. Here I wrote that I miss her laugh. Struck.” *Her voice is perfectly level, which is how you know she is furious.* *Qing Mo reaches for the gold line with her brush, and the ink spits sparks at her.* “Strictly speaking, he cannot edit what I have not yet written.” *She looks up, eyes narrowing in a way that is new on her.* “So I shall write faster than he reads.”",
        restHours: 30,
        choices: [
          {
            label: "Teach them to write only in the margins.",
            outcome:
              "Xing Lan's old trick: the Scribe reads the page and never the margin. Their letters become nothing but borders, crammed with tiny characters and long, sprawling postscripts. The gold ink comes back with nothing to strike.",
            aTrust: 3,
            bTrust: 3,
            righteous: 2,
          },
          {
            label: "Have them write in a Fate Sight cipher only you can teach.",
            outcome:
              "You teach them to write in threads instead of strokes, a script Heaven cannot read because it was never meant to exist. It requires sitting very close together, often, by lamplight, with your hands guiding theirs. Nobody complains.",
            aAff: 3,
            bAff: 3,
            romance: "spark",
          },
          {
            label: "Feed the Scribe a decoy correspondence.",
            outcome:
              "You dictate a dull fake correspondence about tax reform, and the Scribe wastes a month of gold ink correcting it. The real letters go by hand. Qing Mo is delighted to find she can write a convincingly boring lie, and Xing Lan is delighted that the Scribe can be bored.",
            aAff: 2,
            bAff: 2,
            stones: 200,
            demon: 1,
          },
          {
            label: "“Then say it out loud. He can't strike a voice.”",
            outcome:
              "Silence, and then Xing Lan, who has never once said anything she did not already know the end of, turns to Qing Mo and says, “I miss your laugh. It's been struck out four times. I still miss it.” Qing Mo laughs, startled, at the sheer nerve of it. No gold ink comes.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
            req: { flag: "b_xl_qm_spark" },
          },
          {
            label: "[Half-Step Immortal] Press your realm into the paper.",
            outcome:
              "You lay your palm on the morning's letters and let your realm settle into the paper, and when the gold ink comes it beads on the page like rain on oiled silk and runs off the edge, striking nothing. Xing Lan watches it drip onto your desk. “Half a step from immortality, and he spends it on our post.” Qing Mo blots the gold with a corner of paper, fascinated. “Strictly speaking, that is a Correction with nowhere to file itself.”",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 11 },
          },
        ],
      },
      {
        title: "The First Day of Spring",
        hook: "Spring has come. The sealed letter's date has arrived, and Qing Mo must now write the letter Xing Lan has already received, or prove that it can be written differently.",
        scene:
          "*They sit across from each other in the Scripture Tower, a blank page between them, the old letter on one side and Qing Mo's brush on the other.* “If I write it as it was,” says Qing Mo, “then the ink was right, and I am still only a recorder.” *Xing Lan, unusually, waits.* “If I write it differently, then I have defied my own Annals. Which has never once been done.” *She dips the brush. Her hand hovers.* “Sovereign. You have read both endings of more stories than either of us. Which would you have me write?”",
        req: { minAffection: 60 },
        restHours: 40,
        choices: [
          {
            label: "“Write it exactly as it was. It was true.”",
            outcome:
              "Qing Mo writes it line for line, and when she reaches the last sentence her brush does not hesitate. Xing Lan reads the new letter beside the old one, identical, and says, “I already knew the ending,” and kisses her anyway, because for once she wants to hear it twice.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
            req: { flag: "b_xl_qm_spark" },
          },
          {
            label: "“Write something the ink didn't expect.”",
            outcome:
              "Qing Mo writes a letter nobody has read before, not even Heaven. When it is done the old letter in the box fades to blank paper. Xing Lan stares at it, then at Qing Mo, with an expression she has not worn in five hundred years: surprise. “You changed a page,” she says. “You actually changed a page.”",
            aTrust: 4,
            bTrust: 5,
            righteous: 3,
          },
          {
            label: "“Write the next letter to me. Both of you.”",
            outcome:
              "They look at each other, and then at you, and something wicked and conspiratorial passes between them. The letter they write together is four pages long, deeply improper, heavily footnoted, and it arrives in your bedchamber that night delivered by hand. Both hands.",
            aAff: 5,
            bAff: 4,
          },
        ],
      },
    ],
    epilogue:
      "The lacquered box on your desk is full again: letters between the reader of fate and its chronicler, written in the margins, delivered by hand, and never once struck out.",
  },

  /* ------------------------------------------------------------------ Tie Shan × Yan Luo */
  {
    id: "b_shield_and_axe",
    a: "tieshan",
    b: "yanluo",
    title: "The Shield and the Axe",
    summary: "Tie Shan calls him 'the butcher' and has never turned his back on him. Yan Luo keeps a ledger, and in it there is a name from Redcinder.",
    kind: "rivals",
    minChapter: 8,
    minAffection: 40,
    steps: [
      {
        title: "Supper Denied",
        hook: "Tie Shan has refused to ladle stew for Yan Luo. The Spirit Kitchen has become a battlefield, and the disciples are picking sides.",
        scene:
          "*The queue at the Spirit Kitchen moves along briskly until it reaches the tall man in grey-black, and Tie Shan's ladle simply stops.* “No.” *Yan Luo regards the empty bowl with judicial calm.* “On what charge?” “You know the charge, butcher.” *The headsman opens his iron-bound ledger and makes a small, neat mark.* “Denied supper. Without trial. Noted.” *Thirty disciples hold their bowls very still. Tie Shan's knuckles have gone white on the ladle, and Yan Luo has not stepped out of the queue.*",
        choices: [
          {
            label: "Sit between them and eat from both bowls.",
            outcome:
              "You take Yan Luo's empty bowl, have it filled, and sit down at the table between them. Neither man will leave while you are there, and neither will start a fight across you. By the end of the meal they have exchanged exactly four words. One of them was 'salt'.",
            aTrust: 2,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Order them to cook tomorrow's supper together.",
            outcome:
              "Tie Shan chops vegetables like a man building a wall. Yan Luo carves the meat with a headsman's terrible precision. The stew is the best the sect has ever eaten, and both men refuse to admit who seasoned it.",
            aAff: 2,
            bAff: 2,
            stones: 60,
            setFlag: "b_ts_yl_cooked",
          },
          {
            label: "“What's the charge, Tie Shan? Say it.”",
            outcome:
              "The big man sets down his ladle. “Redcinder,” he says. “Thirty years ago. My brother.” Yan Luo closes his ledger very slowly. For the first time in your acquaintance, the executioner looks as though he would rather be somewhere else.",
            aTrust: 3,
            bAff: -1,
            setFlag: "b_ts_yl_redcinder",
          },
        ],
      },
      {
        title: "The Redcinder Page",
        hook: "Tie Shan's elder brother was beheaded by the Velvet Abyss thirty years ago. Yan Luo's ledger records every head he has taken, with the reason. Tie Shan has never asked to read it.",
        scene:
          "*Yan Luo lays the ledger on your desk, open, and keeps one hand flat on the facing page.* “Tie Wen. Smith of Redcinder. Sentenced by the Empress in the spring of the drought year. The charge is written.” *Tie Shan stands at the door like a man waiting for a wall to fall on him.* “They told me demons took him for sport.” “Demons took him,” Yan Luo agrees quietly. “For selling the forge town's children to the Abyss slave pits, eleven of them, one per sack of grain.” *The silence is very long.* “I sent the children home. The ledger has their names. You were one of the boys who carried them back from the border, I think.”",
        req: { flag: "b_ts_yl_redcinder" },
        restHours: 24,
        choices: [
          {
            label: "Let Tie Shan read the whole page himself.",
            outcome:
              "He reads it twice. He reads the eleven names, and the third one is a girl he married twenty years later. Then he closes the ledger with great care, says, “Thank you for writing it down,” and walks out to the wall, where he stands until morning.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Tear the page out before he sees it. A mercy.",
            outcome:
              "Your hand is faster than Yan Luo's. The page goes into your sleeve, and Tie Shan, still believing in his brother, glares at the headsman and leaves. Yan Luo runs his thumb along the torn stub, as if checking an edge. “You have committed a falsification of the record, Sect Master. I have never done that in two hundred years.” He does not ask for the page back.",
            aAff: 2,
            bTrust: -2,
            setFlag: "b_ts_yl_torn",
          },
          {
            label: "“Tell him in your own words, Yan Luo. Not the ledger's.”",
            outcome:
              "The headsman talks for an hour, haltingly, which you have never heard him do. About the drought. About the sacks. About the boy with a toy shield made from a pot lid who would not leave the other children behind. Tie Shan listens with his face in his hands, and when it is over he says, very quietly, “Pot lid. I'd forgotten.”",
            aAff: 3,
            bAff: 4,
            bTrust: 3,
          },
        ],
      },
      {
        title: "The Wall at the Gate",
        hook: "Cardinal Yin's last loyalists have come to Cloudpeak's Mountain Gate for the headsman who refused their gold. Tie Shan is on gate duty tonight.",
        scene:
          "*Forty masked killers come up the mountain road at the hour of the ox, and the first thing they meet is a shield the size of a door.* “Back of me, butcher,” says Tie Shan, without turning his head. *Yan Luo unwraps the long blood-red blade.* “I was not aware we had progressed to 'back of me'.” “We haven't. It's a wall. Walls don't choose who stands behind them.” *Arrows rattle off iron. The headsman steps into the shield's shadow and, for the first time in three centuries, lets someone else take the first blow.*",
        restHours: 30,
        choices: [
          {
            label: "Draw your sword and fight beside them.",
            outcome:
              "It is over by dawn. Shield, axe and Sovereign, back to back to back, and not a single killer gets past the gate. Tie Shan has an arrow in his shoulder he refuses to mention. Yan Luo pulls it out himself and bandages it with surprising tenderness, and the big man lets him.",
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Stay on the wall and watch them learn each other.",
            outcome:
              "You watch from above. By the tenth killer they are moving in rhythm: the shield opens, the blade falls, the shield closes. By the thirtieth, Tie Shan is calling the strikes. Neither man knows you were watching. Both know you could have come down, and both are quietly glad you didn't.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "Keep one assassin alive for questioning. Your way.",
            outcome:
              "You question him in the cellar of the Shadow Intelligence Hall without laying a finger on him: you only tell him, one by one, what his own thread says he has done, until he stops pretending. By morning you know where the Cardinal's last three treasuries are buried. Yan Luo takes notes and approves of your method. Tie Shan approves of nothing done in cellars, but he brings the prisoner soup afterwards.",
            aTrust: -1,
            bAff: 3,
            demon: 2,
            stones: 280,
          },
          {
            label: "Give Tie Shan the torn page, mid-battle.",
            outcome:
              "You press it into his free hand between waves. He reads it by the light of a burning arrow, and something in his face breaks and sets again. When the next killer lunges at Yan Luo's blind side, the shield is already there. “Should've told me,” Tie Shan growls at you. To the headsman he says nothing at all, and never steps away from his flank again.",
            aTrust: 3,
            bAff: 4,
            bTrust: 4,
            righteous: 1,
            req: { flag: "b_ts_yl_torn" },
          },
          {
            label: "[Dread] Speak your name once from the top of the gate.",
            outcome:
              "You say only your name, not loudly, from the top of the gate. A dozen masks throw down their blades and run before the echo dies, and the rest are too few to trouble a shield and an axe. Tie Shan lowers his shield, almost disappointed. “Left us the slow ones, Sect Master.” Yan Luo makes a small, neat mark in his ledger. “Fled at the sound of a name. Noted. I confess to some professional envy.”",
            aAff: 2,
            bAff: 3,
            demon: 1,
            req: { minDread: 80 },
          },
        ],
      },
      {
        title: "Two Bowls",
        hook: "The gate held. Tie Shan has cooked supper for exactly two people and asked you to come and witness something.",
        scene:
          "*In the Spirit Kitchen, after hours, two bowls of beef stew steam on a scarred table.* *Tie Shan sets one in front of Yan Luo with a thump.* “Eat.” *Yan Luo looks at it as though it were a verdict he had not expected.* “I have not been fed by another man's hand since I was a boy in the Abyss.” “Then you've been badly fed for three hundred years,” says Tie Shan. “Eat, little brother.” *The headsman's ledger is on the table between them, open to a fresh page, and his brush hovers over it until the ink dries on the tip.*",
        restHours: 20,
        choices: [
          {
            label: "Pour three cups and witness a sworn brotherhood.",
            outcome:
              "Three cups, one toast, an oath said in a soldier's few words and a headsman's precise ones. Tie Shan claps you both on the shoulder hard enough to bruise. Yan Luo writes in the ledger, under 'Debts': Tie Shan, one bowl of stew, unpayable.",
            aAff: 4,
            bAff: 4,
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Ask Yan Luo what he's writing.",
            outcome:
              "He turns the ledger round. It is a new column, headed 'Mercies', and the first entry reads: ‘Spared by the wall at Cloudpeak gate. Owed.’ Tie Shan reads it and pretends to have something in his eye. The second entry is your name.",
            aTrust: 2,
            bAff: 3,
            bTrust: 4,
          },
          {
            label: "“Now you'll both stand at my gate, together, for good.”",
            outcome:
              "They exchange a look, the shield and the axe, and something passes between them that has nothing to do with you. “Aye,” says Tie Shan. “Sentence accepted,” says Yan Luo. You have just gained the most frightening gatekeepers in the Nine Provinces, and the sect sleeps better than it ever has.",
            aTrust: 3,
            bTrust: 3,
            stones: 150,
          },
        ],
      },
    ],
    epilogue:
      "The shield and the axe now stand Cloudpeak's gate together. Tie Shan still calls him 'butcher'. Yan Luo has written down every time, in the column marked 'Affection'.",
  },

  /* ------------------------------------------------------------------ Ling Xiao × Mo Qing */
  {
    id: "b_star_and_banner",
    a: "lingxiao",
    b: "moqing",
    title: "The Star and the Banner",
    summary: "Forty years ago a blind oracle told a young marshal the day he would defect. He laughed. Now he wants to know the day he dies.",
    kind: "brothers",
    minChapter: 9,
    minAffection: 45,
    steps: [
      {
        title: "The Other Date",
        hook: "Ling Xiao has asked Mo Qing the one question an oracle should never answer: the day of his death. Mo Qing has asked you whether he should.",
        scene:
          "*The two men sit on the observation terrace at midnight, a brass astrolabe between them, a teapot going cold.* “You told me the day I would leave the Tribunal,” says Ling Xiao, in his short report voice. “Forty years early. To the hour.” *Mo Qing turns his blindfolded face toward the stars.* “I did. You laughed, young marshal.” “I'm not laughing now. Tell me the other date.” *The oracle's hand rests on the astrolabe and does not move it.* “Young master,” he says to you, wry and tired. “It was written that I would refuse him. It was also written that he would defect. You see my difficulty.”",
        choices: [
          {
            label: "“Tell him nothing. A soldier shouldn't march toward a date.”",
            outcome:
              "Ling Xiao bristles, then bows to the order like the marshal he is. Mo Qing pours him fresh tea and says, “It is a very long way off,” which he should not have said, and which lets Ling Xiao sleep for the first time in a week.",
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "“Tell him. He's earned the truth.”",
            outcome:
              "Mo Qing leans close and whispers it. Ling Xiao listens, nods once, and writes it on the inside of his gauntlet. “Good,” he says. “Then until then, I'm free.” The oracle looks more troubled by his calm than he would have been by fear.",
            aAff: 3,
            bTrust: 2,
            setFlag: "b_lx_mq_told",
          },
          {
            label: "Ask Mo Qing quietly to give him a false date. A late one.",
            outcome:
              "The old man hesitates for a heartbeat, then names a day eighty years distant. Ling Xiao relaxes into his chair like a man setting down armour. Mo Qing turns his blindfold toward you, and you cannot tell whether he is grateful or appalled. Possibly both.",
            aAff: 4,
            bTrust: -2,
            req: { alignment: ["villain", "neutral"] },
          },
          {
            label: "[Mahayana Ascension] Read his thread to the end yourself.",
            outcome:
              "Your realm runs deep enough now to follow a thread past where the stars stop, and you follow Ling Xiao's to its end, and smile, and say nothing. Ling Xiao reads your face like a field report. “Understood. Long enough.” Mo Qing turns his blindfold toward you, and for once the wry note has gone out of his voice. “Young master, you read further than I can. It was not written that anyone would.”",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 10 },
          },
        ],
      },
      {
        title: "A Battle Already Read",
        hook: "Ling Xiao's old Cloud Legion is marching on a Cloudpeak outpost under Jiang Wuya's banner. Mo Qing has already seen how the battle ends. Ling Xiao wants to fight it anyway.",
        scene:
          "*Over a sand-table in the war room, the oracle traces the stars and the marshal traces the ridges.* “The third cohort breaks at the river,” says Mo Qing. “It is written.” *Ling Xiao doesn't look up.* “The third cohort is commanded by Captain Wei. I promoted her. She doesn't break, she retreats in good order, and your stars can't tell the difference.” *Mo Qing's fingers stop tapping, and then, slowly, he smiles.* “...Seven hundred years, and this is the first time anyone has argued with the sky on my behalf.” “I'm not arguing on your behalf. I'm arguing with you.”",
        req: { minAffection: 55 },
        restHours: 28,
        choices: [
          {
            label: "Plan it together: stars for timing, soldier for ground.",
            outcome:
              "The battle goes neither the way the stars said nor the way Ling Xiao expected. It goes better. Captain Wei's cohort retreats in good order straight into a parley, and by sunset half the Cloud Legion has asked to hear what their old marshal has to say.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Use Mo Qing's foresight for a perfect ambush.",
            outcome:
              "The oracle tells you every move before it is made. The legion is shattered in an hour. Ling Xiao fights well and silently and does not speak to either of you for two days, and when he does it is only to ask how many of his old soldiers lived.",
            aTrust: -2,
            bAff: 2,
            demon: 3,
            stones: 250,
          },
          {
            label: "Let Jiang Wuya win this skirmish. Let his luck grow fat.",
            outcome:
              "You pull the outpost back and let the Saint-Son have his scripted victory. His destiny swells like a fattening leek, ready for harvest later. Mo Qing understands at once and is amused. Ling Xiao understands a moment later and is not, but he obeys, and remembers.",
            aAff: -1,
            bAff: 3,
            stones: 200,
            req: { alignment: ["villain"] },
          },
          {
            label: "“Your gauntlet's date isn't today. Lead the charge.”",
            outcome:
              "Ling Xiao glances at his gauntlet, then at you, and laughs once, a short soldier's bark. He leads the charge himself, and his old legion recognises the starsteel halberd and lowers its spears. Mo Qing, on the hill, takes off his blindfold just long enough to watch.",
            aAff: 4,
            bAff: 3,
            righteous: 1,
            req: { flag: "b_lx_mq_told" },
          },
        ],
      },
      {
        title: "Blind Go",
        hook: "After the battle, Mo Qing has offered to teach Ling Xiao blind Go. Both men are blindfolded. Both have invited you to watch them cheat.",
        scene:
          "*The board sits between two blindfolded men, and neither of them has placed a stone where he said he would.* “Seven-four,” says Ling Xiao. *Mo Qing places a stone on seven-five.* “You said seven-four, young marshal, but you meant seven-five. It was written.” “It was not written. You moved it.” “Prove it.” *The marshal, who has never once lied to a superior, reaches across the board and moves the stone back with perfect calm.* “Seven-four,” he repeats. *The oracle bursts out laughing, a real laugh, and the sect's night watch turns to stare.*",
        restHours: 16,
        choices: [
          {
            label: "Swear them to each other as brothers, over the board.",
            outcome:
              "Two old men who were told what to do for centuries swear an oath that nobody ordered. Mo Qing says the stars approve. Ling Xiao says he doesn't care whether they approve. They are still playing at dawn, still cheating, still blindfolded.",
            aAff: 4,
            bAff: 4,
            aTrust: 2,
            bTrust: 2,
            righteous: 1,
          },
          {
            label: "Take a blindfold yourself and play the winner.",
            outcome:
              "You lose to Mo Qing, very narrowly, and beat Ling Xiao, very narrowly, and both of them are convinced you threw both games. You will never tell them. They spend a week trying to work it out, together, which was the point.",
            aAff: 3,
            bAff: 3,
            stones: 100,
          },
          {
            label: "Ask Mo Qing what the stars say about this game.",
            outcome:
              "The oracle tilts his head. “Nothing,” he says, surprised. “Nothing at all. This game is not in the Script.” Ling Xiao reaches over and squeezes his shoulder, once, with his gauntleted hand. “Then we'll play it badly,” he says, “and it'll be ours.”",
            aTrust: 3,
            bTrust: 4,
          },
        ],
      },
    ],
    epilogue:
      "Ling Xiao no longer reads the date on his gauntlet. Mo Qing no longer reads the stars before a game of Go. Both men call it progress. Both still cheat.",
  },

  /* ------------------------------------------------------------------ Shen Yi × Su Qingxue */
  {
    id: "b_two_brides_unwritten",
    a: "shenyi",
    b: "qingxue",
    title: "Brides of Nobody",
    summary: "Heaven wrote one of them for Jiang Wuya and the other for Lin Feng. Two saintesses decide what a fated bride does once she stops being fated.",
    kind: "sisters",
    minChapter: 9,
    minAffection: 50,
    steps: [
      {
        title: "Comparing Notes",
        hook: "Shen Yi and Su Qingxue have spent three nights writing down every 'fated' moment the Script arranged for them. They want you to check the list.",
        scene:
          "*Two scrolls lie side by side on the tea table, written in two equally perfect hands.* “One,” says Qingxue, tapping hers. “A rescue from a beast I could have killed myself. Two: an engagement nobody asked me about. Three: a waterfall.” *Shen Yi bows slightly over hers.* “This one also has a waterfall. And a rescue. And a 'chance meeting' in a moonlit garden, arranged, this one now realises, by four Tribunal elders and a very large lantern.” *They look at each other, and then, at exactly the same moment, both of them say, in tones of deep offence:* “The same waterfall?”",
        choices: [
          {
            label: "Confirm it with Fate Sight: the same waterfall.",
            outcome:
              "It is. Heaven reused the set. Qingxue laughs so hard she has to put down her teacup, and Shen Yi, who has never laughed at the Script in her life, starts to giggle, mortified, and cannot stop. By midnight they have found six more 'coincidences' Heaven recycled.",
            aAff: 3,
            bAff: 3,
            aTrust: 2,
            bTrust: 2,
          },
          {
            label: "Add a column: what each of you wanted instead.",
            outcome:
              "The second column takes much longer to fill. Shen Yi writes 'to choose my own sword-name'. Qingxue writes 'to lose a duel to someone who wasn't letting me win'. They read each other's columns twice, and do not need to say anything.",
            aTrust: 4,
            bTrust: 4,
            righteous: 1,
            setFlag: "b_sy_qx_wanted",
          },
          {
            label: "“Jiang Wuya, and whatever is left of Lin Feng. Shall I?”",
            outcome:
              "Qingxue says no at once; Shen Yi says nothing for slightly too long. They both look at you with the uneasy interest of women who were taught that wanting revenge was a stain. “Not yet,” says Qingxue at last. “Ask again later,” says Shen Yi.",
            aAff: 2,
            bAff: 1,
            demon: 1,
          },
        ],
      },
      {
        title: "The Bridal Robes",
        hook: "Shen Yi's bridal robes have come to Cloudpeak under Tribunal escort, with an order, sealed years ago and never cancelled, to wear them for Jiang Wuya. Qingxue wants to burn them. Shen Yi does not know what she wants.",
        scene:
          "*The robes hang in the Inner Pavilion, white and gold, embroidered with nine heavens and a groom's name Shen Yi has never once said aloud.* “They are very beautiful,” she says, formally. “This one was measured for them at fourteen.” *Qingxue stands beside her with a candle and an expression of cold intent.* “One: they are a leash. Two: they are a leash with pearls. Three: I'm going to set them on fire.” *Shen Yi catches her wrist, gently.* “...This one would like to burn them herself. Only, this one does not know whether she is allowed to want that.”",
        restHours: 24,
        choices: [
          {
            label: "“You're allowed. Burn them together.”",
            outcome:
              "They hold the candle between them. The silk goes up fast and bright, the groom's name last of all, and the Tribunal escort at the gate watches the smoke rise and decides, wisely, to report that the robes were lost in transit.",
            aTrust: 4,
            bTrust: 3,
            righteous: 2,
            setFlag: "b_sy_qx_burned",
          },
          {
            label: "Have the Forge recut them into duelling robes.",
            outcome:
              "The forge-hands take one look, argue happily for an hour, and turn a wedding into two fighting robes, white and gold, sleeves bound for the sword. Shen Yi puts hers on and stares at the mirror as though meeting a stranger she likes.",
            aAff: 4,
            bAff: 3,
            stones: 100,
          },
          {
            label: "Send them back to the Citadel, worn by a hired illusionist.",
            outcome:
              "The illusionist, a fox-spirit from the border fairs, is delighted. She walks the Citadel's terraces for an evening as a perfect copy of the bride and has four Tribunal elders bowing to a potted plum tree. Qingxue cannot breathe for laughing. Shen Yi is horrified, then guilty, then helplessly, wickedly pleased.",
            aAff: 3,
            bAff: 4,
            demon: 2,
            req: { alignment: ["villain", "demon"] },
          },
          {
            label: "[Dread] Ask the Tribunal escort to cancel the order.",
            outcome:
              "You ask the escort captain, very courteously, whether the order is still in force. He looks at your face, breaks the seal himself, writes 'void' across it in his own hand and asks leave to go home. Qingxue watches him go. “Point one: that was not courteous. Point two: it was perfect.” Shen Yi holds the voided order very carefully, like something newly hatched. “This one is no longer ordered to want anything. That is... rather frightening.”",
            aAff: 3,
            bAff: 3,
            demon: 1,
            req: { minDread: 80 },
          },
        ],
      },
      {
        title: "The Duel They Were Never Allowed",
        hook: "Both saintesses were forbidden to duel anyone of rank: the Script reserved their first real defeat for their heroes. They have asked you to referee their first honest fight.",
        scene:
          "*Snow falls on the Martial Arena, and two women in white stand at opposite ends, frost blade and Nine-Heavens sword raised.* “This one requests that you do not hold back,” says Shen Yi. *Qingxue's ears are already scarlet with anticipation.* “I was going to ask you the same. One: no holding back. Two: no letting me win.” *The first exchange is so fast that the snow stops falling between them. The second is faster. By the tenth, both are laughing breathlessly, ribbons cut, hair loose, and neither has given an inch.*",
        req: { minAffection: 58 },
        restHours: 20,
        choices: [
          {
            label: "Call the duel when one of them truly wins.",
            outcome:
              "It takes two sticks of incense. Qingxue wins by a hair's breadth, a frost-edge at Shen Yi's throat, and her face as she realises it was real, that nobody let her, is the happiest you have ever seen it. Shen Yi lies in the snow and says, glowing, “This one has lost. This one would like to lose again tomorrow.”",
            aAff: 3,
            bAff: 4,
            aTrust: 2,
            bTrust: 3,
          },
          {
            label: "Let it run until neither can stand.",
            outcome:
              "They fight until both swords are dropped and both saintesses lie in the snow side by side, steaming, gasping, laughing at the sky. “Draw,” says Qingxue. “Draw,” says Shen Yi, and reaches over, and takes her hand, and neither of them lets go when you bring the blankets.",
            aAff: 4,
            bAff: 4,
            setFlag: "b_sy_qx_draw",
          },
          {
            label: "Step in and fight both of them at once.",
            outcome:
              "They glance at each other, and for the first time they move as one: two fated brides against the Script's villain, perfectly in step. They don't beat you. They come closer than anyone has in years, and they spend all supper discussing how to do better next time.",
            aAff: 3,
            bAff: 3,
            stones: 120,
          },
        ],
      },
      {
        title: "A Rite of Their Own",
        hook: "There is no rite under Heaven for what they have become. Shen Yi has written one, and wants you to witness it.",
        scene:
          "*At dawn, on the edge of the Cloudpeak cliffs, the two saintesses kneel facing each other in plain white, as if before a duel or a wedding, and it is not quite either.* “By the Pavilion's rites there is no ceremony for this,” says Shen Yi. “So this one has written a new one.” *Qingxue holds out her sword hilt-first; Shen Yi does the same.* “One,” says Qingxue softly, “we were written as somebody's bride. Two: we were never asked. Three…” *She looks at you, then back at Shen Yi, and leaves the third unsaid, because it is theirs.*",
        restHours: 36,
        choices: [
          {
            label: "Witness their oath as sworn sisters of the sword.",
            outcome:
              "They exchange swords and vows: never again to be fated, never again to let the other be. When they rise, the cliff wind takes the last loose ribbons from their hair and carries them over the clouds. Shen Yi bows to you, formally and far too low, and then hugs you, which she has never done.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "“Write in what each of you wanted. Then do it.”",
            outcome:
              "Shen Yi takes up a brush and gives herself a sword-name of her own choosing, the first in her life: Unbidden. Qingxue asks you, very seriously, for a duel she might lose, then she asks Shen Yi for one too. You give her both before breakfast.",
            aAff: 4,
            bAff: 4,
            aTrust: 2,
            bTrust: 2,
            req: { flag: "b_sy_qx_wanted" },
          },
          {
            label: "“And the third vow?” Ask, smiling.",
            outcome:
              "They look at each other. Shen Yi turns crimson to the collar. Qingxue, very composed, says, “The third vow is private,” and then, as you leave, you hear Shen Yi whisper, “...and the next waterfall Heaven puts in front of us, we push someone else under it,” and Qingxue laugh, and you decide the rite has gone exactly as written, by them.",
            aAff: 3,
            bAff: 3,
            stones: 80,
          },
        ],
      },
    ],
    epilogue:
      "Two saintesses who were written as somebody's bride now spar every morning on the cliff, swords crossed and unwritten. Heaven reuses its waterfalls; it has not managed to reuse them.",
  },

  /* ------------------------------------------------------------------ Hua Qing × Gu Qingcheng */
  {
    id: "b_the_missing_page",
    a: "huaqing",
    b: "qingcheng",
    title: "The Missing Page",
    summary: "Gu Qingcheng walked out of the Upper Court with the cipher ledgers. Empress Hua Qing believes she sold one page to the Patriarch. One page is missing.",
    kind: "enemies",
    minChapter: 9,
    minAffection: 50,
    steps: [
      {
        title: "Folio Thirty-Seven",
        hook: "The Empress has come to Cloudpeak to inspect the stolen ledgers. They are complete except for folio thirty-seven, and she says that page proves Qingcheng sold her to Patriarch Cang.",
        scene:
          "*The red-bound ledgers lie open on your council table, and Hua Qing turns their pages with one gloved finger, as if they might stain.* “Folio thirty-six. Folio thirty-eight.” *She lifts her eyes.* “Folio thirty-seven recorded my private cipher. Nine years ago the Patriarch learned it, the same season a certain concubine-designate walked out of his house, and I have known ever since who carried it to him.” *Gu Qingcheng sets down the teapot with a click like an abacus bead.* “Your Majesty keeps excellent accounts of her grudges. Less excellent accounts of her pages. I never had folio thirty-seven.” *Neither woman blinks. The tea between them is going cold for the third time today.*",
        choices: [
          {
            label: "“I'll find the page. Until then, neither of you is guilty.”",
            outcome:
              "The Empress inclines her head a precise quarter-inch: a ruler granting a stay of execution. Qingcheng's smile is perfectly courteous and does not reach her eyes. Both of them, separately, send you their own list of suspects before nightfall. Both lists begin with the other's name.",
            aTrust: 3,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Ask Qingcheng privately whether she's lying.",
            outcome:
              "In the corridor she turns to you, and for a moment the courtly mask slips. “My lord. I have lied to you about many small things, and never about her.” Then the mask is back. “Ask me what I am owed instead. The answer is longer.”",
            aAff: -1,
            bAff: 3,
            bTrust: 3,
            setFlag: "b_hq_gq_believed",
          },
          {
            label: "Price the ledgers. The Empress wants them back.",
            outcome:
              "You name terms. Hua Qing's eyes narrow to slits of ancient amusement; she pays a deposit in Upper Realm jade without arguing, which is the most frightening thing she could have done. Qingcheng watches the jade change hands like a merchant watching someone sell her house.",
            aAff: 2,
            bAff: -3,
            stones: 280,
            demon: 1,
          },
        ],
      },
      {
        title: "The Chronicler Looked Away",
        hook: "Qing Mo's archive in the Upper Court kept a copy of every ledger page. An archivist there will sell the trail of folio thirty-seven, for a price.",
        scene:
          "*The two women ride in the same lacquered carriage up to the Citadel because you have left them no choice, and the silence inside could cut glass.* “You were fourteen,” says Hua Qing suddenly, looking out of the window. “When you came to court.” “I was sixteen when you gave me to Cang's household like a jade ornament,” says Qingcheng pleasantly, “to buy a decade of peace. Yes.” *The archivist at the Citadel waits with an ink-stained palm held out.* “Folio thirty-seven was removed,” he whispers, “two days after the concubine-designate left. By a Tribunal seal. Not hers.”",
        req: { stones: 1500 },
        restHours: 24,
        choices: [
          {
            label: "Pay him and let the Empress hear it all.",
            outcome:
              "He names the seal: Cardinal Yin's, on Patriarch Cang's order. Hua Qing's hand closes on the carriage rail until the lacquer creaks. For nine years she has hated the wrong woman, and in three thousand years she has never once been wrong for nine. She does not speak for the whole ride home.",
            aTrust: 3,
            bTrust: 3,
            righteous: 2,
            setFlag: "b_hq_gq_truth",
          },
          {
            label: "Pay him to tell the Empress a gentler version.",
            outcome:
              "He tells her the page was 'lost in a fire'. Hua Qing is not satisfied, but she is no longer certain, and uncertainty is a crack you can widen. Qingcheng looks at you sidelong, understanding exactly what you bought, and says nothing.",
            aAff: 1,
            bTrust: -1,
            stones: 100,
            req: { alignment: ["villain", "neutral"] },
          },
          {
            label: "Have Qingcheng question him. She knows the court.",
            outcome:
              "Qingcheng has him talking in four sentences and weeping in six. She extracts the seal, the date and the name of the clerk who carried the page to the Cardinal. Hua Qing watches her work with an expression very close to professional admiration.",
            aAff: 2,
            bAff: 3,
            bTrust: 2,
            setFlag: "b_hq_gq_truth",
          },
        ],
      },
      {
        title: "What It Cost",
        hook: "The truth is out: Cang framed Qingcheng. The Empress has asked for a private audience with the woman she wronged, and asked you to stand at the door.",
        scene:
          "*The Empress of the Upper Heavens stands, which she almost never does, at the window of your study.* “I do not apologise,” says Hua Qing. “In three thousand years I have never found it useful.” *Qingcheng waits, ledger under her arm, perfectly composed.* “Then Your Majesty may tell me what she would do about it instead. I've heard that's how you speak.” *Hua Qing turns one of her rings, all the way round, and back.* “I would give you the cipher of the Cloud Throne,” says Hua Qing at last, quietly. “The new one. The one nobody has. So that you can never again be blamed for knowing a thing you did not know.” *Qingcheng's hand tightens on the ledger until her knuckles whiten.*",
        req: { flag: "b_hq_gq_truth" },
        restHours: 30,
        choices: [
          {
            label: "“Majesty. Say the word anyway. Once.”",
            outcome:
              "Three thousand years of pride hold for a heartbeat, then give. “...Forgive me.” It is barely audible. Qingcheng closes her eyes, and when she opens them she says, “I'll think about it,” which from her is more generous than any treaty. The cipher changes hands.",
            aAff: 2,
            aTrust: 4,
            bAff: 3,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Let Qingcheng name her own price.",
            outcome:
              "Her terms are long, precise and devastating: the cipher, a seat on the Cloud Throne's privy council, the right to refuse the Empress three times without cause, and the original record of her sixteen-year-old self's transfer, to burn. Hua Qing accepts every clause. She seems almost relieved to be charged properly.",
            aTrust: 3,
            bAff: 4,
            bTrust: 3,
            stones: 150,
          },
          {
            label: "“Two women Cang robbed. Collect from him together.”",
            outcome:
              "The Empress and the spymistress look at each other, and a slow, identical coldness spreads across both faces. By morning they have drafted a plan to bankrupt Patriarch Cang's household down to its last hairpin. Neither has forgiven the other. Neither has to, for this.",
            aAff: 3,
            bAff: 3,
            demon: 2,
          },
          {
            label: "“She told me she never lied to me about you.”",
            outcome:
              "Hua Qing looks at Qingcheng, then at you, and understands that the spymistress defended her name to the one man whose opinion she guards. Something in the Empress's posture gives way. “Then I was the only liar in this account,” she says. Qingcheng, for once, has no ready answer.",
            aTrust: 4,
            bAff: 4,
            bTrust: 3,
            req: { flag: "b_hq_gq_believed" },
          },
          {
            label: "[Renown] Offer to proclaim her innocence in your name.",
            outcome:
              "You offer Cloudpeak's heralds: every province will hear, under your name, that Gu Qingcheng never carried folio thirty-seven, and the provinces believe what your name tells them. Hua Qing turns from the window. “You would make my error a ballad.” Qingcheng's grip on the ledger eases. “My lord, I have been a rumour for nine years. I should like, for once, to be news.” The Empress turns her teacup a full circle on its saucer, then takes out her own seal and sets it beside yours on the herald's scroll.",
            aAff: 2,
            bAff: 4,
            righteous: 1,
            req: { minRenown: 80 },
          },
        ],
      },
      {
        title: "Paid in Full",
        hook: "Qingcheng has opened a new page in her red ledger with the Empress's name at the top. She wants you present when she decides what to write under it.",
        scene:
          "*The ledger lies open in lamplight, brush wet, page blank but for one name.* “Eighteen years,” says Qingcheng, “I kept her account. Every slight, with interest.” *Hua Qing, across the table, sits very upright.* “And now?” “Now the principal is repaid. The interest...” *Qingcheng taps the brush against the inkstone, measuring.* “The interest I'm told I should forgive. My lord? You are the only man I let audit me.”",
        restHours: 20,
        choices: [
          {
            label: "“Write ‘Paid in full.’ Close the book.”",
            outcome:
              "She writes it in her finest hand and closes the ledger. Hua Qing exhales, a sound nobody in the Upper Heavens has ever heard. The two of them drink a single cup of wine together, standing, like generals after a war, and part as something not quite friends and no longer enemies.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "“Keep the account open. Interest keeps her honest.”",
            outcome:
              "Qingcheng smiles slowly. Hua Qing's eyebrow climbs a fraction, then she laughs, a dry crack like ice in spring. “Good,” says the Empress. “I'd have despised you if you'd forgiven me cheaply.” The ledger stays open. They will be sparring over it for the next three centuries, and enjoying it.",
            aAff: 3,
            bAff: 3,
          },
          {
            label: "Take the ledger yourself. Both their debts are yours now.",
            outcome:
              "Your hand comes down on the open book. Two of the cleverest women in the Upper Realm look up at you, then at each other, and recognise, together, that they have just been audited. Qingcheng's eyes go dark with something possessive and delighted. The Empress says, “Ah. So that is what you wanted more.”",
            aAff: 3,
            bAff: 4,
            aTrust: -1,
            stones: 200,
            req: { alignment: ["villain", "demon"] },
          },
        ],
      },
    ],
    epilogue:
      "Folio thirty-seven has been rewritten in Gu Qingcheng's hand and sealed with the Empress's new cipher. Each of them holds half the key, and neither has yet found a reason to burn it.",
  },

  /* ------------------------------------------------------------------ Ye Mo × Hua Qing */
  {
    id: "b_poison_ink_treaty",
    a: "yemo",
    b: "huaqing",
    title: "The Poison-Ink Treaty",
    summary: "One empress above the clouds, one beneath the earth. Their thousand-year treaty expires at midnight, and both have insisted on renewing it at your table.",
    kind: "rivals",
    minChapter: 9,
    minAffection: 55,
    steps: [
      {
        title: "Two Inkstones",
        hook: "The treaty between the Upper Heavens and the Velvet Abyss must be re-signed tonight on neutral ground. Each empress has brought her own inkstone. Both inkstones are poisoned.",
        scene:
          "*Two empresses sit at either end of your longest table, and between them lies a treaty scroll a thousand years old.* *Ye Mo sets down an inkstone of black jade.* “We brought our own. Hospitality can be so unreliable.” *Hua Qing sets down an inkstone of white jade.* “As did I. One cannot be too careful when the other party is a viper.” *Through Fate Sight you can see both inks shimmer: nightshade in the black, heart-stopping frost-lotus in the white. Both empresses are watching you, not each other, waiting to see whether you noticed.*",
        choices: [
          {
            label: "Swap the inkstones with a smile.",
            outcome:
              "You slide each empress the other's inkstone. There is a long, delicious pause. Then Ye Mo laughs, low and genuinely delighted, and Hua Qing's mouth twitches. Both antidotes come out of both sleeves at the same moment. The treaty is signed in perfect safety and mutual disgust.",
            aAff: 3,
            bAff: 3,
            stones: 100,
          },
          {
            label: "Provide your own clean ink. “On my table, nobody dies.”",
            outcome:
              "Both empresses look faintly disappointed, as if you had cancelled a festival. They sign. Afterwards, Ye Mo murmurs, “How dull of you,” and Hua Qing says, “How sensible,” and both of them, separately, think better of you for it.",
            aTrust: 3,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Dip a finger in each and taste them. Calmly.",
            outcome:
              "Your Dao body swallows both poisons like plum wine. Two empresses, who have outlived every assassin sent after them, stare at you with identical expressions of rapt interest. “I,” says Ye Mo, dropping the imperial 'we', “am going to need to know how you did that.”",
            aAff: 4,
            bAff: 2,
            demon: 1,
            setFlag: "b_ym_hq_tasted",
          },
        ],
      },
      {
        title: "Whose Cardinal",
        hook: "Cardinal Yin has been found hiding in a Velvet Abyss salt mine under an Upper Tribunal pardon. Both empresses claim the right to his head.",
        scene:
          "*The Cardinal kneels in chains in your courtyard, sweating through his silks, and two empresses stand over him like weather systems.* “He raised a boy to overthrow us,” says Ye Mo. “The head is ours by right of grievance.” “He served the Patriarch in my court,” says Hua Qing. “The head is mine by right of jurisdiction.” *Cardinal Yin looks up at you with naked pleading.* “Sovereign! Surely a righteous man…” *Both empresses, in perfect unison: “Be quiet.”*",
        restHours: 24,
        choices: [
          {
            label: "Hold a proper trial before both thrones.",
            outcome:
              "You try him under both laws at once. He is found guilty under the Abyss's and the Heavens' alike, which has never before happened to anyone. Ye Mo and Hua Qing pass sentence together, in alternating sentences, and do not once interrupt each other. It is the most cooperative thing either has done in a thousand years.",
            aTrust: 3,
            bTrust: 4,
            righteous: 3,
          },
          {
            label: "Split him: the Abyss takes his head, Heaven his records.",
            outcome:
              "A perfectly fair solution, and both empresses hate it equally, which is how you know it is fair. Ye Mo gets her revenge; Hua Qing gets every secret the Cardinal ever kept for Cang. Each is privately convinced she got the better half.",
            aAff: 2,
            bAff: 2,
            stones: 150,
          },
          {
            label: "Keep him. Alive. A Cardinal is worth more breathing.",
            outcome:
              "Two empresses turn to look at you with expressions of profound, ancient appreciation. “Of course,” says Hua Qing. “Leverage.” “Of course,” says Ye Mo. “Bait.” The Cardinal is led away to your Shadow Hall weeping with relief, which neither empress has the heart to tell him is premature.",
            aAff: 3,
            bAff: 3,
            demon: 2,
            req: { alignment: ["villain", "demon"] },
          },
          {
            label: "[Dread] Ask the Cardinal, kindly, to choose his court.",
            outcome:
              "You crouch beside Cardinal Yin and ask him, very kindly, which court he would prefer; he looks into your face for one heartbeat and begs to be given to either empress, at once, whichever is quicker. Ye Mo laughs, low and delighted. “Oh, Villain. He would rather have us than you.” Hua Qing smooths her sleeve. “Then the Heavens yield jurisdiction, this once. Let the record show he chose by terror; it spares us a trial.”",
            aAff: 4,
            bAff: 2,
            demon: 2,
            req: { minDread: 80 },
          },
        ],
      },
      {
        title: "The Third Signature",
        hook: "The empresses have rewritten the treaty from the first clause. They both want a third name on it: yours, as guarantor of a peace between Heaven and the Abyss.",
        scene:
          "*The new treaty is short; neither empress believes in long documents she did not draft alone.* *Ye Mo leans back, chin in hand.* “We have agreed on a great deal tonight, Hua Qing. It is unsettling.” “It is,” says Hua Qing, “three thousand years overdue.” *They both look at you, and the look is the same: not two rulers asking a favour, but two very old women who have decided, independently and to their mutual alarm, to trust the same man.* “Sign,” says Ye Mo. “Or we'll start poisoning things again just to feel normal.”",
        restHours: 36,
        choices: [
          {
            label: "Sign as guarantor of peace between them.",
            outcome:
              "Three signatures, clean ink. Ye Mo pours, Hua Qing accepts, and for a full minute the two empresses drink without a single barbed remark. Then Ye Mo says, “Your crown is crooked,” and Hua Qing says, “Your silk is thin,” and all is right with the world.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Sign as sovereign over both, not guarantor.",
            outcome:
              "You write your name above theirs, not below. The ink glows. Ye Mo's eyes widen, then go heavy-lidded and dangerous with pleasure. Hua Qing reads the line twice, and says, very drily, “Presumptuous,” and does not ask you to strike it out.",
            aAff: 4,
            bAff: 3,
            aTrust: -1,
            bTrust: -1,
            demon: 1,
            req: { alignment: ["demon", "villain"] },
          },
          {
            label: "Sign first, in her nightshade ink.",
            outcome:
              "You dip your brush in Ye Mo's nightshade and sign without a tremor. The Empress of the Abyss laughs aloud, really laughs, and the Empress of the Heavens hides a smile behind her sleeve. “Showman,” they say, together, and then look at each other, horrified to have agreed.",
            aAff: 4,
            bAff: 4,
            req: { flag: "b_ym_hq_tasted" },
          },
        ],
      },
    ],
    epilogue:
      "The poison-ink treaty hangs framed in your study, signed three times. The two empresses still insult each other at every council. They have started arriving early to do it.",
  },

  /* ------------------------------------------------------------------ Chi Yue × Chi Lian */
  {
    id: "b_ember_and_wound",
    a: "chiyue",
    b: "chilian",
    title: "The Ember and the Wound",
    summary: "The grandmother who tore the sky and the granddaughter she left in a gorge. They are speaking again. Now comes the harder part: the woman neither of them will name.",
    kind: "mentor",
    minChapter: 11,
    minAffection: 55,
    steps: [
      {
        title: "Three Hundred Gifts",
        hook: "Chi Yue has begun sending Chi Lian one gift for every birthday she missed: three hundred of them. Chi Lian has thrown forty into the hot spring so far.",
        scene:
          "*A jade comb, a pair of slippers sized for a child, a sword made of red coral: they float in the steaming water of Chi Lian's spring like an ugly little shipwreck.* “Number forty-one,” says Chi Lian languidly, holding up a painted fan between two fingers. “For my eighty-third birthday. A fan. As if I'd let anyone see me cool down.” *She flicks it into the water.* *On the rocks above, Chi Yue lounges in crimson silk and watches it sink with complete serenity.* “Number forty-two is a mountain, little ember,” she says. “I'd advise against throwing that one.”",
        choices: [
          {
            label: "Fish the gifts out of the spring, one by one.",
            outcome:
              "You wade in to your waist and start pulling them out. Chi Lian watches you, then sighs theatrically, then gets in to help, and somewhere around the coral sword she starts reading the little cards attached. They are all in the same hand. Every one says ‘I remembered.’",
            aTrust: 3,
            bTrust: 4,
            righteous: 1,
            setFlag: "b_cy_cl_cards",
          },
          {
            label: "“Matriarch. Stop buying her. Talk to her.”",
            outcome:
              "Chi Yue looks at you for a long, unreadable moment: thirty thousand years of looking. Then she takes off her shoes, sits on the rock beside the water and puts her feet in, and says, to the steam, “Your mother loved fans.” Chi Lian stops throwing things.",
            aAff: 2,
            bAff: 3,
            aTrust: 3,
          },
          {
            label: "Accept number forty-two. Cloudpeak could use a mountain.",
            outcome:
              "Chi Yue laughs and snaps her fingers, and a small but very real mountain arrives behind the Spirit Vein the next morning, rich with ore. Chi Lian is outraged that you have been bribed more effectively than she has. She starts keeping the gifts out of pure competitiveness.",
            aAff: 3,
            bAff: 1,
            stones: 300,
          },
        ],
      },
      {
        title: "Her Mother's Name",
        hook: "Chi Lian has finally asked the question: how did her mother die? Chi Yue has gone dangerously quiet, and asked you to be there when she answers.",
        scene:
          "*The spring is almost still for once, the steam low and grey.* “Chi Xia,” says Chi Yue. It is the first time anyone has said the name aloud in three hundred years. “My daughter. Your mother. When she followed me into the Eclipse, Heaven's eye turned on our blood, and on the child she had left in a gorge. Somebody had to hold the wound open long enough to draw its gaze away from you.” *Chi Lian's face is perfectly composed and completely white.* “You let her.” “She didn't ask my leave, child. She never did.” *The Matriarch's hands are not quite steady.* “She was very like you.”",
        restHours: 30,
        choices: [
          {
            label: "Stay silent. Let them grieve together, finally.",
            outcome:
              "Neither of them weeps; they are both far too proud. But Chi Lian moves along the rock, inch by inch, until her shoulder touches her grandmother's, and Chi Yue does not move away, and the spring steams around them like breath held since Chi Xia left, and let go.",
            aTrust: 4,
            bTrust: 4,
            righteous: 1,
          },
          {
            label: "Ask Chi Lian what she'd say to her mother now.",
            outcome:
              "She thinks so long the water cools. Then, to the steam: “That I didn't let anyone tame me. Not Heaven's flower-boy. Not anyone.” She glances at you and adds, with a flicker of her old wickedness, “Almost anyone.” Chi Yue laughs, wet and startled.",
            aAff: 3,
            bAff: 4,
          },
          {
            label: "“Is the wound she held still open? Could it be used?”",
            outcome:
              "Both women turn to you, and the grief in their faces sharpens into something older and much more dangerous. “Yes,” says Chi Yue softly. “It is the way to the Scribe.” Chi Lian's eyes go crimson. “Then my mother's death,” she says, “is going to be very expensive for Heaven.”",
            aAff: 3,
            bAff: 2,
            demon: 2,
            setFlag: "b_cy_cl_wound",
          },
        ],
      },
      {
        title: "The Voice in the Steam",
        hook: "The Scribe has answered: Chi Xia's voice is calling out of the steam, asking her daughter and mother to come home through the wound in the sky. It is a Correction.",
        scene:
          "*At midnight the hot spring begins to sing, a woman's voice, warm and amused and impossible.* “Little ember. Mother. The door's open. Come through. It doesn't hurt.” *Chi Lian is already wading toward the centre, eyes glassy.* *Chi Yue stands at the edge, and all thirty thousand of her years settle on her at once, like frost on a window.* “It is her voice,” she says hoarsely. “He kept it. He kept her voice, to use on us.” *Above the spring, a thin red seam opens in the night sky.*",
        restHours: 40,
        choices: [
          {
            label: "Wade in and hold Chi Lian back.",
            outcome:
              "You catch her at the centre of the spring, and she fights you like a wildcat, and then all at once she stops, clinging and shaking. Chi Yue closes the seam with a gesture that cracks the rocks for a hundred paces. Afterward the old woman sits down hard on the ground and does not speak until dawn.",
            aTrust: 3,
            bAff: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Let Chi Lian answer the voice. Truthfully.",
            outcome:
              "Chi Lian stops in the water. “You're not her,” she tells the steam. “She'd have called me 'brat'. And she'd have told me to stay.” The voice falters, and the counterfeit tears like wet paper. Chi Yue looks at her granddaughter with an expression of fierce, astonished pride.",
            aAff: 4,
            bAff: 3,
            bTrust: 3,
          },
          {
            label: "Trace the voice back to the Scribe and steal what's left.",
            outcome:
              "You follow the false voice up through the seam with Fate Sight and rip loose the luck Heaven spent building it. The counterfeit dies screaming in a voice that is no longer Chi Xia's. Both women watch you do it with identical, savage satisfaction.",
            aAff: 3,
            bAff: 3,
            demon: 3,
            stones: 250,
            req: { flag: "b_cy_cl_wound" },
          },
        ],
      },
      {
        title: "A Family Lesson",
        hook: "Chi Yue has offered to teach Chi Lian the one art she has never taught anyone: how to tear the sky. Just a little. Over the hot spring.",
        scene:
          "*Grandmother and granddaughter stand in the steaming water up to their waists, and Chi Yue guides Chi Lian's hand upward, palm flat against the night.* “You don't push, little ember. Heaven is a very old silk. You find where it's already thin.” *Chi Lian's fingers tremble, and for once she doesn't hide it.* “And if I tear too much?” “Then we'll have a new constellation and a very angry Scribe. I've survived worse.” *A crack of red light opens above the spring, no wider than a hand, and through it shine stars that no one in the Nine Provinces has ever seen.*",
        req: { minAffection: 65 },
        restHours: 48,
        choices: [
          {
            label: "Name the new stars after Chi Xia.",
            outcome:
              "Chi Lian says the name first this time, without being asked. The little red tear stays open, a window over the hot spring where three generations' worth of starlight falls into the water. Chi Yue does not say anything. She puts her arm round her granddaughter, and keeps it there.",
            aTrust: 4,
            bTrust: 5,
            righteous: 2,
          },
          {
            label: "“Teach her everything. Cloudpeak needs two sky-breakers.”",
            outcome:
              "Chi Yue's slow grin is thirty thousand years wide. The lessons go on for a month, and they are terrifying, and the Scribe's gold ink stains every sky over Cloudpeak with frantic corrections. Chi Lian has never looked happier. “Family business,” she purrs at you.",
            aAff: 3,
            bAff: 4,
            demon: 2,
          },
          {
            label: "Slip into the water between them and look at the stars.",
            outcome:
              "The spring is far too hot for a mortal body and just right for yours. Chi Lian leans back against your chest; Chi Yue, unhurried, rests an elbow on your shoulder; and the three of you watch new stars appear in a sky that was never meant to have them. Nobody hurries to get out.",
            aAff: 4,
            bAff: 4,
            stones: 120,
            req: { flag: "b_cy_cl_cards" },
          },
          {
            label: "[Eternal Dao Monarch] Hold the torn sky's edges for her.",
            outcome:
              "You raise one hand beside theirs and take the weight of the sky at the tear's edges, so the old silk cannot run, and Chi Lian, trembling, tears wider than she meant to and nothing breaks. Chi Yue looks up at your hand in Heaven's fabric with something close to envy. “Thirty thousand years, boy, and I never had anyone to hold the other end.” Chi Lian lets out a long, shaky breath. “Show-off. ...Keep holding.”",
            aAff: 3,
            bAff: 4,
            req: { realmIndex: 13 },
          },
        ],
      },
    ],
    epilogue:
      "Above Chi Lian's hot spring there is a small red tear in the sky, and through it, stars nobody else can name. Two women sit under it most nights, arguing, and do not keep count of the days any more.",
  },

  /* ------------------------------------------------------------------ Chi Yue × Ye Mo */
  {
    id: "b_only_a_chair",
    a: "chiyue",
    b: "yemo",
    title: "A Chair Is Only a Chair",
    summary: "Long ago Chi Yue told a young Ye Mo that thrones are only chairs. Twelve centuries on the obsidian throne later, the Empress has come for a rematch.",
    kind: "mentor",
    minChapter: 11,
    minAffection: 55,
    steps: [
      {
        title: "The Floor Is Comfortable",
        hook: "The Empress of the Velvet Abyss has taken your seat at the head of the council table. Matriarch Chi Yue has sat on the floor. The rest of the council is afraid to sit at all.",
        scene:
          "*Ye Mo lounges in your high seat, chin on her hand, imperial and very slightly flushed.* “We have been waiting eleven hundred years, Matriarch, to sit higher than you.” *Chi Yue, sprawled on a cushion on the floor, pours herself wine.* “And how is it?” “...Exactly as uncomfortable as you said it would be.” *Chi Yue laughs, low and fond.* “I told you when you were a pup with sharp teeth: thrones are only chairs, and chairs are where people come to stab you. Nobody ever stabs a woman on the floor. Too much bending.” *Ye Mo's eyes slide to you, glittering.* “Villain. Settle this. Who sits where?”",
        choices: [
          {
            label: "Sit on the floor beside Chi Yue.",
            outcome:
              "Ye Mo stares down at the two of you from her stolen height, her hundred clasps catching the lamplight. Then, with tremendous dignity, she descends, sits on the floor too, and holds out her cup. Chi Yue fills it. The council finally sits down, mostly on the floor, out of sheer bewilderment.",
            aAff: 3,
            bAff: 3,
            aTrust: 2,
            bTrust: 2,
          },
          {
            label: "Lift Ye Mo out of your chair and take it back.",
            outcome:
              "You lift the Empress bodily out of your seat and set her on her feet. Chi Yue applauds slowly. Ye Mo, who has not been moved against her will in twelve centuries, looks at you with an expression of dawning, dangerous fascination and says, in the first person, “Do that again and I'll have to marry you.”",
            aAff: 3,
            bAff: 4,
            demon: 1,
          },
          {
            label: "Have a second high seat brought, exactly the same height.",
            outcome:
              "Ye Mo considers the matching chair, then Chi Yue, then you. “Ah,” she says, “two equal thrones. How very Hua Qing of you.” She takes the new one anyway. Chi Yue stays on the floor and wins the argument by not taking part in it.",
            aTrust: 3,
            bTrust: 2,
            righteous: 1,
          },
          {
            label: "[Dread] Stand beside your chair, and wait.",
            outcome:
              "You say nothing; you only stand beside your own high seat, and the council forgets how to breathe. Ye Mo holds out three heartbeats longer than anyone else alive could, then rises, laughing under her breath. “Villain. You do that better than I do.” Chi Yue raises her cup from the floor. “Told you, pup. Chairs are only where people come to loom at you.”",
            aAff: 3,
            bAff: 3,
            demon: 1,
            req: { minDread: 80 },
          },
        ],
      },
      {
        title: "Who Stands First",
        hook: "Chi Yue has proposed a game: each will try to make the other stand up, by any means short of violence. The loser owes the winner one honest answer.",
        scene:
          "*They sit facing each other on two cushions in the middle of your Inner Pavilion, and the game has been going for six hours.* *Ye Mo has tried flattery, scandal and a forged letter from a dead Immortal Monarch. Chi Yue has tried boredom, an anecdote about the fall of an empire, and asking whether Ye Mo's earrings were stolen back from Mei Ying yet.* “They were not,” Ye Mo admits through her teeth, not rising. *Chi Yue yawns and does not rise either.* “You have improved, pup. Three hundred years ago you'd have thrown the table.” “Twelve hundred,” says Ye Mo. “And it was a very good table.”",
        restHours: 22,
        choices: [
          {
            label: "Walk in and ask them both to stand for you.",
            outcome:
              "They rise at the same instant, out of pure reflex, and then look at each other in horror. “Draw,” says Chi Yue at last, laughing. “Each owes the other an answer.” Ye Mo asks hers first: “Did you ever think I would be good at it?” “Yes,” says Chi Yue. “That's why I warned you.”",
            aAff: 3,
            bAff: 3,
            aTrust: 3,
            bTrust: 3,
          },
          {
            label: "Whisper to Ye Mo how to win.",
            outcome:
              "She listens, then turns to Chi Yue and says, quite casually, “Your granddaughter is in the courtyard.” Chi Yue is on her feet before the sentence ends. Ye Mo laughs until she has to lie down. “One honest answer, Matriarch. Why did you really leave the Upper Heavens in ruins?” The answer takes all night.",
            aAff: -1,
            bAff: 4,
            stones: 100,
          },
          {
            label: "Whisper to Chi Yue how to win.",
            outcome:
              "Chi Yue leans forward and murmurs something about the night Ye Mo was crowned. Ye Mo goes scarlet, stands up and walks out. She comes back an hour later, sits, and says, “Ask your question.” “Are you happy, pup?” says Chi Yue. The Empress unfastens one clasp of her sleeve, then fastens it again, and only then answers.",
            aAff: 4,
            bTrust: -1,
            setFlag: "b_cy_ym_question",
          },
        ],
      },
      {
        title: "After the Throne",
        hook: "Ye Mo has come to Chi Yue with a question she has never asked anyone: what she should do with her throne when the Script is gone.",
        scene:
          "*On the edge of the broken sky, Chi Yue's scarlet throne hangs over nothing, and the Matriarch is sitting beside it on the rubble rather than in it.* *Ye Mo stands with her arms folded against the wind.* “When the Scribe falls, there will be no Script to cast us as obstacles. No heroes to overthrow us. Just... the Abyss, and a chair.” *She does not look at her old teacher.* “You left yours. Was it worth it?” *Chi Yue considers the throne, the sky, and the little figure of you climbing up the rubble toward them.* “I left mine to go somewhere more interesting,” she says. “Ask him what he's doing next.”",
        restHours: 40,
        choices: [
          {
            label: "“Keep the throne. Rule by choice, not by Script.”",
            outcome:
              "Ye Mo fastens one of her clasps, then the next. Then she nods once, sharply, the way she signs decrees. “Then we will make the Abyss a court worth being bored in.” Chi Yue raises a cup to her. It is, she remarks, the first throne she has ever toasted.",
            aTrust: 3,
            bTrust: 4,
            righteous: 1,
          },
          {
            label: "“Leave it with Mei Ying for a while. Come travel.”",
            outcome:
              "The Empress laughs aloud at the idea of the fox on the obsidian throne, then stops laughing, because it is the first time in twelve centuries that she has wanted to do something. Chi Yue's smile says she saw this ending a long time ago.",
            aAff: 3,
            bAff: 4,
          },
          {
            label: "“Sit beside mine instead. Thrones look better in pairs.”",
            outcome:
              "Ye Mo turns to look at you with heavy-lidded, dangerous delight. Chi Yue laughs so hard a piece of the broken sky falls off. “Careful, boy,” the Matriarch says, “the last man who said that to her is a decorative statue.” “He was boring,” says Ye Mo, and takes your arm.",
            aAff: 3,
            bAff: 5,
            demon: 1,
            req: { alignment: ["demon", "villain"] },
          },
          {
            label: "“She's asking if you're happy, Matriarch. Answer her.”",
            outcome:
              "The question turned back on her: The red lightning stops crawling along Chi Yue's sleeves. “...Yes,” she says at last, surprised, as though she had only just checked. “For the first time in a long while.” Ye Mo, who has never seen her old teacher surprised, sits down on the rubble beside her without a word.",
            aAff: 4,
            bAff: 3,
            aTrust: 3,
            req: { flag: "b_cy_ym_question" },
          },
        ],
      },
    ],
    epilogue:
      "There is now a cushion on the floor of Ye Mo's obsidian hall, kept for a visitor who refuses to use chairs. The Empress has started sitting there herself, sometimes, when no one is watching.",
  },

  /* ------------------------------------------------------------------ Shen Yi × Yan Luo (mixed) */
  {
    id: "b_warrant_in_her_sleeve",
    a: "shenyi",
    b: "yanluo",
    title: "The Warrant in Her Sleeve",
    summary: "The Tribunal's purest blade carries a death warrant for the Abyss's headsman. She has stopped reading it. The Tribunal has not stopped asking.",
    kind: "comrades",
    minChapter: 9,
    minAffection: 45,
    steps: [
      {
        title: "Seven Days",
        hook: "A Tribunal crane has brought Shen Yi a reminder: execute the warrant on Yan Luo within seven days, or be declared a rebel herself.",
        scene:
          "*Shen Yi stands before Yan Luo in the courtyard with the warrant unrolled in both hands, as formally as if she were reading a sentence on the Citadel steps.* “By order of the Upper Tribunal, Yan Luo, headsman of the Velvet Abyss, is condemned for the execution of Envoy Lu of the Nine Heavens, in the…” *Yan Luo leans over and reads it upside down.* “The date is wrong. It was a Tuesday.” *Shen Yi falters.* “...This one does not believe that matters.” “In a death warrant,” says the headsman gently, “everything matters. Do you know what Envoy Lu was carrying when I took his head?”",
        choices: [
          {
            label: "“Then we'll have a trial. Here. Before me.”",
            outcome:
              "Shen Yi's shoulders loosen with relief at the word 'trial'. Yan Luo inclines his head with the grave approval of a professional. “Finally,” he says, “someone in this affair who respects procedure.” He hands Shen Yi his ledger as evidence, which she accepts as if it might bite.",
            aTrust: 3,
            bTrust: 3,
            righteous: 2,
            setFlag: "b_sy_yl_trial",
          },
          {
            label: "Take the warrant and burn it.",
            outcome:
              "Shen Yi gasps as it catches. Then she watches the ash blow away with an expression of growing, guilty lightness. Yan Luo makes a mark in his ledger. “Warrant destroyed by a third party,” he murmurs. “Irregular. Merciful. Noted.”",
            aAff: 2,
            bAff: 3,
            aTrust: -1,
          },
          {
            label: "“Ask him what the envoy was carrying.”",
            outcome:
              "Yan Luo tells her. Sealed orders from the Tribunal, demanding forty Abyss children as 'tribute' for a longevity rite. Shen Yi's face goes from ceremonial white to something rawer. “That is not,” she says, and stops. “That cannot be in the record.” “It is in mine,” says Yan Luo.",
            aTrust: 4,
            bTrust: 2,
            setFlag: "b_sy_yl_trial",
          },
        ],
      },
      {
        title: "The Trial at Cloudpeak",
        hook: "You sit in judgement. Shen Yi prosecutes by the Tribunal's law; Yan Luo defends himself by his own ledger. The whole sect has come to watch.",
        scene:
          "*The Celestial Martial Arena has become a courtroom, the sect crowding its tiers.* *Shen Yi presents the warrant with perfect ceremonial form, every rite observed, her voice clear as a bell, and then, unbidden, presents the envoy's sealed orders as well.* “This one is required to submit all the evidence,” she says, scarlet. “Including that which damns her own Tribunal.” *Yan Luo rises, ledger in hand.* “The defence rests on the prosecution's honesty,” he says. “I have not had that said of an accuser in three centuries.” *Every face in the arena turns to you.*",
        req: { flag: "b_sy_yl_trial" },
        restHours: 24,
        choices: [
          {
            label: "Acquit him. The sentence he passed was just.",
            outcome:
              "The arena erupts. Yan Luo bows to you, then, far more slowly, to Shen Yi. She returns it, perfectly formal, and then says, in a very small, blunt voice, “This one is glad.” She is mortified. The headsman does not smile, but he writes something in his ledger that takes a long time.",
            aTrust: 4,
            bTrust: 4,
            righteous: 3,
          },
          {
            label: "Sentence him to serve Shen Yi's sword for a year.",
            outcome:
              "Neither of them expected that. A headsman as the Tribunal saint's second, carrying her warrants and checking her dates. Within a week they are arguing procedure in the corridors like old colleagues. Within a month the arguing is the best part of both their days.",
            aAff: 3,
            bAff: 2,
            aTrust: 2,
            bTrust: 2,
            setFlag: "b_sy_yl_service",
          },
          {
            label: "Void the Tribunal's law here. Put the Tribunal on trial.",
            outcome:
              "You set the warrant aside and place the envoy's sealed orders on trial in its place. The sect votes. The Tribunal is found guilty in absentia of ordering child sacrifice. Shen Yi watches her whole upbringing condemned in an afternoon and does not look away. Yan Luo writes the verdict in his ledger in red.",
            aAff: 2,
            bAff: 4,
            demon: 2,
            stones: 150,
            req: { alignment: ["demon", "villain"] },
          },
        ],
      },
      {
        title: "The Weight of a Verdict",
        hook: "Shen Yi has asked Yan Luo to teach her something the Tribunal never did: what a blade weighs when it is used to judge.",
        scene:
          "*Before dawn, in the empty practice yard, the headsman sets his long blood-red blade in Shen Yi's hands.* “It's heavier than it looks,” he says. “Not the steel. The ledger.” *She lifts it with the perfect form of the Nine-Heavens art, and he shakes his head.* “You hold it like a prayer. Hold it like a decision. Someone will live or die by how you set your feet.” *Shen Yi lowers her stance and something changes in her face, a ceremony turning into a responsibility.* “...This one understands,” she says quietly. “It is not meant to feel clean.”",
        restHours: 20,
        choices: [
          {
            label: "Spar with her while he corrects her stance.",
            outcome:
              "The headsman calls corrections in a low, dry voice; Shen Yi adjusts each one instantly. By sunrise she has disarmed you twice with a blade twice the weight of her own. Yan Luo says, “Adequate,” which Shen Yi correctly understands to be the highest praise he has ever given anyone.",
            aAff: 3,
            aTrust: 2,
            bAff: 2,
            bTrust: 3,
          },
          {
            label: "Ask Yan Luo to show her the ledger's first page.",
            outcome:
              "His first entry, three hundred years old, is a man who stole bread. Beside it, in a younger hand, is written: ‘I did not want to.’ Shen Yi reads it, and then, carefully, writes beneath it in her own perfect hand: ‘Neither do I. That is why we must be careful.’ Yan Luo looks out of the window until the ink on her line is dry.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "“Now teach her how to make it look like an accident.”",
            outcome:
              "Shen Yi looks at you, horrified. Yan Luo looks at you, intrigued. The lesson that follows is very practical, very quiet, and leaves Cloudpeak's purest blade knowing several things the Tribunal would never have taught her. She is appalled at how quickly she learns them.",
            aAff: -1,
            bAff: 3,
            demon: 2,
            req: { alignment: ["demon", "villain"] },
          },
          {
            label: "[Half-Step Immortal] Let her feel the blade as you do.",
            outcome:
              "You lay your hand over hers on the hilt and let her feel, for one breath, what your realm feels in any blade: every life it has ended, each one weighed and none forgotten. Shen Yi's knuckles whiten, but she does not let go. “This one... understands now why he keeps a ledger.” Yan Luo is very quiet. “I did not know anyone else could feel it, Sect Master. I had thought it was only me.”",
            aAff: 3,
            bAff: 3,
            req: { realmIndex: 11 },
          },
        ],
      },
      {
        title: "Enforcers at the Ford",
        hook: "Seven days have passed. Tribunal enforcers have come down to Cloudpeak's river crossing to arrest Shen Yi as a rebel and Yan Luo as a condemned man.",
        scene:
          "*Twenty enforcers in Nine-Heavens white wait on the far bank, their captain holding a fresh warrant with two names on it.* “Saintess Shen Yi. You will surrender the headsman and return to the Citadel for correction.” *Shen Yi steps forward into the shallows, sword drawn, and Yan Luo steps up beside her, half a pace behind, exactly where a second stands.* “This one has read your warrant,” she says, in her clearest ceremonial voice. “The date is wrong.” *The headsman, for the first time anyone at Cloudpeak can remember, laughs aloud.*",
        restHours: 30,
        choices: [
          {
            label: "Stand back and let the two of them hold the ford.",
            outcome:
              "The saint and the headsman fight as if they had trained together for years, which, in a sense, they have. Not one enforcer is killed; every one is disarmed and sent home with their warrant corrected in red. The Tribunal does not send a second patrol.",
            aTrust: 4,
            bTrust: 4,
            righteous: 2,
          },
          {
            label: "Wade in and stand between them and the Tribunal.",
            outcome:
              "The enforcer captain sees who has stepped into the river, and his warrant hand starts to shake. You don't even draw. They retreat in good order, and Shen Yi and Yan Luo exchange a look of profound professional irritation at being rescued.",
            aAff: 3,
            bAff: 2,
            stones: 100,
          },
          {
            label: "“Shen Yi, read the sentence. Yan Luo, carry it out.”",
            outcome:
              "She reads the captain's crimes from his own warrant, aloud, every one. The headsman carries out the verdict exactly as written, no more. The other nineteen enforcers flee upriver to tell the Tribunal that its purest blade now has an executioner.",
            aAff: 2,
            bAff: 4,
            demon: 3,
            stones: 200,
            req: { flag: "b_sy_yl_service" },
          },
        ],
      },
    ],
    epilogue:
      "Shen Yi still carries a warrant in her sleeve. It is the Tribunal's own, for child sacrifice, with Yan Luo's correction of the date in the margin. She reads it every morning.",
  },

  /* ------------------------------------------------------------------ Dugu Xue × Mo Qing (mixed) */
  {
    id: "b_under_the_blindfold",
    a: "duguxue",
    b: "moqing",
    title: "What's Under the Blindfold",
    summary: "Dugu Xue keeps trying to cut off Mo Qing's blindfold with a practice sword, to see what's under it. He keeps stepping aside without looking. The sect is taking bets.",
    kind: "rivals",
    minChapter: 9,
    minAffection: 40,
    steps: [
      {
        title: "Attempt Number Forty",
        hook: "The fortieth attempt is scheduled for noon in the courtyard. The disciples have opened a betting book. Both parties want you to place a wager.",
        scene:
          "*Dugu Xue circles the old oracle with a wooden sword and the bright, hungry eyes of a woman who has found a puzzle she can hit.* “Forty. By the Tomb, I'll have it this time.” *Mo Qing sips his tea.* “You will lunge high at the count of three, young lady, and then low, and then you'll swear.” *She lunges high on two.* *He leans aside without spilling a drop.* “Ah. Two. You're improving.” *She lunges low, misses, and swears magnificently. The disciples on the walls cheer and pass coins.*",
        choices: [
          {
            label: "Bet on Dugu Xue.",
            outcome:
              "She doesn't win, not today, but the fact that you bet on her lights her up like a forge. She attacks for another hour on sheer spite. Mo Qing, untouched but slightly out of breath, says, “The young master's confidence was not in the stars. How refreshing.”",
            aAff: 4,
            bAff: 1,
          },
          {
            label: "Bet on Mo Qing. Heavily.",
            outcome:
              "You clear the disciples' betting book. Dugu Xue is outraged and demands a rematch, against you. Mo Qing shares your winnings with you to the last stone, with the faint smile of a man who knew to the copper how much you'd bet.",
            aAff: -1,
            bAff: 3,
            stones: 220,
          },
          {
            label: "Tell Xue the trick: he's not reading her, he's reading you.",
            outcome:
              "She stops dead and stares at you, then at the blind man, who is suddenly very interested in his tea. “He's reading where I look,” she breathes. “I look at you before I lunge.” Mo Qing sighs. “Seven hundred years and nobody else noticed.”",
            aTrust: 3,
            bTrust: 2,
            setFlag: "b_dx_mq_trick",
          },
          {
            label: "[Renown] Let it be known the Sovereign holds the book.",
            outcome:
              "By noon there are wagers from three provinces, a Qingyun teahouse is selling 'Attempt Forty' dumplings, and every wall is packed. Dugu Xue misses by a hair and does not even swear. “By the Tomb, they were chanting my name!” Mo Qing, untouched again, straightens his sleeve. “Young master, the stars made no mention of dumplings.”",
            aAff: 4,
            bAff: 2,
            req: { minRenown: 80 },
          },
        ],
      },
      {
        title: "Her Star",
        hook: "Between attempts, Dugu Xue has asked Mo Qing what her star says. He told her once that it was written she would die at Duan Lie's side as his sword-wife. She wants the rest.",
        scene:
          "*They sit on the observatory steps at midnight, the wooden sword across her knees, the astrolabe across his.* “Sword-wife,” says Dugu Xue, as if the word had bones in it. “Die at the war-god's side. That was the whole page?” *Mo Qing turns the astrolabe slowly.* “That was the page that was written, young lady. Your star has wandered off it since. It's doing something very rude now, near a smithy.” *Xue's ears go red.* “Stars can't be rude.” “Yours is managing beautifully.”",
        restHours: 12,
        choices: [
          {
            label: "“Show her the new page. All of it.”",
            outcome:
              "He tilts the astrolabe so she can see. Her star sits far from the war-god's now, burning hard and close to a warmer, steadier one, and to another, odder light that has no name at all. Dugu Xue stares until her eyes water, and then, gruffly, says, “Good. That's better.”",
            aTrust: 4,
            bTrust: 3,
          },
          {
            label: "“Don't. Let her walk off the page blind.”",
            outcome:
              "Mo Qing lowers the astrolabe, and to your surprise Xue nods. “He's right. I'd only fight it.” She stands and stretches, and then, almost kindly, raps the oracle's knuckles with the wooden sword. “You too. Stop looking for an hour. Come and drink.”",
            aAff: 3,
            bAff: 3,
            righteous: 1,
          },
          {
            label: "Ask Mo Qing where Duan Lie's star is weakest.",
            outcome:
              "The oracle tells you, after his fingers have tapped out a slow, unhappy rhythm. Xue listens with her sword suddenly very still across her knees. “Then that's where I cut,” she says. Mo Qing sighs, the sigh of a man who has just helped write a death, and does not take it back.",
            aAff: 3,
            bTrust: -1,
            demon: 2,
            stones: 150,
          },
        ],
      },
      {
        title: "The Cut",
        hook: "Attempt number fifty. Dugu Xue says it is the last; she has finally worked out how. The whole sect is on the walls.",
        scene:
          "*Xue stands ten paces off with a real sword this time, and she is not looking at you, or at him, or at anything at all: her eyes are closed.* “You read where people look,” she says. “So I won't look.” *Mo Qing sets down his teacup very slowly, and the face the whole sect has only ever seen serene shows uncertainty.* *She moves. The blindfold parts with a whisper and drifts to the flagstones, and the courtyard goes dead silent. Underneath, the oracle's eyes are full of tiny, burning stars.*",
        restHours: 20,
        choices: [
          {
            label: "Let the moment stand. Say nothing.",
            outcome:
              "Mo Qing looks at Dugu Xue with naked eyes for the first time, and she looks back, and neither of them looks away. “Well?” she demands. “You're the first thing I've seen without the Script in seven hundred years,” he says. “You're very rude.” Xue grins from ear to ear.",
            aAff: 3,
            bAff: 3,
            aTrust: 3,
            bTrust: 3,
          },
          {
            label: "Pick up the blindfold and offer it back to him.",
            outcome:
              "Mo Qing touches the cloth in your hand with two fingers, then shakes his head. “No, young master. I'll see what happens next, for once, as it happens.” Xue, unexpectedly, takes the blindfold herself and ties it round her sword hilt as a trophy.",
            aTrust: 2,
            bAff: 4,
            bTrust: 3,
            righteous: 1,
          },
          {
            label: "Collect from the betting book. You knew she'd do it.",
            outcome:
              "You set the book on fire with your winnings. Xue turns round, catches you counting, and points the sword at you. “You bet on me.” “Since the first attempt.” She roars with laughter and Mo Qing, eyes still full of stars, laughs too: he did not see that coming at all.",
            aAff: 4,
            bAff: 2,
            stones: 300,
            req: { flag: "b_dx_mq_trick" },
          },
        ],
      },
    ],
    epilogue:
      "Mo Qing wears the blindfold only for star-reading now. Dugu Xue has taken up a new challenge: making him lose at blind Go. She's on attempt nine.",
  },

  /* ------------------------------------------------------------------ Mei Ying × Shu Yao (lovers) */
  {
    id: "b_lantern_and_foxfire",
    a: "meiying",
    b: "shuyao",
    title: "Foxfire Does Not Keep Warm",
    summary: "A fox who hides behind faces, and a ghost who has stopped waiting. Now that nothing holds Shu Yao to the world but love, Mei Ying has to learn to be enough.",
    kind: "lovers",
    minChapter: 8,
    minAffection: 55,
    steps: [
      {
        title: "The Fox Wears the Empress",
        hook: "At last night's court banquet Mei Ying wore Empress Ye Mo's face, from the gilded nails to the voice, and flirted outrageously with Shu Yao in it. Shu Yao has not spoken to her since.",
        scene:
          "*You find them in the moon-viewing gallery: Mei Ying still wearing Ye Mo's face out of sheer stubbornness, Shu Yao standing very still with her lantern, which has gone out.* “We were only teasing,” purrs the false Empress, lounging on the rail. “You used to blush when she looked at you, ghost. Four hundred years ago. I remember.” *Shu Yao's voice is soft and perfectly level.* “This one blushed because her liege was kind to a homeless dead girl. This one does not blush for masks.” *A pause, quieter still.* “If it please you, fox. When you court this one, do it with your own face, or not at all.” *The Empress's painted smile wavers, and for a moment, under it, you glimpse a faint scar along a jaw.*",
        choices: [
          {
            label: "“Take it off, Mei Ying. She's asking for you.”",
            outcome:
              "The Empress's face slides away like water off silk. What's left is plain, unpainted and frightened, with one tail and one scar. Shu Yao's lantern relights by itself, very small. “There,” says the ghost. “That one. This one has been waiting for that one.” Mei Ying covers her face with both sleeves and does not come out for some time.",
            aTrust: 3,
            bAff: 4,
            romance: "deepen",
            setFlag: "b_my_sy_unmasked",
          },
          {
            label: "Remind her of the face she only wears for you.",
            outcome:
              "You say it quietly: “The one with the scar. You told me it was only for me. Share it.” Mei Ying stares at you, betrayed and grateful at once, and lets the glamour fall. Shu Yao reaches up with cold fingers and traces the scar from ear to chin. “Who did this?” “A fire,” says the fox. “A long time ago. Nobody's ever asked.”",
            aAff: 3,
            aTrust: 4,
            bAff: 3,
            romance: "deepen",
            setFlag: "b_my_sy_unmasked",
            req: { flag: "meiying_real_face" },
          },
          {
            label: "Laugh. The real Empress is standing right behind you.",
            outcome:
              "Ye Mo, who has been listening at the gallery door, strolls in. “We see we have been impersonated.” Two Empresses regard each other. Shu Yao, despite herself, makes a sound like wind chimes. Mei Ying is made to wear her own face for a week by imperial decree, and admits by the third day that she doesn't hate it.",
            aAff: 2,
            bAff: 3,
            stones: 100,
          },
        ],
      },
      {
        title: "Cold Hands",
        hook: "Shu Yao is fading. A ghost stays in the world by what she waits for, and she has stopped waiting for her groom. Mei Ying's fox-fire no longer warms her hands. Bring ghost willow for a soul-anchor.",
        scene:
          "*In the east wing at the third watch, Mei Ying is holding both of Shu Yao's hands inside a ball of violet fox-fire, and the ghost's fingers are going translucent anyway.* “It's fine,” Mei Ying is saying, much too fast. “It's a draught. I'll make it hotter. I'll make it so hot…” *Shu Yao, calm as snow, watches the fire pass through her palms.* “It is not a draught, fox. This one stopped waiting. A ghost who is not waiting has no reason to stay.” *Mei Ying turns to you, all nine illusory tails bristling, and for the first time in nine centuries there is no flourish at all in her voice.* “Fix it. You see threads. Find one. Please.”",
        req: { resources: { ghost_willow: 8 } },
        restHours: 30,
        choices: [
          {
            label: "“She needs a reason to stay. Not a wait. A want.”",
            outcome:
              "You carve the ghost willow into a lantern frame, and Shu Yao is asked, for once, not what she is waiting for but what she wants. Her lantern dims and brightens while she thinks. “Breakfast,” she says at last. “With the fox. Every morning. This one would like to see what she wears.” Her hands stop fading. Mei Ying laughs, cries, and is outraged about both.",
            aAff: 4,
            bAff: 4,
            bTrust: 3,
            righteous: 2,
            romance: "deepen",
          },
          {
            label: "Help Mei Ying weave a tether from her own true tail.",
            outcome:
              "It costs her. Silver fur goes dull for a season and she limps like an old woman for a month. But the thread of fox-fire runs from her one true tail to the ghost's wrist and holds, warm, and whenever Shu Yao's hands go cold now, Mei Ying feels it, wherever she is, and comes.",
            aAff: 3,
            aTrust: 3,
            bAff: 4,
            romance: "deepen",
            setFlag: "b_my_sy_tether",
          },
          {
            label: "Anchor her to yourself instead. Through Fate Sight.",
            outcome:
              "You take the ghost's fading thread and knot it to your own. It holds instantly: Shu Yao is warm, solid, and now bound to the Sovereign, not to the fox. She is grateful in her formal way. Mei Ying's tails go still behind her as she stares at the knot; then she smiles too brightly, and the lantern at the ghost's door is not lit that night. It is lit the next, a little defiantly.",
            aAff: -3,
            bAff: 4,
            bTrust: 2,
            demon: 2,
            setFlag: "b_my_sy_anchored",
            req: { alignment: ["demon", "villain"] },
          },
        ],
      },
      {
        title: "A Spark in the Soul-Lantern",
        hook: "Every ghost's soul burns in a lantern. Shu Yao has asked Mei Ying to put a spark of her true fox-fire into hers, which for a ghost is a vow, and for a fox is a piece of her life. She wants you to keep watch.",
        scene:
          "*The ghost's own soul-lantern is a small, plain thing of old paper, and the flame inside it is the palest silver you have ever seen.* *Shu Yao kneels and opens its little door with both hands, as formally as unrolling a marriage contract.* “This one asks for no vow. Only warmth. If it please you.” *Mei Ying kneels opposite her, no illusions, no flourishes, cupping a single violet spark in her palm like a child holding a moth.* “If I do this,” she says plainly, “you'll feel everything I feel. Every lie I tell. Every time I'm frightened.” *The ghost meets her eyes.* “Yes. That is rather the point.”",
        restHours: 36,
        choices: [
          {
            label: "Keep watch outside, and keep the corridor empty.",
            outcome:
              "You stand guard at the door until dawn. Through the paper screen the light turns from silver to violet to a colour the Script has no word for, and the sounds that follow are soft and private and, toward the end, decidedly not formal at all. In the morning Shu Yao's hands are warm. Mei Ying cannot stop touching them.",
            aAff: 4,
            bAff: 4,
            romance: "deepen",
          },
          {
            label: "Stay inside. They asked for a witness.",
            outcome:
              "The spark goes in and the lantern blazes, and both women gasp at once, as if they had touched the same live wire. Shu Yao reaches for the fox, and the fox reaches for you, and the lantern is left to light the three of you until the cut of dawn, which none of you notices arrive.",
            aAff: 5,
            bAff: 4,
            romance: "deepen",
            req: { minAffection: 65 },
          },
          {
            label: "Ask Mei Ying first: “No tricks? Not one?”",
            outcome:
              "She looks at you, hurt, then at the ghost, then she laughs, small and shaky. “One. I was going to make it look prettier than it is.” She lets the glamour go and the spark is only a spark, ragged and real. Shu Yao takes it into the lantern exactly as it is. “This one prefers it,” she says.",
            aTrust: 4,
            bTrust: 4,
            romance: "deepen",
            req: { flag: "b_my_sy_unmasked" },
          },
        ],
      },
      {
        title: "The Earrings for a Lantern",
        hook: "Shu Yao will not move her soul-lantern out of the Abyss without her liege's leave, four hundred years of courtesy. Empress Ye Mo has named her price, and it is Mei Ying's to pay.",
        scene:
          "*In Ye Mo's obsidian hall the Empress lounges on her throne and the ghost kneels before it, while Mei Ying stands slightly behind her, wearing her own face and the Empress's stolen black pearl earrings.* “Of course you may go, Shu Yao,” says Ye Mo languidly. “We took in a homeless ghost. We may as well give away a happy one.” *Her gaze slides to the fox.* “The lantern hall will, however, require a dowry. We will take those.” *Mei Ying's hands fly to her ears.* “Three hundred years I've worn them!” “And three hundred years we have wanted them back. Choose, fox.” *The Empress's voice drops, and there is no 'we' in it.* “I would like you to choose her.”",
        restHours: 24,
        choices: [
          {
            label: "Let Mei Ying decide, and say nothing.",
            outcome:
              "She takes the earrings off slowly, one, then the other, and lays them in the Empress's palm with a flourish that doesn't quite hide her shaking hands. “For the ghost,” she says. “Not for you.” “Naturally,” says Ye Mo, and her eyes are suspiciously bright. Shu Yao carries her lantern out of the Abyss that night with the fox's arm round her waist.",
            aTrust: 3,
            bAff: 4,
            righteous: 1,
            romance: "deepen",
          },
          {
            label: "“Give her illusions. She'll know, and take them anyway.”",
            outcome:
              "Mei Ying hands over two perfect fox-fire copies with her most innocent smile. Ye Mo weighs them, sees through them in a heartbeat, and laughs aloud for the first time in a decade. “Keep the real ones,” she says. “A fox who'd steal from us on her wedding night is a fox we'd hate to lose.” Shu Yao bows to her liege, deeply, and to you, slightly less deeply.",
            aAff: 4,
            bAff: 2,
            stones: 150,
            romance: "deepen",
          },
          {
            label: "Buy the lantern hall, and hang her lantern in yours.",
            outcome:
              "You buy the whole hall, four centuries of soul-lanterns and all, and the Empress, amused, accepts. Shu Yao's own lantern you hang in your bedchamber, beside the knot that already binds her to you. Mei Ying keeps her earrings and laughs it off beautifully. The fox and the ghost still share breakfast, as rivals now, both of them watching your door.",
            aAff: 2,
            bAff: 3,
            bTrust: -1,
            demon: 3,
            stones: 200,
            romance: "break",
            req: { flag: "b_my_sy_anchored" },
          },
          {
            label: "Pull the fox-fire thread: “She already chose.”",
            outcome:
              "You lift the thread of fox-fire that runs from Mei Ying's tail to the ghost's wrist, and it glows in the dark hall for everyone to see. Ye Mo looks at it over the rim of her cup, then waves a gilded hand. “Keep the earrings, fox. We have been outbid.” Mei Ying does not say a word. She just takes Shu Yao's warm hand and holds on.",
            aAff: 4,
            bAff: 4,
            bTrust: 2,
            romance: "deepen",
            req: { flag: "b_my_sy_tether" },
          },
          {
            label: "[Renown] Offer the Empress a favour owed in your name.",
            outcome:
              "Ye Mo weighs it openly, for a favour owed by the Sovereign of Cloudpeak is worth more than every pearl in the Abyss. “Tempting, Villain. But your name does not buy this.” Mei Ying looks from you to the ghost and takes the earrings off herself, hands shaking. “You'd have paid it for me. I won't let you.” Shu Yao bows to you, then lower still to the fox. “This one saw you both offer. That is the dowry.”",
            aAff: 3,
            bAff: 3,
            req: { minRenown: 80 },
          },
        ],
      },
    ],
    epilogue:
      "Two lanterns hang at the door of the east wing now, one silver, one violet, and the violet spark burns inside the silver one. Shu Yao's hands are warm every morning at breakfast, where the fox wears her own face.",
  },
];
