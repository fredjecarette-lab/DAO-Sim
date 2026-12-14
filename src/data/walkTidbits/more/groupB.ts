import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  luchen: [
    {
      id: "luchen_stepping_stones",
      minAffection: 15,
      look: "summer",
      title: "Stepping Stones",
      text: "A summer stream cuts across the ridge path, and Lu Chen crosses it on the stones with enormous concentration, arms out like a heron. On the far bank he turns, scarlet. “Don't tell the juniors, Big Brother! I can't swim. Master threw me in the river at Willow Ford to teach me, three summers running, and three summers running he had to jump in after me.” He wrings out a sleeve that never got wet. “Master always said the river teaches what it likes. It never liked me!”",
      choices: [
        { label: "Offer to teach him in the shallows, gently", tone: "right", r: 2, qi: 18, trust: 4, msg: "He lasted a whole afternoon in water up to his waist and declared himself a dragon of the deep." },
        { label: "Splash straight across and leave him to catch up", tone: "demon", d: 1, qi: 20, affection: 4, msg: "He charged through after you rather than be left behind, and came out soaked and roaring with laughter." },
        { label: "Show him which stones will roll under his weight", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "He crossed back and forth four times to learn them, and fell in only on the fifth, from pride." },
      ],
    },
    {
      id: "luchen_road_name",
      minAffection: 45,
      title: "A Name from the Road",
      text: "Lu Chen stops at a weathered signpost where the ridge path forks and touches the painted character for road. “The juniors think Lu is a family name, Big Brother. It isn't. When Master caught my wrist at Willow Ford I had no name, only Mouse.” He grins, a little shy. “He called me Lu, for the road he found me on, and Chen, for morning, because he said a boy in tow made every morning start too early.” He salutes the signpost. “I've never told anyone that.”",
      choices: [
        { label: "Tell him it's the best name on the mountain", tone: "right", r: 2, qi: 22, affection: 5, msg: "He said it over to himself under his breath for a whole li, as though trying on new boots." },
        { label: "Call him Mouse, just once, to see his face", tone: "demon", d: 2, qi: 24, affection: 3, trust: 2, msg: "He went red to the ears, then laughed and said only Big Brother would ever be allowed to do that." },
        { label: "Ask what kind of morning he'd choose for his own", tone: "neutral", qi: 20, trust: 4, stones: 15, msg: "Dawn practice, he said at once, bamboo swords clacking and the sun coming up over the arena wall." },
      ],
    },
    {
      id: "luchen_crowd_cheered",
      minAffection: 75,
      title: "When the Crowd Cheered",
      text: "From a ledge above the valley you watch a village fair, where two young men wrestle in a ring of cheering farmers. Lu Chen salutes no one. “Last month I beat an Azure Peak disciple in the open bout at the border market, Big Brother. Three moves. The crowd cheered, and I liked it.” He swallows. “I liked it a lot. The boy who killed Master liked it too. That's what frightens me. What if it's the same thing in me, only smaller, waiting?”",
      choices: [
        { label: "Tell him the fear itself is the difference", tone: "right", r: 3, qi: 28, trust: 5, msg: "He turned that over for a long time, then saluted you slowly, the way he salutes his master's grave." },
        { label: "Tell him to enjoy winning, and choose whom he beats", tone: "demon", d: 2, qi: 30, affection: 4, msg: "He looked shocked, then thoughtful, and admitted Master had enjoyed beating bandits very much indeed." },
        { label: "Ask what he did when the other boy went down", tone: "neutral", qi: 26, affection: 3, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "He had helped him up and bowed, he said, and as he heard himself say it his shoulders came down." },
      ],
    },
    {
      id: "luchen_second_half",
      minAffection: 90,
      look: "winter",
      title: "The Second Half",
      text: "Snow keeps you both under a rock overhang till nightfall, and by the fire Lu Chen takes out a small stitched notebook, its cover rubbed soft. “Master's sayings, Big Brother. I wrote them all down after the funeral so I couldn't lose them.” He turns past the middle, and the hand changes, steadier. “This half is yours. Everything you've said that I wanted to keep.” He closes it gently. “Master's half ends where he did. Please don't let yours end on a page I have to finish alone.”",
      choices: [
        { label: "Write the next line in it in your own hand", tone: "right", r: 3, qi: 34, affection: 6, msg: "You wrote ‘Big Brother always said: we finish it together,’ and he read it ten times before he slept." },
        { label: "Swear you'll outlast Heaven, and him with it", tone: "demon", d: 2, qi: 36, trust: 5, msg: "He laughed, wet-eyed, and told you that was very rude and exactly what he had needed to hear." },
        { label: "Read his half about you and correct the quotes", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "Half of them you had never said, and he refused to change a single one." },
      ],
    },
  ],
  hanfeng: [
    {
      id: "hanfeng_plume_thief",
      minAffection: 15,
      look: "summer",
      title: "The Plume Thief",
      text: "A lean wildcat watches you from a sun-warmed boulder, tail twitching, and Han Feng stops to admire it. “Palace had one like that, kid. Big ginger tom the maids called the Duke. Every night he stole the horsehair plume off my dress helmet, and every morning I bought it back.” He taps his gourd twice. “Dried fish. Two strips a plume. Five years, I paid that cat more than the Emperor paid me.” He snorts. “Heh. Only honest official in the place.”",
      choices: [
        { label: "Leave a strip of dried meat on the boulder", tone: "right", r: 1, qi: 16, affection: 4, msg: "The wildcat took it with enormous disdain, and Han Feng said it had clearly served at court." },
        { label: "Say a guard robbed by a cat deserves the lash", tone: "demon", d: 2, qi: 20, affection: 2, trust: 3, msg: "He roared and said his old captain had told him exactly that, then fed the cat himself." },
        { label: "Ask what became of the Duke", tone: "neutral", qi: 18, trust: 3, stones: 15, msg: "Retired fat to the palace kitchens, he said, and outlived two chancellors and a prince's tutor." },
      ],
    },
    {
      id: "hanfeng_mending_ghost",
      minAffection: 45,
      look: "travel",
      title: "The Mending Ghost",
      text: "Brambles snag Han Feng's coat on the autumn slope and tear a hand's length from the hem. He sits on a stump, pulls a needle from his collar and mends it in thirty quick, tidy stitches. “Don't tell the pups, kid. Palace seamstress, Auntie Fu, taught me. Captain who can't mend his own coat gets laughed at by the maids.” He bites the thread. “Who d'you think darns their practice robes at night? They say it's a ghost.” He taps his gourd twice. “Heh. Ghost's got good hands.”",
      choices: [
        { label: "Keep his secret, and bring him your torn sleeve", tone: "right", r: 2, qi: 22, affection: 5, msg: "He mended it beautifully and charged you one swallow of sorghum, which he then drank himself." },
        { label: "Threaten to tell the pups unless he darns yours", tone: "demon", d: 2, qi: 24, trust: 4, msg: "He threatened you back with the needle, then darned your sleeve anyway, grumbling about blackmailing commanders." },
        { label: "Ask him to teach you the stitch", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "Your stitches came out like a drunk centipede, and he kept the cloth to show the ghost's apprentice." },
      ],
    },
    {
      id: "hanfeng_fading_faces",
      minAffection: 75,
      title: "A Face Gone Missing",
      text: "Rain falls hard on a narrow cut in the ridge, and Han Feng walks it slowly, muttering. Names, you realise: thirty-one of them, in order. At the twenty-third he stops. “Young Sun. Cook's boy. Lisped, ate like a horse.” He taps the gourd twice and doesn't drink. “I've got the name, kid. Can't see his face any more. Twenty years I drank to keep them, and the drink's been taking them a face at a time.” He looks at you. “Scares me worse than any pass.”",
      choices: [
        { label: "Ask him to describe each face, and keep them with him", tone: "right", r: 3, qi: 28, trust: 5, msg: "He talked through all thirty-one in the rain, and Young Sun's face came back somewhere near the end." },
        { label: "Tell him the prince owes him that face as well", tone: "demon", d: 2, qi: 30, affection: 4, msg: "He growled that the prince owed him thirty-one and a jaw, and walked on faster, angrier, steadier." },
        { label: "Suggest a painter draw them from his telling", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "He scoffed, then asked the next morning whether Cloudpeak had a painter who could keep his mouth shut." },
      ],
    },
    {
      id: "hanfeng_off_watch",
      minAffection: 90,
      title: "One Sunrise Off Watch",
      text: "Before dawn you sit on the highest rock of the ridge to wait for the sun, and Han Feng, for once, isn't watching the path behind you. “Forty-five years, kid, and I've never seen a sunrise I wasn't on watch for. Not one.” He taps the gourd twice and sets it down. “When this is done, the lucky boys and the sky that feeds 'em, I want one. A rock like this. You on the next rock, nobody to guard.” He clears his throat. “Heh. That's the whole wish, Commander.”",
      choices: [
        { label: "Promise him that sunrise, and keep this one too", tone: "right", r: 3, qi: 34, affection: 6, msg: "The sun came up gold over the passes, and neither of you looked behind you once." },
        { label: "Tell him you'll make the sky wait for it", tone: "demon", d: 2, qi: 36, trust: 5, msg: "He laughed so loud a hawk left its ledge, and said only you would threaten a sunrise." },
        { label: "Take the watch yourself, so this one counts", tone: "neutral", qi: 32, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "He fell asleep against the rock before the sun cleared the clouds, and you let him sleep." },
      ],
    },
  ],
  xiewuyou: [
    {
      id: "xiewuyou_magistrate_donkey",
      minAffection: 15,
      look: "travel",
      title: "A Donkey Named Magistrate",
      text: "At a narrow plank bridge over a gully, Xie Wuyou pauses, fan half open, and smiles at it as at an old enemy. “I walked to the Imperial Examination with a donkey, my lord. My father named him Magistrate, for his temperament.” He crosses daintily. “Magistrate would not cross bridges. There were nineteen between my village and the capital, and I carried the luggage over every one, then went back for him.” The fan taps his palm. “I placed first. I have always credited the donkey.”",
      choices: [
        { label: "Carry his satchel over the next bridge", tone: "right", r: 2, qi: 18, trust: 4, msg: "He surrendered it with a bow so deep it was nearly a joke, and thanked you at every bridge after." },
        { label: "Ask whether Magistrate ever made it into the Ledger", tone: "demon", d: 2, qi: 22, affection: 4, msg: "“Under ‘obstructions, divine’,” he said gravely, and you were never entirely sure he was joking." },
        { label: "Ask how he got the donkey across in the end", tone: "neutral", qi: 20, affection: 2, trust: 2, stones: 20, msg: "A carrot on the far side and a lie on the near one, he said; it also worked on ministers." },
      ],
    },
    {
      id: "xiewuyou_annals_of_ash",
      minAffection: 45,
      title: "The Annals of Ash",
      text: "Beside a ruined shrine stands a stele worn smooth by centuries of rain. Xie Wuyou reads from it gravely: “The Annals of Ash say: the patient hunter waits for the hare to grow fat.” He lowers the fan. “There is nothing written there, my lord. There never was. My father was a village schoolmaster who ended every argument with the classics. At nine I could not win, so I wrote a classic of my own.” He smiles faintly. “He searched every library in the county for it.”",
      choices: [
        { label: "Ask him for his favourite line from them", tone: "right", r: 2, qi: 22, trust: 5, msg: "He recited it softly, ‘A son who argues is a son who listens,’ and did not say who had written it." },
        { label: "Add a line of your own and dare him to quote it", tone: "demon", d: 2, qi: 26, affection: 4, msg: "He quoted it at the next council, perfectly straight-faced, and the elders all nodded wisely." },
        { label: "Ask whether his father ever found out", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "At the examination banquet, he said, and the old man laughed until he wept into the soup." },
      ],
    },
    {
      id: "xiewuyou_counting_thunder",
      minAffection: 75,
      title: "Counting the Thunder",
      text: "A dry storm walks along the far peaks, lightning without rain, and Xie Wuyou stops talking. His lips move. His fan is shut tight. “Forgive me, my lord. I count,” he says at last. “Flash, then thunder. Since that night I have counted every strike I have seen.” Another flash; he counts to six, and the thunder comes. He breathes. “If one ever comes with no thunder after it, I shall know it was sent. I have never told anyone that I am still waiting.”",
      choices: [
        { label: "Count the strikes aloud with him till it passes", tone: "right", r: 3, qi: 28, trust: 5, msg: "Your voices kept the same pace to the last strike, and his fan opened again, slowly." },
        { label: "Tell him if Heaven sends one, you'll send it back", tone: "demon", d: 3, qi: 32, affection: 4, msg: "He looked at you a long moment and smiled the smile that makes whole courts go quiet." },
        { label: "Point out the thunder has kept its count every time", tone: "neutral", qi: 26, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "“Every time,” he agreed, and he walked through the rest of the storm without counting once." },
      ],
    },
    {
      id: "xiewuyou_laughing_aloud",
      minAffection: 90,
      look: "festival",
      title: "Laughing Aloud",
      text: "Spring lanterns float up from a village below, and Xie Wuyou watches them with his fan closed. “My son once asked why I never laughed aloud, my lord. He was five. I told him I would, when my work was done.” A lantern drifts past the ridge. “Last spring, on this path, you said something about the Grand Elder's beard and I laughed so loud a crow fell off its branch.” He looks at you. “The work is not done. I seem to have kept the promise anyway.”",
      choices: [
        { label: "Make him laugh again, on purpose", tone: "right", r: 3, qi: 34, affection: 6, msg: "It took you most of the descent and a very bad impression of a censor, but he did." },
        { label: "Tell him the work will be done, and he'll laugh twice", tone: "demon", d: 2, qi: 36, trust: 5, msg: "He bowed low and said he would hold you to both, and his eyes were very bright." },
        { label: "Ask what his son found funny", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "Ducks, he said, all ducks, without exception, and by the bottom of the ridge he was smiling." },
      ],
    },
  ],
  baizhan: [
    {
      id: "baizhan_no_mutton",
      minAffection: 15,
      look: "summer",
      title: "No More Mutton",
      text: "Shepherds below the ridge are roasting a sheep in the summer dusk, and the smell climbs the slope. Bai Zhan's nose wrinkles. “Mutton.” A long pause. “Ten winters in the cavalry. Mutton soup. Mutton jerky. Mutton for New Year, mutton for funerals.” He walks faster. “Cook called Fat Gao swore he could make it taste like duck. Couldn't.” He almost smiles. “Made him swear on his ladle never to cook it for me again, Captain. He kept it. Only cook's oath I ever saw kept.”",
      choices: [
        { label: "Buy him millet cakes in the village instead", tone: "right", r: 2, qi: 16, affection: 4, msg: "He ate three in silence, nodded once, and paid for the next round before you could." },
        { label: "Buy a leg of mutton and eat it in front of him", tone: "demon", d: 2, qi: 20, affection: 3, trust: 2, msg: "He watched every bite with a long flat look, and then, at last, barked his one short laugh." },
        { label: "Ask what the cavalry should have eaten", tone: "neutral", qi: 18, trust: 4, skillXp: { skill: "cooking", amount: 25 }, msg: "Bean porridge with dried dates, he said, and talked longer about it than about any battle." },
      ],
    },
    {
      id: "baizhan_jar_under_elm",
      minAffection: 45,
      look: "travel",
      title: "The Jar Under the Elm",
      text: "An old elm leans over a crossroads at the foot of the ridge, and Bai Zhan stops beneath it and looks at the roots. “Don't tell Linyu.” Nod. “Every wage she's paid me. Ten years. In a jar under an elm like this one. Won't say where.” A long pause. “Never let her pay for a drink. Never told her why.” He shoulders the spear. “Day the house of Zhao has a good name again, Captain, it'll need a roof. Road's long. I'm paying for the roof.”",
      choices: [
        { label: "Swear to keep it from her", tone: "right", r: 2, qi: 22, trust: 5, msg: "He nodded first, then gripped your forearm once, hard, and said nothing at all." },
        { label: "Tell him Cloudpeak will quietly double it", tone: "demon", d: 2, qi: 24, affection: 4, msg: "He gave you his long flat look and said, “Quietly,” and you understood that it meant yes." },
        { label: "Ask how much ten years of wages comes to", tone: "neutral", qi: 22, affection: 2, trust: 2, stones: 25, msg: "He told you to the copper, then admitted a proper roof would need about four more years." },
      ],
    },
    {
      id: "baizhan_no_guard_needed",
      minAffection: 75,
      title: "When She Needs No Guard",
      text: "Far below, a caravan winds along the valley road, a young merchant woman at its head giving her guards their orders. Bai Zhan watches a long time. “Linyu does that now. Better than her father did.” Nod. “Good. Swore she'd live. She will.” His thumb works along the spear shaft. “Ten years her guard, Captain. Before that a rider. Before that a brother.” A long pause. “Day she doesn't need a guard, don't know what's left of me. Never said that. Not to her.”",
      choices: [
        { label: "Tell him a brother is what's left, and he's yours", tone: "right", r: 3, qi: 28, affection: 5, msg: "He nodded first, and it was a long while before he trusted himself with any words." },
        { label: "Tell him he'll guard you instead; you're more trouble", tone: "demon", d: 2, qi: 30, trust: 4, msg: "He barked his one short laugh and said that was true, and the pay had better be worse." },
        { label: "Ask what he'd do with a day that needs no guarding", tone: "neutral", qi: 26, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 30 }, msg: "He thought about it all the way down the slope and finally said he would grow something." },
      ],
    },
    {
      id: "baizhan_nick_no_fight",
      minAffection: 90,
      title: "A Nick With No Fight",
      text: "At dusk, on a flat rock above the pines, Bai Zhan polishes his gilded spearhead and counts the nicks aloud, as he does every evening. Then he stops and holds the spear out to you, butt first. “Every nick's a fight, Captain. Want one that isn't.” Nod at your hand. “Mark it. Anywhere. With your knife.” A long pause. “I'll tell its story last, every night. Not a fight. A brother.” He doesn't look at you. “Road's long. Want one good thing on it I didn't bleed for.”",
      choices: [
        { label: "Cut a small mark beside the first nick", tone: "right", r: 3, qi: 34, affection: 6, msg: "He ran his thumb over it a long time, then told its story that night, before all the others." },
        { label: "Carve your seal into the shaft, deep", tone: "demon", d: 2, qi: 36, trust: 5, msg: "He looked at it, nodded slowly, and said now every bandit would know whose spear it was." },
        { label: "Ask what story he'll tell for it", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "He thought, then said, “This rock. Tonight. You,” and that was the whole of the story." },
      ],
    },
  ],
  guwen: [
    {
      id: "guwen_swallowed_seal",
      minAffection: 15,
      title: "The Swallowed Seal",
      text: "A magistrate's sedan chair crawls along the valley road below, gongs and all, and Gu Wen watches it with an odd expression. “Hm. My father had one rule, Patient. Never laugh at a patient.” He adjusts his medicine chest. “Then the county magistrate came to us, having swallowed his own jade seal in a drunken argument about who outranked whom.” A long, dry pause. “Father kept a straight face through three days of purgatives. I was eight. I did not. I went to bed without supper. Worth it.”",
      choices: [
        { label: "Bow to the sedan chair as it passes, gravely", tone: "right", r: 2, qi: 16, trust: 4, msg: "Gu Wen bowed beside you with perfect solemnity and lasted almost to the bend before his shoulders shook." },
        { label: "Ask whether the magistrate's verdicts improved", tone: "demon", d: 2, qi: 20, affection: 4, msg: "“Considerably,” he said, “and for the rest of his life he sealed everything in wood.”" },
        { label: "Ask what dose a swallowed jade seal calls for", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 25 }, msg: "He told you precisely, with a diagram in the dust, and advised you never to need it." },
      ],
    },
    {
      id: "guwen_cracked_furnaces",
      minAffection: 45,
      look: "travel",
      title: "Four Cracked Furnaces",
      text: "A charcoal burner's kiln smokes on the slope, and Gu Wen stops to watch the vents. “Hm. The juniors think I was a prodigy, Patient. I was not.” He taps the kiln's crust with a knuckle. “At Cinnabar Pill Valley I cracked four furnaces in two years. The fourth took the eaves of the east hall with it. Old Mistress Ru had my bags packed.” He straightens. “I begged one more month and slept beside the furnace every night of it. Stubbornness, not talent. Don't tell them.”",
      choices: [
        { label: "Tell him stubbornness saves more lives than talent", tone: "right", r: 2, qi: 22, trust: 5, msg: "“Hm. Plagiarism,” he said; Old Mistress Ru had told him the same, the morning she unpacked his bags." },
        { label: "Threaten to tell the juniors at the next lecture", tone: "demon", d: 2, qi: 24, affection: 4, msg: "He promised you a month of his worst tonic if you did, and you could tell he meant every dose." },
        { label: "Ask what cracked the fourth furnace", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "alchemy", amount: 30 }, msg: "Impatience, he said, and spent the rest of the walk teaching you to read a flame by its colour." },
      ],
    },
    {
      id: "guwen_breath_of_envy",
      minAffection: 75,
      title: "One Breath of Envy",
      text: "On a cliff across the gorge a young hawk makes its first long glide, and the old one follows, then falls behind. Gu Wen watches without a word. Then: “Hm. A confession, Brother. Years ago at the Sanctuary, the first time Qingyang's pill came out cleaner than mine, I was proud of him.” His fingers find his own wrist. “And for one breath, before the pride, I was envious.” He lets go. “Only one breath. But I know what jealous old masters become. I'm afraid of that breath.”",
      choices: [
        { label: "Tell him a man who fears that breath won't become it", tone: "right", r: 3, qi: 28, trust: 5, msg: "He took your wrist, counted, and wrote one line in the folio he would not let you read." },
        { label: "Tell him envy is only ambition left unfed", tone: "demon", d: 2, qi: 30, affection: 4, msg: "“Hm. A dangerous prescription,” he said, and then, quietly, “but not a wrong one.”" },
        { label: "Watch the old hawk with him until it catches up", tone: "neutral", qi: 26, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "The old hawk reached the far ridge at last, and Gu Wen breathed out as if he had been holding it." },
      ],
    },
    {
      id: "guwen_bench_at_foot",
      minAffection: 90,
      look: "winter",
      title: "A Bench at the Foot",
      text: "Winter sun lies thin on the ridge, and halfway down Gu Wen stops at a bench someone has built against a pine. He sits and pats the space beside him. “Hm. I've never wanted anything for myself, Brother. My father put a splint in my hand before I could read, and I simply went on.” He looks down at the valley. “Lately I want something. A small clinic at the foot of Cloudpeak. Chilblains, coughs, nothing Heaven writes about. And you on this bench, being scolded.” He frowns. “It feels like a symptom.”",
      choices: [
        { label: "Promise him the bench, and the chilblains", tone: "right", r: 3, qi: 34, affection: 6, msg: "He took your wrist, counted far longer than he needed to, and said the prognosis was excellent." },
        { label: "Swear Heaven will never write a word about him", tone: "demon", d: 2, qi: 36, trust: 5, msg: "“Hm. Arrogant,” he said, and then, very quietly, “Thank you,” and he meant the arrogance too." },
        { label: "Prescribe him the wanting, twice daily", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 30 }, msg: "He wrote the prescription down, signed your name under it, and filed it at the front of the folio." },
      ],
    },
  ],
};
