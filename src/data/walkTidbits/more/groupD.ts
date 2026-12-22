import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  sutang: [
    {
      id: "sutang_fortunes_in_dregs",
      minAffection: 15,
      look: "festival",
      title: "Fortunes in the Dregs",
      text: "At a fair in the village below, a blind woman reads tea leaves for two coppers, and Su Tang watches her with professional interest. At twelve, she says, she read the dregs for the inner disciples' sweethearts behind the tea house. “Two coppers a cup, Sect Master, and I was never once wrong.” She grins. “Because I'd already heard every word they'd said at the next table. Between you and me, the leaves never had a clue.”",
      choices: [
        { label: "Pay for Su Tang’s reading", tone: "right", r: 2, qi: 18, trust: 4, msg: "The old woman foretold a long life and a loud wardrobe, and Su Tang tipped her double for accuracy." },
        { label: "“And what do mine say?”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She peered into your empty cup, went pink, and declared the leaves far too indecent to repeat." },
        { label: "Let her read your cup", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "rites", amount: 25 }, msg: "With grave ceremony she foretold, quite accurately, everything you had told her that morning." },
      ],
    },
    {
      id: "sutang_oolong_means_elder",
      minAffection: 45,
      title: "Oolong Means an Elder",
      text: "On a sun-warmed boulder Su Tang does her accounts, and you notice the ledger is not written in words at all, but in teas. Oolong is an elder. Green is someone who will pay. Lukewarm is a liar. At fifteen, she says, the cook's boy found a page of plain notes and sold it to the elder it named. “I scrubbed latrines all winter for that.” She shuts the book. “Never wrote a plain word again. Nobody's had the key. Till now.”",
      choices: [
        { label: "“I’ll never read it unasked”", tone: "right", r: 2, qi: 20, trust: 5, msg: "She tapped the ledger against your chest, satisfied, and wrote something in it in a tea you did not recognise." },
        { label: "“Which tea am I?”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Something rare and very expensive,” she said, and refused to name it for the rest of the walk." },
        { label: "Learn a few more teas", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "By the next bend you could read a whole line, and she looked proud and alarmed in equal measure." },
      ],
    },
    {
      id: "sutang_iron_bolt",
      minAffection: 75,
      look: "winter",
      title: "The Iron Bolt",
      text: "A shepherd's hut on the snowy ridge has lost its door, and the wind walks straight in. Su Tang stands in the empty frame with a hand on the post, the way she used to stand in the tea-house door. For twelve years, she says, she slept under the tea-house stairs behind a curtain. Anyone could pull it aside. Drunk disciples did. She wedged a broom handle. “First thing I bought with whisper money wasn't a ribbon. It was a bolt. Iron.” Short. Flat. “One day every maid gets a door that locks.”",
      choices: [
        { label: "Promise every maid a lock", tone: "right", r: 3, qi: 24, affection: 2, trust: 5, msg: "She made you shake on it, then counted the maids aloud and named every door that needed one." },
        { label: "“Whoever tries your door answers to me”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Good.” Short and fierce; she walked so close on the way down that your sleeves tangled." },
        { label: "Hang the shepherd a door", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "logging", amount: 30 }, msg: "You cut and hung a rough pine door; she fitted the bolt herself and tested it eleven times." },
      ],
    },
    {
      id: "sutang_birthday_chosen",
      minAffection: 90,
      title: "A Birthday Chosen",
      text: "Early spring on the high ledge, and the first plum blossom has opened. Su Tang sits beside it with her knees tucked up. The tea house counted her birthday from the morning she was found on its steps, she says. “A birthday for being left. I've hated it for twenty years.” She touches the blossom. “So I've picked a new one. Today. The day you walked up here with me and didn't once look past me.” Very quietly: “Don't make a fuss. Just stay.”",
      choices: [
        { label: "Wish her happy birthday, slowly", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "She made you say it twice more, then hid her face in your sleeve and giggled into it." },
        { label: "“Ours, then. Every year”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Greedy,” she whispered, delighted, and tucked the plum blossom into your collar so you would never forget the date." },
        { label: "“So how old are you?”", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "“One,” she decided, and demanded a cake, a song and a nap, in that order, and got all three." },
      ],
    },
  ],

  yunxi: [
    {
      id: "yunxi_catch_the_fairy",
      minAffection: 15,
      look: "summer",
      title: "Catch the Fairy",
      text: "Below the trail, village children play in the morning mist, one hiding and the rest hunting. Yun Xi watches with frank envy. In Azure Mist, she says, the children call it Catch the Fairy, and for sixty years she has joined in from inside her own fog, letting the smallest one find her. “I have been caught some four thousand times, Sect Master.” A faint, wounded dignity. “Not once in all that time has anyone asked me to hunt.”",
      choices: [
        { label: "Make her the hunter", tone: "right", r: 2, qi: 18, trust: 4, msg: "She found every child within a breath, apologised to each one, and glowed for the rest of the morning." },
        { label: "Hide in her mist. Dare her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She caught you at once, by the collar, and took a remarkably long time letting go." },
        { label: "Ask how the smallest one wins", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "She showed you how to thin the mist one breath at a time, and your own breathing went still as a pond." },
      ],
    },
    {
      id: "yunxi_sutra_covers",
      minAffection: 45,
      look: "winter",
      title: "Novels in Sutra Covers",
      text: "Snow falls past the mouth of a ruined shrine where you shelter, and Yun Xi draws a small book from her sleeve, bound as a sutra. It is not a sutra. A pedlar who climbs to her terraces each spring, she says, brings her cheap mortal novels, and she rebinds them in scripture covers. This one is about a fox maiden and a ferryman. “I have read the ending eleven times. The sutras end the same way every time, Sect Master. This one ends better.”",
      choices: [
        { label: "Swear to guard her shelf", tone: "right", r: 2, qi: 20, trust: 5, msg: "She lent you the book at once, on condition that you never, ever skip to the end." },
        { label: "Ask for the best scene, aloud", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She read it in a perfectly level voice, and the snow round the shrine melted to the stones." },
        { label: "Offer to rebind the next", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "You stitched a sutra cover that evening; she judged the binding sound and the title far too honest." },
      ],
    },
    {
      id: "yunxi_never_past_first_light",
      minAffection: 75,
      title: "Never Past First Light",
      text: "Noon sun lies warm on a shrine step, and Yun Xi's head dips once, twice, before she sits upright as if struck. When she was forty, she says, a fever thinned her mist for three nights, and bandits walked into the valley through the gap. She held the terraces on her knees until the fever broke. “In eighty years I have not once slept past first light.” She smooths her sleeve. “I am afraid of what comes in while the Fairy dreams.”",
      choices: [
        { label: "Keep watch. Let her sleep", tone: "right", r: 3, qi: 26, affection: 3, trust: 4, msg: "She slept an hour against the shrine post, and woke astonished that the world had not ended." },
        { label: "“Nothing comes near while I’m here”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She studied you a long moment, then laid her head on your shoulder and let her eyes close." },
        { label: "Breathe the watch, back to back", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "You breathed together until she dozed, her mist curled round you both like a drawn blind." },
      ],
    },
    {
      id: "yunxi_two_notes_falling",
      minAffection: 90,
      title: "Two Notes, Falling",
      text: "Dusk on the ridge, and the first star comes out over the western hills. Yun Xi walks a long while in silence before she speaks. Her mother, she says, never called her Yun Xi. She called her A-Xi, and sang it, two notes, falling. “No one living has heard it. I was a girl when the last person who used it died.” Her fingers find yours. “I do not ask you to say it. I only wanted one person on this earth to know.”",
      choices: [
        { label: "Say it once, two notes falling", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "Her mist warmed and beaded on both your sleeves, and she did not speak again until the gate." },
        { label: "“Only when we’re alone, then”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Only then,” she agreed, very low, and held your hand the rest of the way as if sealing it." },
        { label: "Ask about her mother’s singing", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "She told you of a small woman with flour on her sleeves, and smiled at every word." },
      ],
    },
  ],

  mingyue: [
    {
      id: "mingyue_string_on_purpose",
      minAffection: 15,
      look: "summer",
      title: "A String on Purpose",
      text: "By a stream on a hot afternoon, a string on Ming Yue's pipa snaps with a crack like a whip, and she only smiles. On the boat, she says, a broken string meant a night off, because Madam Rong was too mean to keep spares. “So at ten, darling, I learned to break one exactly when I wanted. A twist of the peg, a little too much heart.” She restrings it with quick fingers. “I still can. That one was for the heat.”",
      choices: [
        { label: "Buy her a coil of strings", tone: "right", r: 2, qi: 18, trust: 4, msg: "Spares had ruined many a girl’s night off, she said, and kept the coil very close all the same." },
        { label: "“Break another. Rest with me”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She snapped one at once, without looking, and spent the afternoon with her head in your lap." },
        { label: "Learn the trick with the peg", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "You broke three strings trying; she broke one, laughing, exactly when she said she would." },
      ],
    },
    {
      id: "mingyue_her_own_tune",
      minAffection: 45,
      look: "travel",
      title: "A Tune of Her Own",
      text: "At the rest stone Ming Yue tunes her pipa, then plays something you have never heard: slow, low, a little crooked, like water under a hull at dawn. Halfway through she stops dead. “Fourteen years, darling, and every song I played was asked for. Willows. Partings. The moon, always the moon.” She flattens the strings with her palm. “That one is mine. Nobody asked for it. I've never let anyone hear the end.” She laughs, too brightly. “Neither have I.”",
      choices: [
        { label: "“Finish it when it’s ready”", tone: "right", r: 2, qi: 20, trust: 5, msg: "She played the first half again, slower, and this time did not laugh when she stopped." },
        { label: "“That tune is for me alone”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Greedy,” she said, delighted, and swore no guest of the court would ever hear a note of it." },
        { label: "Write the notes down for her", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "She corrected your notation twice, then kept the page folded inside her pipa case." },
      ],
    },
    {
      id: "mingyue_before_eyes_open",
      minAffection: 75,
      title: "Before I Open My Eyes",
      text: "Thunder cracks right over the ridge, so close the air rings, and Ming Yue presses her hands to her ears and goes white. It passes. She plucks one string, then breathes out. On the boat, she says, old Pan the drummer went deaf at forty, and Madam Rong put him ashore at the next village with one copper. “Every morning, darling, I pluck the A before I open my eyes.” Her voice is plain. “One day it won't be there.”",
      choices: [
        { label: "“I’ll be your ears, if it comes”", tone: "right", r: 3, qi: 24, affection: 3, trust: 4, msg: "A shaky laugh; then she made you promise to describe every song to her badly, the way you do." },
        { label: "“Healers who fail you answer to me”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Terrifying,” she said, with real comfort, and played a tune that rang all the way down the valley." },
        { label: "Promise to brew an ear tonic", tone: "neutral", qi: 20, affection: 2, trust: 3, skillXp: { skill: "alchemy", amount: 30 }, msg: "You talked through the recipe all the way down, and she declared its smell a very unfortunate B flat." },
      ],
    },
    {
      id: "mingyue_note_nobody_named",
      minAffection: 90,
      title: "The Note Nobody Named",
      text: "Moonlight on a quiet pass, and Ming Yue walks without her pipa for once, her arm through yours. She has named every person she has ever met, she says: a low C, a sour E, a drinking song that falls over. “But nobody ever told me what I sound like, darling. Not once, in twenty-seven years.” She stops and turns your face to hers. “You listen better than anyone I know. Tell me. What note am I?”",
      choices: [
        { label: "“The note the song resolves to”", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "She looked at you with her eyes half closed, the way she listens to music, then hummed it softly, and it was exactly right." },
        { label: "Hum her note and keep it", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She shivered, called you a thief, and refused to let you give it back." },
        { label: "“I need more years of listening”", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "“Years,” she repeated, pleased as a cat in the sun, and held you to every one of them." },
      ],
    },
  ],

  huaqian: [
    {
      id: "huaqian_crow_called_ink",
      minAffection: 15,
      look: "travel",
      title: "A Crow Called Ink",
      text: "A crow has followed you along the ridge for a li, hopping from pine to pine. Hua Qian tosses it a crust without looking. “Guild kept crows. Messages.” A pause. “Rule: no names.” At twelve she named one anyway. Ink. Taught it to steal buns from the cook. “Best thief in the Pavilion.” The crow takes the crust. She watches it, very nearly smiling. “Not Ink. Too fat.” Another pause. “Close.”",
      choices: [
        { label: "Share your bun with the crow", tone: "right", r: 2, qi: 18, trust: 4, msg: "The crow ate half and Hua Qian ate the other half, and both looked equally pleased with themselves." },
        { label: "Name this crow yourself, aloud", tone: "demon", d: 2, qi: 20, affection: 5, msg: "You called it Attempt, and she snorted so hard she nearly stepped off the path." },
        { label: "Ask how a crow learns theft", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "hunting", amount: 25 }, msg: "“Patience. Bread. Bad cook.” She showed you the whistle, and the crow came down to your wrist." },
      ],
    },
    {
      id: "huaqian_no_one_dies_in_recipes",
      minAffection: 45,
      title: "No One Dies in Recipes",
      text: "On a windy col Hua Qian writes in the dust with a twig while you rest, and her hand is perfect, every stroke clean as a cut. She learned her first letters from contract slips, she says, and the rest from strangers’ lanterns. Names. Prices. Seven years old. “First word I could write: ‘paid’.” At night now she copies something else. You read the dust: steam the fish, three slices of ginger. “Cookbooks.” She scuffs it out. “No one dies in them.”",
      choices: [
        { label: "Ask her to copy you one", tone: "right", r: 2, qi: 20, trust: 5, msg: "Next morning a fish recipe lay on your desk in perfect calligraphy, sealed with a plum blossom." },
        { label: "“Cook what you copy. For me”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She burned the first fish on purpose, she claimed, and the second was very good indeed." },
        { label: "Write a line beside hers", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "scribing", amount: 30 }, msg: "She corrected two of your strokes with the twig and left the third, which meant it was good." },
      ],
    },
    {
      id: "huaqian_grey_hair",
      minAffection: 75,
      look: "winter",
      title: "Grey Hair, Lots",
      text: "On the snowy ridge an old woman gathers firewood, her hair white as the drifts. Hua Qian watches her the way she watches targets, but her hand is nowhere near a blade. “Guild girls don't get old.” Flat. “Oldest I knew. Thirty-one.” She is twenty-eight. She watches the bent back all the way to the gate. “Want that.” A pause. “Grey hair. Lots. Bad knees.” Her voice drops. “Want to get slow.”",
      choices: [
        { label: "Carry the old woman’s firewood", tone: "right", r: 3, qi: 24, affection: 2, trust: 5, msg: "Hua Qian took the heavier half and asked the woman, very seriously, how her knees were." },
        { label: "“I’ll watch you grow old”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Watching. Every grey hair,” she said, and walked close enough that her shoulder bumped yours." },
        { label: "Teach her a slow breathing form", tone: "neutral", qi: 26, affection: 2, trust: 3, skillXp: { skill: "vitality", amount: 30 }, msg: "She did it badly, on purpose, and her eyes creased above the mask the whole way through." },
      ],
    },
    {
      id: "huaqian_sign_for_safe",
      minAffection: 90,
      title: "The Sign for Safe",
      text: "Night on the ridge, no moon, and Hua Qian walks with her hand in yours, which she still only does where there is no moon. At a ledge she stops. The guild children had a sign, she says: two fingers, then a closed fist, pressed into a palm. Safe. Room's clear. “Used it a thousand times. Lied every time.” She turns your hand over and presses it in, slow. Two fingers. A fist. “Safe.” A breath. “First time I meant it.”",
      choices: [
        { label: "Sign it back into her palm", tone: "right", r: 3, qi: 24, affection: 4, trust: 5, msg: "She closed her hand around yours and did not let go until the gate lanterns came into sight." },
        { label: "“Safe. Always. With me”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Bold,” she whispered, and stayed against your chest, counting nothing at all, until the stars had moved." },
        { label: "Ask for the rest of the signs", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "She taught you nine and refused the tenth, which she said was only for emergencies, and you." },
      ],
    },
  ],

  chilian: [
    {
      id: "chilian_rain_applauds",
      minAffection: 15,
      look: "summer",
      title: "The Rain Applauds",
      text: "A summer shower sweeps over the ridge, and wherever it touches Chi Lian it hisses into steam, until she walks wrapped in a small pink cloud. She has never owned an umbrella, she says. As a girl in the Gorge she ran out into the first rain of every year, arms wide, because the hissing sounded like a hall full of applause. “Three hundred years, boy, and I still do it.” She tilts her face up. “Don't you dare open that parasol.”",
      choices: [
        { label: "Close your parasol; walk with her", tone: "right", r: 2, qi: 18, trust: 4, msg: "You were soaked in a breath; she cackled and steamed you dry with one hand on your back." },
        { label: "Applaud her until the rain stops", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She bowed like a queen to her court and demanded an encore at the next shower." },
        { label: "Listen to the hiss from a pine", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "The hiss of rain on her shoulders was strangely restful, and you breathed in time with it." },
      ],
    },
    {
      id: "chilian_last_cold_thing",
      minAffection: 45,
      look: "travel",
      title: "The Last Cold Thing",
      text: "At a mountain spring you drink from your cupped hands, and Chi Lian watches with an odd look. She dips the ladle; by the time it reaches her lips the water is warm as tea. “Everyone thinks I love warm wine, boy. I love it because it's the only kind there is.” The last cold thing she ever tasted, she says, was snowmelt her old nurse held to her lips when she was five. “Don't tell the six sects. They'd send me ice.”",
      choices: [
        { label: "Hold the ladle to her lips", tone: "right", r: 2, qi: 20, trust: 5, msg: "The water reached her cold for once, and she drank with her eyes shut, like a girl." },
        { label: "Make her ask for the next sip", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She asked through her teeth, with great dignity, and then asked again without the teeth." },
        { label: "Catch snowmelt in a leaf", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "She tipped the leaf onto her tongue before it could warm, and yelped aloud at the shock of it." },
      ],
    },
    {
      id: "chilian_mothers_koi",
      minAffection: 75,
      title: "Mother's Koi",
      text: "Below a ruined hermitage lies an old garden pond, red fish drifting under the leaves. Chi Lian stops at its edge and comes no closer. At sixteen, she says, the winter after her mother went into the Eclipse, she lost her temper beside her mother's koi pond. The water boiled. Every fish. “Everyone thinks I simply hate fish. I let them.” She looks at her own hands. “I'm afraid of what I'd boil, boy, if you ever left.”",
      choices: [
        { label: "“I’m not leaving. Ever”", tone: "right", r: 3, qi: 24, affection: 3, trust: 5, msg: "Her hands were very hot in yours, and slowly, as you held them, they cooled to merely warm." },
        { label: "“If I ever leave, boil the sky”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "A low, startled laugh: the first sensible thing a man had ever told her, she said." },
        { label: "Ask if she restocked the pond", tone: "neutral", qi: 20, affection: 2, trust: 4, msg: "Never, she said; then, a long li later, that perhaps the pond deserved a second spring." },
      ],
    },
    {
      id: "chilian_one_breath_of_cool",
      minAffection: 90,
      title: "One Breath of Cool",
      text: "Sunset on the western ledge, the sky the colour of her steam. Chi Lian turns to you, unusually serious, and lifts one hand. “Three months, boy. Every night, alone in the cold room.” She lays her palm against your cheek, and for one breath it is cool, as cool as anyone's. Then the heat floods back. “Three hundred years of fire, and I learned to be gentle for one breath. For you.” Her voice is rough. “Don't make me do it twice.”",
      choices: [
        { label: "Hold her hand to your cheek", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "You kept it there until the sun was gone, and she let you, warm and quiet." },
        { label: "“Do it twice. I’m watching”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She did, furious and glowing, and kissed your brow afterwards to win back the upper hand." },
        { label: "“The warmth was always the gift”", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "She called you a sentimental boy, then leaned into your side and stayed there until the stars." },
      ],
    },
  ],

  zhaolinyu: [
    {
      id: "zhaolinyu_unappraised_meat",
      minAffection: 15,
      look: "festival",
      title: "Unappraised Meat",
      text: "A village below the ridge holds a night market, and the smoke of grilled skewers drifts up the trail. Zhao Linyu sniffs it with deep suspicion. Her father, she says, forbade street food: “unappraised meat”. At fifteen she slipped out and ate three skewers of something brown at the Metropolis lantern fair. “Sick for two days. Worth every copper.” Click. “Noted: I have not eaten one since. I have also not stopped wanting to.”",
      choices: [
        { label: "Buy two skewers for appraisal", tone: "right", r: 2, qi: 18, trust: 4, msg: "She pronounced them mutton, fairly priced, and ate both before you could claim yours." },
        { label: "Feed her one before she counts", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She chewed with enormous dignity, flushed to the ears, and billed you for the shock." },
        { label: "Ask what’s really on the stick", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "The cook told you in great and unwelcome detail, and Linyu took notes for the Vault kitchens." },
      ],
    },
    {
      id: "zhaolinyu_best_knife_hand",
      minAffection: 45,
      look: "travel",
      title: "The Best Knife-Hand",
      text: "A viper uncoils across the trail, and before you can move Zhao Linyu has pinned it to the dirt with a gold hairpin, thrown underhand. She straightens her sleeve. Bai Zhan taught her, she says, the year after her father died: every dawn, behind the strongrooms. “He says I'm the best knife-hand he never trained.” Click. “My clients believe I faint at blood. It's very good for negotiations.” A pause. “You didn't see that.”",
      choices: [
        { label: "“I saw nothing at all”", tone: "right", r: 2, qi: 20, trust: 5, msg: "“Excellent discretion,” she said, wiping the hairpin clean with the air of a woman tipping well." },
        { label: "“Show me that throw. Slowly”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She did, her hand over yours, and it took far longer than any lesson needed to." },
        { label: "Free the viper; return her pin", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "hunting", amount: 25 }, msg: "You set the snake in the ferns, alive, and she noted that you handled venom like a careful buyer." },
      ],
    },
    {
      id: "zhaolinyu_clay_cup",
      minAffection: 75,
      title: "The Clay Cup",
      text: "In an empty hermit's hut on the ridge, a plain clay cup sits on the sill. Zhao Linyu picks it up and, for once, does not price it. On his last evening, she says, her father handed her a cup just like this one and asked its worth. She priced it at nothing. Clay. “Wrong,” he said. “It's the cup I drink from when I'm happy.” No click. “I still don't know how to price that. I'm afraid I never will.”",
      choices: [
        { label: "“That price is learned, not appraised”", tone: "right", r: 3, qi: 24, affection: 2, trust: 5, msg: "Her fingers walked the cup's rim like abacus beads; then she set it back exactly where it had been." },
        { label: "“Drink from it now. With me”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "You filled it at the stream and shared it, and she would not say what she thought it was worth." },
        { label: "Leave a coin; take the cup", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "She wrapped it in silk for the walk down and entered it in no ledger at all." },
      ],
    },
    {
      id: "zhaolinyu_laugh_she_kept",
      minAffection: 90,
      look: "summer",
      title: "The Laugh She Kept",
      text: "In a summer meadow a goat eats a page of Zhao Linyu's ledger straight out of her hand, and she laughs: not her auction laugh but a loud, helpless honk. She clamps a hand over her mouth, scarlet. Her tutors trained it out of her at eleven, she says; unseemly in a seller. “Nobody's heard that since.” She lowers her hand. “Bai Zhan says Father laughed the same.” Short, now. “I keep it for people I don't charge.”",
      choices: [
        { label: "“Best sound on the mountain”", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "She tried to look severe, failed, and honked again, on purpose this time, just for you." },
        { label: "Make her laugh again, any way", tone: "demon", d: 2, qi: 22, affection: 6, msg: "You found she was ticklish under the ribs, a fact she made you swear never to sell." },
        { label: "Rescue the page from the goat", tone: "neutral", qi: 26, affection: 3, trust: 3, msg: "You recovered half a page, chewed, and she filed it under ‘Losses, cheerful’ with a perfectly straight face." },
      ],
    },
  ],
};
