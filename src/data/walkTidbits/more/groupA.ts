import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  linyue: [
    {
      id: "linyue_general_crumb",
      minAffection: 15,
      look: "travel",
      title: "General Crumb",
      text: "A sparrow hops along the trail ahead of you, one wing held a little crooked, and Lin Yue's eyes follow it the whole way. “My first patient was a sparrow, Senior Brother. I was six. I splinted its wing with a chopstick and a thread from my hem.” She bites her lip. “Brother named it General Crumb. It bit me every morning for a month... then it flew off without saying goodbye. I cried for two days. I was so proud.”",
      choices: [
        { label: "Ask her to judge this sparrow's wing too", tone: "right", r: 2, qi: 18, trust: 4, msg: "She coaxed it onto her finger, pronounced the wing healed crooked but sound, and beamed at it all the way up." },
        { label: "Tell her you'd bite less and stay longer", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She laughed so hard she had to stop walking, then called you General Crumb until the end of the trail." },
        { label: "Ask what she'd use for a splint up here", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 30 }, msg: "She showed you how to strip willow for splints and made you practise on a twig until it held." },
      ],
    },
    {
      id: "linyue_sleepwort_tea",
      minAffection: 45,
      title: "Sleepwort in His Tea",
      text: "Mist fills the hollow where you stop by a woodcutter's old fire pit, and Lin Yue stirs the cold ash with a stick for a long time. “I drugged Brother once.” She says it very fast. “He had a fever and he wouldn't stop training, so I put sleepwort in his tea. He slept two days and woke up well.” She glances at you. “He never knew. A healer must never do that. I would do it again... Please don't look at me like that, Senior Brother.”",
      choices: [
        { label: "Tell her a healer must also keep her patient alive", tone: "right", r: 2, qi: 24, trust: 5, msg: "She let out a long breath, and for once she did not apologise for anything all the way home." },
        { label: "Ask whether she'd ever dare to drug you", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She said only if you were very foolish, then measured you with a look that was not entirely a joke." },
        { label: "Ask exactly how much sleepwort she used", tone: "neutral", qi: 22, affection: 2, trust: 3, skillXp: { skill: "alchemy", amount: 30 }, msg: "She named the dose to the grain, then made you promise never to brew it without her." },
      ],
    },
    {
      id: "linyue_ginger_hands",
      minAffection: 75,
      look: "winter",
      title: "Hands That Smelled of Ginger",
      text: "Snow drifts across the ridge, and Lin Yue takes your cold hands between hers and rubs them without asking. “My mother's hands smelled of ginger. That's all I have left of her, Senior Brother... I can't remember her face. Only her hands, warming mine like this.” She keeps rubbing. “I'm afraid that's all anyone will keep of me. The hands that healed them.” She looks up, very brave. “{name}... would you remember my face? Just in case.”",
      choices: [
        { label: "Look at her a long while, and promise you will", tone: "right", r: 3, qi: 32, trust: 6, msg: "You looked until she laughed and hid behind her sleeve, and then she let you look some more." },
        { label: "Cup her face and say it will never be forgotten", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She stood very still in your hands, snow on her lashes, and did not once look away." },
        { label: "Suggest ginger tea at the next village, for two", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 30 }, msg: "She drank hers slowly with her eyes closed, and said it was almost right, and almost was enough." },
      ],
    },
    {
      id: "linyue_happy_letter",
      minAffection: 90,
      title: "A Letter That Says Happy",
      text: "At the wayside shrine where couriers collect letters for Azure Mist, Lin Yue stands holding one and does not put it in the box. “It's to Fairy Yun Xi. I write every new moon.” Her thumb smooths the seal. “This one says I'm happy. I wrote it a month ago and couldn't send it. Things go wrong when I'm happy... they always have.” She takes your hand and lays it over hers on the letter. “If I send it with you here, {name}, nothing can.”",
      choices: [
        { label: "Post it with her, and wait until the courier comes", tone: "right", r: 3, qi: 36, trust: 6, msg: "The courier came at dusk, and she watched the letter go without once letting go of your hand." },
        { label: "Add a line of your own before she sends it", tone: "demon", d: 2, qi: 38, affection: 6, msg: "She read your line, went scarlet to the ears, and sent it anyway, which she called the bravest thing she had done." },
        { label: "Point out that it's already a month late", tone: "neutral", qi: 34, affection: 4, trust: 3, msg: "She laughed, said Fairy Yun Xi would scold her for the delay, and posted it at once." },
      ],
    },
  ],
  waner: [
    {
      id: "waner_puppet_runaway",
      minAffection: 15,
      look: "festival",
      title: "Runaway With the Puppets",
      text: "At a crossroads below the ridge, a puppet booth plays to six children and a dog. Wan'er stops dead, fan open. “I ran away with puppeteers twice, darling. At eight, and again at nine~” She watches the hero bow. “Both times I got as far as the next town before Father's men fetched me. The second troupe let me work the villainess.” Her free hand twitches, working strings. “I still know every voice. And the dog is the best critic here.”",
      choices: [
        { label: "Drop a silver in the puppeteer's bowl for her", tone: "right", r: 1, qi: 18, trust: 4, msg: "She pretended not to see, then tossed in a jade bead of her own when the villainess took her bow." },
        { label: "Ask her to do the villainess's voice, right now", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She did it under her breath, so wickedly that the nearest child turned round and stared at you instead." },
        { label: "Point out that the hero's strings are tangled", tone: "neutral", qi: 16, affection: 2, trust: 2, msg: "She agreed at once, and spent the rest of the walk reviewing the knotwork like a court scandal." },
      ],
    },
    {
      id: "waner_forty_under",
      minAffection: 45,
      look: "summer",
      title: "Forty Under the Lotus",
      text: "A mountain pool lies green and cool under the summer pines, and you are knee-deep before you notice Wan'er has not left her rock. “I don't swim, my saint. Villainesses drown in act five; it's terribly common~” Her fan is still. Then, quieter: “My half-brothers held me under the lotus pond one New Year. I was six. They counted, to see how long the ninth girl's daughter would last.” She smiles. “Forty. I remember the number better than they do.”",
      choices: [
        { label: "Wade back and sit beside her on the rock", tone: "right", r: 2, qi: 24, trust: 5, msg: "She trailed one foot in the water beside yours, very carefully, and called it a rehearsal." },
        { label: "Ask for their names, very politely", tone: "demon", d: 3, qi: 26, affection: 5, msg: "She gave you all three names with a slow, delighted smile, and fanned herself for a long while after." },
        { label: "Offer to teach her to float, nothing more", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "vitality", amount: 30 }, msg: "She let you hold her up for exactly forty breaths, counted aloud, then climbed out in triumph." },
      ],
    },
    {
      id: "waner_which_smile",
      minAffection: 75,
      title: "Which Smile Is Mine",
      text: "A tarn below the high pass lies so still it holds the whole sky, and Wan'er kneels at its edge to look at herself. She tries a smile. Another. A third. “At fifteen I sat before my mirror a whole night, darling, trying to find which smile was mine. I had so many good ones.” Her reflection does not laugh. “I never found it. You always know which one; you never say.” She looks up. “If you ever stop knowing, {name}, I'll lose it for good.”",
      choices: [
        { label: "Tell her the true one comes when she stops trying", tone: "right", r: 2, qi: 32, trust: 6, msg: "She tried very hard not to try, failed beautifully, and then it came on its own, and you told her so." },
        { label: "Say every one of them belongs to you now", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She laughed low and pleased, and said a thief should at least know which one he had stolen first." },
        { label: "Splash the tarn and ruin the mirror", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "She shrieked, soaked to the elbows, and the face she made then was so plainly hers that she knew it too." },
      ],
    },
    {
      id: "waner_song_in_the_dark",
      minAffection: 90,
      title: "The Song in the Dark",
      text: "A cold night on the ridge, stars thick as spilled salt, and Wan'er has her head on your shoulder under one cloak. “My mother sang to me in the dark. Only in the dark; Father's house had no ear for the ninth girl.” Her fan lies forgotten in her lap. “I learned every song. I've never sung one since.” A long breath. “No audience tonight. Just you.” Then, very low and a little off-key, Wan'er sings.",
      choices: [
        { label: "Listen without a word until the song ends", tone: "right", r: 3, qi: 36, trust: 6, msg: "When it ended she stayed very quiet, then whispered that it was the first time one had ever been finished." },
        { label: "Ask her to sing it again, and closer", tone: "demon", d: 2, qi: 38, affection: 6, msg: "She sang it again against your throat, slower, and did not once ask how she had sounded." },
        { label: "Hum the tune back to her, badly", tone: "neutral", qi: 34, affection: 4, trust: 3, msg: "She corrected you on every note, laughing into your collar, until the two of you had it right." },
      ],
    },
  ],
  qingxue: [
    {
      id: "qingxue_goose_told_right",
      minAffection: 15,
      look: "winter",
      title: "The Goose, Correctly Told",
      text: "A farm goose stands across the winter trail with its wings half spread, and Su Qingxue halts as if facing a sect elder. “Point one: Fairy Yun Xi tells this story wrongly.” She does not take her eyes off the goose. “Point two: I was eight, learning the mist-step on a frozen pond. A goose claimed the pond. I drew. Point three: the ice did not hold.” A pause. “The goose did not fall in, Sect Master {surname}. That is the whole humiliation.”",
      choices: [
        { label: "Step between her and the goose, very solemnly", tone: "right", r: 2, qi: 18, trust: 4, msg: "She thanked you with total gravity, and her ears stayed scarlet for the next three bends." },
        { label: "Say you'll ask Fairy Yun Xi for her version", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She informed you, coldly, that this would be a declaration of war, then walked closer to you all afternoon." },
        { label: "Shoo the goose off with a flap of your sleeve", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 25 }, msg: "It went, hissing, and she noted that your technique was crude but effective." },
      ],
    },
    {
      id: "qingxue_sweepers_bun",
      minAffection: 45,
      title: "The Sweeper's Bun",
      text: "An old sweeper is clearing autumn leaves from a ruined shrine's steps, and Su Qingxue bows to him far more deeply than he expects. When you have passed, she explains. “Point one: at ten I ran from Azure Peak. I reached the bottom of the great stair and sat there until dawn, because I did not know where else to go.” She walks on. “Point two: the gate sweeper gave me a steamed bun and never reported it. Point three: I send him tea every winter. Unsigned.”",
      choices: [
        { label: "Go back and press a coin into the sweeper's hand", tone: "right", r: 2, qi: 24, trust: 5, msg: "She watched you do it and said nothing, and walked a little closer for the rest of the day." },
        { label: "Ask where she would have run, if she had kept going", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She thought a long time, then said somewhere like Cloudpeak, and refused to number the remark." },
        { label: "Ask whether the bun was any good", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She said it was the best she has ever eaten, and that she has judged every bun since against it." },
      ],
    },
    {
      id: "qingxue_fork_in_fog",
      minAffection: 75,
      look: "travel",
      title: "A Fork in the Fog",
      text: "Fog closes over a fork in the trail, and Su Qingxue stops between the two paths with her hand on her hilt. “Point one: I was certain once. Of the Alliance, of the elders, of every word they taught me.” Her voice is level. “Point two: certainty was the thing they used. Point three: I am afraid of it now. If I was wrong about them, I can be wrong about anything.” She looks at you through the grey. “I am certain of you. That frightens me most.”",
      choices: [
        { label: "Tell her to keep asking you questions, always", tone: "right", r: 3, qi: 32, trust: 6, msg: "She nodded once, then asked eleven questions before the fog lifted, and you answered every one." },
        { label: "Take her hand and choose the path for you both", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She let you lead her down the left path, frowning, and did not once let go of your hand." },
        { label: "Point out that both paths meet again below", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "She considered it with great seriousness, then wrote it in her notebook without a number." },
      ],
    },
    {
      id: "qingxue_door_closed",
      minAffection: 90,
      title: "The Door She Closed",
      text: "Dawn finds you outside the herders' hut where last night's storm kept you both, and Su Qingxue stands looking at its door. “Point one: the well-lid. Point two: since then, every door I have slept behind has stood open a hand's width. Sixteen years.” She touches the latch. “Point three: last night I closed it. I did not notice until morning.” She turns to you, and does not number the rest. “I did not need anyone to come, {name}. You were already there.”",
      choices: [
        { label: "Tell her the door can stand however she likes", tone: "right", r: 3, qi: 36, trust: 6, msg: "She closed it behind you both, carefully, then opened it again to let the morning in." },
        { label: "Say you'll close every door she sleeps behind", tone: "demon", d: 2, qi: 38, affection: 6, msg: "Her ears went scarlet, and she said that was not a proposal she could answer with a sword." },
        { label: "Note that the latch is broken anyway", tone: "neutral", qi: 34, affection: 4, trust: 3, msg: "She examined it, conceded the point and laughed aloud, which startled a hare out of the snow." },
      ],
    },
  ],
  shenlian: [
    {
      id: "shenlian_crooked_brows",
      minAffection: 15,
      title: "Crooked Eyebrows",
      text: "Smoke rolls up from a charcoal burner's kiln below the ridge, and Shen Lian sniffs it with professional contempt. “He's running it too hot. He'll lose his eyebrows.” She taps her own, painted in two neat strokes. “Thirteen, child. My first furnace at the Sanctuary. A puff of blue flame and both gone.” She sighs. “They grew back crooked as a drunk's handwriting. I've drawn them on every morning for a hundred and twenty-seven years. Ling Su laughed for a week.”",
      choices: [
        { label: "Go down and warn the charcoal burner", tone: "right", r: 2, qi: 18, trust: 4, msg: "He banked his kiln, kept his eyebrows, and gave Shen Lian a sack of charcoal she called barely adequate." },
        { label: "Ask to see them before she draws them on", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She said it was the most indecent request anyone had made of her in decades, and looked delighted." },
        { label: "Ask how hot is too hot, exactly", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 30 }, msg: "She lectured on flame colour for a full li, and made you name each one back to her." },
      ],
    },
    {
      id: "shenlian_page_from_fire",
      minAffection: 45,
      look: "travel",
      title: "A Page From the Fire",
      text: "Under a rock overhang out of the wind, Shen Lian unpicks a few stitches in her collar and draws out a scrap of paper, brown at the edges. “When they burned my notes, child, I put my hand in the brazier. This is all I saved.” It holds no formula, only one line in an old, sharp hand: ‘Lian. Too much heat again.’ She smiles at it. “Ling Su wrote that in my margins a thousand times. The last thing she ever scolded me for.”",
      choices: [
        { label: "Hold it carefully while she rethreads her collar", tone: "right", r: 2, qi: 24, trust: 5, msg: "She sewed it back in with tiny, perfect stitches, and let you check the last one." },
        { label: "Tell her too much heat suits her", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She told you that had always been the whole problem, child, and did not stop smiling for a li." },
        { label: "Ask to see the hand she burned saving it", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "vitality", amount: 25 }, msg: "She showed you the faint shine of the old scar, and taught you the salve she should have used." },
      ],
    },
    {
      id: "shenlian_letter_unopened",
      minAffection: 75,
      look: "summer",
      title: "Letter Unopened",
      text: "Far below, a river town has hung its dyed cloth along the bank to dry, long ribbons of indigo moving in the summer wind. Shen Lian watches them a long while. “When they made me senior disciple, I wrote to my father. It came back unopened.” Her fingers find a loose thread on her sleeve. “For a century I was proud he never cared. Then one night it struck me, child: I never once asked if he could read.” She lets the thread go. “Someday I'd like to find his vat.”",
      choices: [
        { label: "Promise to go with her when she looks for it", tone: "right", r: 3, qi: 32, trust: 6, msg: "She said nothing for a long while, then told you which river it was, which she has told no one." },
        { label: "Say you'll buy the whole town if the vat is gone", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She laughed, called you a spoilt little Sovereign, and took your arm all the way down the slope." },
        { label: "Ask what colour she would dye first", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "She said indigo at once, and spent the rest of the walk describing the exact blue." },
      ],
    },
    {
      id: "shenlian_eldest_in_room",
      minAffection: 90,
      title: "The Eldest in the Room",
      text: "In a high meadow gone gold at dusk, Shen Lian has done the unthinkable: she lies with her head in your lap and her eyes closed. “For a hundred years I've been the eldest in every room, child. The teacher, the doctor, the scandal. Someone always needs me to know.” A grey strand has slipped across her cheek; she leaves it. “With you I keep forgetting to be.” Her hand finds yours. “Let me be young for an hour, little Sovereign. Don't you dare take my pulse.”",
      choices: [
        { label: "Stay still and let the hour be hers", tone: "right", r: 3, qi: 36, trust: 6, msg: "The hour became two, and she slept through the first stars without once waking to correct anyone." },
        { label: "Take her pulse anyway, very slowly", tone: "demon", d: 2, qi: 38, affection: 6, msg: "She opened one eye, called it medically interesting, and did not move your hand away." },
        { label: "Tuck the grey strand back behind her ear", tone: "neutral", qi: 34, affection: 4, trust: 3, msg: "She let you, eyes still closed, and said she had taken a century to earn that one." },
      ],
    },
  ],
  ruoxi: [
    {
      id: "ruoxi_first_glaive",
      minAffection: 15,
      title: "The First Glaive",
      text: "Below the ridge, mortal farmers are hoeing a spring terrace in a long, patient line. Bai Ruoxi watches them with open approval. “My first glaive was a hoe.” She mimes the grip. “Age six. The clan gave no steel to children. I took one from the kitchen garden. Trained a year in the cabbages.” A short nod at the farmers. “Good tool. Good balance. Grandmother broke it over her knee the day I got real steel.” A pause. “I was angry for a month.”",
      choices: [
        { label: "Ask what her grandmother said when she broke it", tone: "right", r: 2, qi: 18, trust: 4, msg: "She quoted it flatly: tools are for work, steel is for war. Then admitted she still missed the hoe." },
        { label: "Challenge her: hoe against hoe, here and now", tone: "demon", d: 2, qi: 20, affection: 5, msg: "You borrowed two hoes from a baffled farmer; she won three exchanges to two and was unbearable about it." },
        { label: "Go down and help the farmers finish the row", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 30 }, msg: "She took a hoe without asking, finished her half of the row first, and criticised everyone's stance." },
      ],
    },
    {
      id: "ruoxi_eleven_li_barefoot",
      minAffection: 45,
      look: "winter",
      title: "Eleven Li Barefoot",
      text: "Snow lies thin on the trail, and Bai Ruoxi stops to rub her left foot through the boot, scowling. “Toes go white in the cold. Old injury.” She does not elaborate. Then she does. “Night I was expelled. Boots were clan-made. The elders took them back.” Flat. “Eleven li on snow. A yak herder gave me straw sandals. Would not take payment.” She stands. “I do not tell this. It sounds like pity. It is not. It is a fact about toes.”",
      choices: [
        { label: "Warm her foot in your hands at the next rest", tone: "right", r: 2, qi: 24, trust: 5, msg: "She endured it with her jaw set, glaring at the sky, and did not take her foot back for a long while." },
        { label: "Say you'll walk to Frostveil and take the boots back", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She snorted, then considered it seriously for half a li, which was its own kind of answer." },
        { label: "Teach her to push qi into her toes against the cold", tone: "neutral", qi: 22, affection: 2, trust: 3, skillXp: { skill: "vitality", amount: 30 }, msg: "She had it in three tries, and spent the rest of the walk smugly flexing her toes." },
      ],
    },
    {
      id: "ruoxi_student_one_day",
      minAffection: 75,
      look: "summer",
      title: "A Student, One Day",
      text: "In a village below, two small girls are fighting with sticks for swords, badly and with great joy. Bai Ruoxi watches without blinking. “Left one drops her guard. Right one is brave.” A long silence. “I want a student. One day.” She says it like a defeat. “I would teach her the stair. Not the snow.” Her jaw works. “Grandmother was hard. I loved her anyway. I do not know how.” She looks at you. “Afraid I would be hard. And not loved anyway. Do not answer quickly.”",
      choices: [
        { label: "Take your time, then tell her the girl would love her", tone: "right", r: 3, qi: 32, trust: 6, msg: "She looked at the village a long while after you answered, and her shoulders came down a little." },
        { label: "Go down and recruit the brave one on the spot", tone: "demon", d: 2, qi: 34, affection: 5, msg: "The girl's mother laughed you both off; Bai Ruoxi said next year, then, and plainly meant it." },
        { label: "Point out she has already corrected both guards", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "She frowned, conceded it was a habit, and called a correction down to the left one anyway." },
      ],
    },
    {
      id: "ruoxi_face_to_face",
      minAffection: 90,
      title: "Face to Face",
      text: "Night on the ridge, a small fire, and Bai Ruoxi does something you have never seen: she lays her glaive down out of reach. Then she sits with her back against yours, as soldiers do on watch. Minutes pass. “Back to back is for fighting,” she says. “Every fire since Frostveil, I sat like this.” She turns around. Faces you. Her knees touch yours. “Not fighting now. Not with you.” She holds your eyes. “Do not make it soft. It already is.”",
      choices: [
        { label: "Hold still and let her look as long as she likes", tone: "right", r: 3, qi: 36, trust: 6, msg: "She looked until the fire burned low, then leaned her forehead against yours and fell asleep." },
        { label: "Pull her the last inch closer", tone: "demon", d: 2, qi: 38, affection: 6, msg: "She came the last inch on her own, glaring as if you had taken the initiative, and stayed." },
        { label: "Push the glaive a little further away", tone: "neutral", qi: 34, affection: 4, trust: 3, msg: "She watched you do it, snorted once, and did not reach for it all night." },
      ],
    },
  ],
  qingcheng: [
    {
      id: "qingcheng_silent_hairpins",
      minAffection: 15,
      look: "travel",
      title: "Hairpins That Never Chime",
      text: "The trail turns to loose gravel, and you notice that Gu Qingcheng's steps make almost no sound on it, nor do the six jade pins in her hair. “My first lesson in the Empress's palace, Sect Master. I was fourteen. A lady who chimes is a lady who can be heard leaving a room.” She takes three more silent steps. “They tied a bell to my ankle for a month. Every time it rang, a stroke of the cane.” A faint smile. “I could rob you blind on gravel.”",
      choices: [
        { label: "Tell her the girl with the bell deserved better", tone: "right", r: 2, qi: 18, trust: 4, msg: "She inclined her head, precisely, and her next three steps on the gravel were deliberately loud." },
        { label: "Say you'd hear her leave any room you were in", tone: "demon", d: 1, qi: 20, affection: 5, msg: "She said that was either a compliment or a threat, and that she would accept both." },
        { label: "Try to cross the gravel as quietly as she does", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "hunting", amount: 25 }, msg: "You managed four steps before she heard you, and she awarded you a passing mark with interest." },
      ],
    },
    {
      id: "qingcheng_auditing_the_floor",
      minAffection: 45,
      title: "A Woman Auditing the Floor",
      text: "Drums rise from a village below, where the farmers dance the spring planting in two long lines. Gu Qingcheng watches with the expression of a creditor. “I will tell you the one thing I ever failed, Sect Master. Dance.” She sips from her flask. “Two years of lessons, to please the Patriarch. The dance mistress wept before the Empress. She said I danced like a woman auditing the floor.” A dry pause. “So he set me to copying instead. My feet bought my career.”",
      choices: [
        { label: "Ask her to dance one line with you anyway", tone: "right", r: 2, qi: 24, trust: 5, msg: "She danced it badly, precisely and with total dignity, and did not once look at her feet." },
        { label: "Offer to pay handsomely to watch her audit a floor", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She named a ruinous price, accepted your counter-offer, and audited the floor with you until sunset." },
        { label: "Point out that she walks in perfect time", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "She considered this, conceded the point, and added a line to her ledger that she would not let you read." },
      ],
    },
    {
      id: "qingcheng_owned_hand",
      minAffection: 75,
      title: "The Hand He Owned",
      text: "Rain drums on the shrine roof where you wait out the storm, and Gu Qingcheng traces characters in the dust on the altar with one finger. Beautiful, even, perfect. She looks at them with distaste. “After I left the Citadel, I tried for a year to change my hand. I could not. Every letter I write, my lord, is in the hand the Patriarch owned.” She wipes them away. “I fear that was all I was ever worth. A hand.” Then, very evenly: “Tell me what else.”",
      choices: [
        { label: "Tell her what else, plainly, one item at a time", tone: "right", r: 3, qi: 32, trust: 6, msg: "She listened without interrupting, which she never does, and asked for the list again in writing." },
        { label: "Take her hand and say it is yours now, not his", tone: "demon", d: 2, qi: 34, affection: 6, msg: "She called the terms unacceptable and did not withdraw her hand until the rain stopped." },
        { label: "Write a line in the dust in your own poor hand", tone: "neutral", qi: 28, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "She corrected four of your strokes, then left your clumsy line on the altar for the next pilgrim." },
      ],
    },
    {
      id: "qingcheng_empty_sleeves",
      minAffection: 90,
      look: "summer",
      title: "Nothing Up Her Sleeves",
      text: "On a warm summer evening Gu Qingcheng walks the ridge in a robe you have never seen: plain silk, narrow sleeves, no phoenix. “Since the Citadel I have not owned a sleeve without a hidden pocket, my lord. A blade, a cipher, a way out.” She lifts her arms. The silk falls straight. “This one has nothing. I had it made for the road.” She steps close, perfectly composed; only her voice gives her away. “Nothing up my sleeves. Nothing held back. Search, if you need to.”",
      choices: [
        { label: "Tell her you don't need to search, and never will", tone: "right", r: 3, qi: 36, trust: 6, msg: "She looked at you a long moment, then laughed softly and admitted she had hoped you would say exactly that." },
        { label: "Search, slowly and very thoroughly", tone: "demon", d: 2, qi: 38, affection: 6, msg: "You found nothing in either sleeve, and she declared the audit satisfactory, a little out of breath." },
        { label: "Ask where she keeps her coin purse now", tone: "neutral", qi: 34, affection: 4, trust: 3, stones: 30, msg: "She said in your pocket, my lord, and slipped it there before you could object." },
      ],
    },
  ],
};
