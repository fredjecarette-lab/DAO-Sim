// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 1: linyue, waner, qingxue, shenlian, ruoxi. She is the draw: each painting is of HER, posed for the viewer
// (who is the Sovereign); he appears at most as a hint at the edge, and only where the moment needs him.
import type { BookPlateSpec, PlatePrompts } from "./types";
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";

/** The Sovereign by his default name, for Gemini (kept apart so the text lint can tell it from game text). */
const MO = "Mo Xuanye";

/** Closes every prompt: the house style for the book plates. */
const STYLE =
  " Style: painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, a full-screen 9:16 portrait; no text or lettering anywhere in the image.";

export const MORE_1: Record<string, BookPlateSpec[]> = {
  // ------------------------------------------------------------------------------------------------ Lin Yue
  linyue: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Every Drop Held Still",
      caption:
        "They had called her the quiet girl who boiled the medicine; on Cloudpeak, in the rain, every drop of dew on the mountain stopped falling when she asked it to.",
    },
    {
      n: 5,
      part: 0,
      after: "bond:1",
      kind: "lore",
      title: "The Page Written for Her",
      caption:
        "Through your Fate Sight her red thread, with its black knot, ran from her wrist into the sky, all the way up to a page Heaven had already painted, and she went on brewing your tonic beneath it, humming.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Dew Against the Lightning",
      caption:
        "The bolt had been written for her terrace, and when it struck you instead she did not scream; she raised every spring of Azure Mist into a dome of dew over your smoking body and dared the sky to try again.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:4",
      kind: "story",
      title: "Her Brother's Pulse",
      caption:
        "She took Lin Feng's pulse at the springs where they had grown up, and told him what she found there, and the voice in his ring had nothing at all to say.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "Up on Her Toes",
      caption:
        "The rain was running off her chin and down her throat, and for one breath, up on her toes with her mind made up, she looked at you as though you were the patient.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "The Ribbon in Your Palm",
      caption:
        "She untied her hair ribbon and pressed it into your palm like a prescription, and her hands, which had never once shaken over a wound, shook.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Among the Flameberries",
      caption:
        "The first Flameberries ripened on a hot night, and she carried a quilt out to the terrace where she had once waited to die and would not let you pick a single one yourself.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "She Opened the Shutters",
      caption:
        "She no longer flinched when the thunder came; she opened the shutters to watch it, and called you to the window to watch it with her, and did not let you watch it for long.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Wrist Where It Was",
      caption:
        "Where the black knot had been there was only your red cord, and she held her wrist out to you across the bridal bed as if you might want to take its pulse.",
    },
  ],

  // ------------------------------------------------------------------------------------------------ Ye Wan'er
  waner: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Crimson Moon Bows",
      caption:
        "Every smile in her father's house had hidden a knife, so she learned to hold the strings herself, and she wore them like jewellery.",
    },
    {
      n: 5,
      part: 1,
      after: "bond:2",
      kind: "lore",
      title: "The Hundredth Child Dances",
      caption:
        "A hundred concubines' children danced for the Crimson Moon marquis every new moon, and the girl at the front smiled the brightest because she had already counted which of the others he meant to send away.",
    },
    {
      n: 6,
      part: 1,
      after: "tale:2",
      kind: "story",
      title: "Crossing Out Heaven",
      caption:
        "The night you told her what Heaven had written for her, she went up on the roof with the oath ink still wet on her finger and struck her own page through, the whole length of the sky.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "The Wrong Woman to Warn",
      caption:
        "Lin Feng drew his righteous sword exactly on cue, through a woman made of incense, while the real one stood behind him swirling his drugged cup and admiring his form.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Plum Wine on Her Lip",
      caption:
        "Your heartbeat never changed under her hand, so she bit your lip for it, and licked the plum wine from her own afterwards as though she had won anyway.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "No Line at All",
      caption:
        "You asked whether she wanted you or only wanted to win, and for one breath the woman who had a line for everything had none, and wound the ribbon's end around your fingers instead.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "The View From Your Seat",
      caption:
        "She said she had always wondered how the hall looked from your seat, and once she knew, she would not give the seat back until dawn.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "A Mirror for Reviews",
      caption:
        "The mirror in the rehearsal room was for her company; the one beside her bath, she told you, was for reviewing you, and the reviews were long.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Script in the Brazier",
      caption:
        "She fed the script to the brazier page by page in her wedding silks, and kept back only the last one, on which she had written nothing at all.",
    },
  ],

  // ------------------------------------------------------------------------------------------------ Su Qingxue
  qingxue: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Frost Across the Tiles",
      caption:
        "She came to inspect you with her sword laid across her palm, and the frost went out from her feet across every roof tile of the tower as though it had been sent ahead to search.",
    },
    {
      n: 5,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "The Seventh Stance, Closed",
      caption:
        "The ambush had been written with an opening in her seventh stance, and the three ‘demons’ who came looking for it found only snow and a sword already there.",
    },
    {
      n: 6,
      part: 3,
      after: "bond:4",
      kind: "lore",
      title: "The Saintess Is Invested",
      caption:
        "They hung the silver token on her when she was twelve and called her the Alliance's shining example, and none of them could see the red thread already tied from her heart to a valley she had never visited.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:4",
      kind: "story",
      title: "Down the White Stair",
      caption:
        "She left the token on the Grand Elder's table and walked down Azure Peak's nine hundred steps in the snow, and she did not once look back to see whether anyone would call her name.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Two Fingers on Her Lips",
      caption:
        "She told you it had not happened, walked as far as the arena gate, and stopped there with two fingers on her lips, as though checking a wound.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "Frost to Running Dew",
      caption:
        "The frost on her window was the last of her guard to give, and it had gone to running dew before her robe reached the floor.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "The Classified Page",
      caption:
        "The new notebook had one page she would not let you read, and she wrote in it lying on her front with her ears scarlet, watching you to make sure you were not trying.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Out Into the First Snow",
      caption:
        "The woman Azure Peak had raised as frost pulled you out into the first snow in nothing but silk, and laughed out loud when you complained of the cold.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Both Hands Free",
      caption:
        "She had planned the night like a campaign and forgotten the first step, so she held out both empty hands, sword-calloused and steady, and let you choose where to begin.",
    },
  ],

  // ------------------------------------------------------------------------------------------------ Shen Lian
  shenlian: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Mistress of Nine Fires",
      caption:
        "The Sanctuary had burned her notes and taken her master's cauldron; it had not occurred to anyone that the fire itself had only ever answered to her.",
    },
    {
      n: 5,
      part: 2,
      after: "bond:3",
      kind: "lore",
      title: "Her Hand in the Fire",
      caption:
        "They burned twenty years of dual-qi formulas in the Sanctuary courtyard and called it decency, and she put her bare hand into the blaze and took one page without looking which.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "Several New Phobias",
      caption:
        "The retrievers had been told to bring back a disgraced old woman's notes; nobody had told them what a disgraced old woman could do with a shelf of reagents and a temper.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:4",
      kind: "story",
      title: "The Cauldron Wakes",
      caption:
        "Ling Su's cauldron had been a masterpiece; this one hummed under her palm like something alive, and she stood listening to it a long while with the key to the hall already in her other hand.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "Slightly Too Strong",
      caption:
        "Slightly too strong, she said, with the last gold drop on her own lip now, and did not step back, and checked the dose again.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "I'll Tell You When",
      caption:
        "She opened her meridians to you with her palm held out and her robe pooled at her waist, and told you she would say when, and then did not say it for a very long time.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Office Hours, Extended",
      caption:
        "The nightly examinations resumed with a thoroughness no medical text required, and of all of them she took notes on none.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Steeped in the Old Cauldron",
      caption:
        "She swore the old cauldron had never brewed anything finer than the bath she drew in it that night, and refused to get out until the water had gone quite cold.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Pins in a Row",
      caption:
        "She took the phoenix crown down pin by pin and laid each one on the table in a neat row, like instruments before an operation, watching you in the mirror the whole while.",
    },
  ],

  // ------------------------------------------------------------------------------------------------ Bai Ruoxi
  ruoxi: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Unbowed Frost",
      caption:
        "Her clan gave her grandmother's art away in the snow; she kept the snow, and every master on the road south learned what she had made of it.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "Found in the Snow",
      caption:
        "The elders buried her grandmother's jade slip by an ancient ice tomb for a wandering swordsman to stumble on, and called it his chance encounter, and called her a traitor for shouting.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "The First Wave Is Hers",
      caption:
        "She had ordered you not to interfere, and you did not, with anything she could see.",
    },
    {
      n: 7,
      part: 3,
      after: "tale:4",
      kind: "story",
      title: "Quenched in Snow",
      caption:
        "She would not beg for the old glaive's art, so she forged a new glaive for a new one, and quenched it in Cloudpeak's snow because the north had taught her nothing else worth keeping.",
    },
    {
      n: 8,
      part: 2,
      after: "kiss:1",
      kind: "intimate",
      title: "One Point Scored",
      caption:
        "She stared at the glaive butt against your chest for a long breath, as if it might take the point back, and then she reached for your collar to claim her prize.",
    },
    {
      n: 9,
      part: 4,
      after: "night:1",
      kind: "intimate",
      title: "At the Bathhouse Door",
      caption:
        "She did not once look back to see whether you followed, until the bathhouse door, where she did, and her ears gave her away.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "A Draw on the Sand",
      caption:
        "The midnight spar ended in a draw, which by her own rules meant you both chose, and the arena sand was cold, and neither of you minded.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Half the Furs",
      caption:
        "At an inn on the road north she claimed the only bearskin by right of conquest, and then, with great reluctance and no hesitation at all, held up its edge for you.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Fist Opens",
      caption:
        "She gave you the fist-salute across the bridal bed, and then opened the fist and reached for you, which she said, for the record, did not count as yielding.",
    },
  ],
};

export const MORE_PROMPTS_1: PlatePrompts = {
  // ---------------------------------------------------------------- Lin Yue
  linyue_4:
    `A frontispiece portrait of Lin Yue, the Lotus Healer of Cloudpeak, standing barefoot on the herb terrace in a summer rain at dusk, in her soft peach and blush healer's robes with her chestnut hair in its long side braid and lotus pins. Her palms are open at her sides and glow with the silver-green light of her Gentle Dew vein, and all around her the rain has stopped in mid-air: thousands of drops and beads of dew hang suspended, each one lit from within, a few drifting toward her hands. She looks straight at the viewer with calm amber eyes and the small firm set of the mouth of a girl who decided to live. Foreground: lotus leaves and dew grass heavy with held drops, a stone mortar by her feet; middle: her figure, the brightest thing in the frame; distance: the stepped terraces climbing to Cloudpeak's restored roofs in blue mist. Palette of rain-grey and jade with her warm peach robes and the silver-green glow where the eye lands first; the mood is serene, gentle power.` +
    STYLE,
  linyue_5:
    `Lore of the Heavenly Script as the Fate Sight reveals it. Lin Yue kneels at a small brazier in her sickroom doorway in her first weeks on Cloudpeak, peach robes and side braid, stirring a purging tonic and humming, unaware; around her left wrist is wound a thin black thread. The thread rises from her wrist up the whole height of the tall frame into the night sky, where an immense faint scroll of heavenly script unrolls across the clouds, its columns illegible, and on it one panel is painted like an old ink illustration: a girl lying dead in a young man's arms on a lotus terrace under lightning. Near her: a cracked roof beam freshly braced overhead and a well bucket of bitter water, the first accidents. Foreground warm (her brazier, amber light on her face), the sky above cold, gold-veined and terrible; the eye climbs the black thread from her wrist to the painted page. The mood is quiet dread around an innocent who keeps on living.` +
    STYLE,
  linyue_6:
    `The Azure Mist lotus rites in a storm, the instant after a tribulation bolt meant for Lin Yue has struck someone else. Lin Yue stands at the centre of the lotus spring terrace, hair torn loose from its braid, peach robes whipping, both arms flung up, and from every spring and pool around her the water rises in silver-green sheets and arches over her into a shining dome of Gentle Dew; lightning forks across the sky above and splinters against it. Her face is furious and tear-streaked, not afraid. At the bottom edge of the frame only a smoking sleeve of black and gold (${MO}'s) lies on the wet stone, the rest of him out of view. In the middle distance, half hidden by rain, the festival crowd shrinks back, and among them a young man in white (her brother Lin Feng) stands utterly still. Storm violet and black above, the dome's jade-silver light around her, the eye held on her raised hands. The mood is fierce, protective defiance.` +
    STYLE,
  linyue_7:
    `Lin Yue back at the Azure Mist springs where she grew up, facing her brother Lin Feng at dawn. She stands in front, in her peach healer's robes with the travelling dust still on her hem, holding his wrist in both hands and taking his pulse, her face composed and sad and very firm, looking up at him. He is a hollow-eyed young man in a stained white robe, an old ring on his finger from which a thin wisp of grey smoke curls into the faint shape of an old man's face, which has nothing to say. Lotus springs and white mist fill the foreground, a pair of mist-cranes stand in the shallows in the middle distance, and the misted terraces of Azure Mist climb into pale gold dawn at the top of the tall frame. Pearl, pale gold and lotus pink, the eye going to her fingers on his wrist; the mood is grief, mercy and a woman who is no one's ending.` +
    STYLE,
  linyue_8:
    `Lin Yue on the herb terrace in a summer storm, the breath before her first kiss, seen from the viewer's eyes (the viewer is the man she is about to kiss, unseen). She has risen up on her toes close to the viewer, soaked through, her thin peach robe soaked to a cling and darkened by rain, its collar pulled loose and slipped off one bare shoulder, the wet silk moulded to her waist and hips, her chestnut braid heavy over her collarbone, rain running down her throat; her hands grip the viewer's collar at the bottom edge of the frame, her face tilted up, lips parted, cheeks flushed, eyes brave and certain. Behind her, oilcloth stretched over the lotus beds snaps in the wind, stakes and a mallet lie in the mud, and the terraces fade into grey rain under a flash of distant lightning. The tall frame keeps her face in the upper middle, the rain-dark terrace below and a stormy sky above. Cool rain-blue and green with the warmth of her skin and blush the focal point; the mood is breathless, clumsy courage.` +
    `${STYLE} ${KISS_LIMITS}`,
  linyue_9:
    `Lin Yue on the night the Script had once set for her death, the threshold of her first night, alone in the frame and facing the viewer (the man she has chosen). She sits on the edge of a low bed behind a painted lotus screen with a single paper lantern burning beside her, her chestnut hair just unbound and falling loose over her shoulders. Her peach outer robe has slipped down to her elbows and lies open behind her, showing what she wore beneath it for him: a short chemise of sheer blush-peach silk chiffon, the lantern light showing her waist through it, its neckline plunging in a deep V almost to her navel between two panels of ivory lace worked as lotus petals, closed down the front only by a row of tiny mint-green bows, the top one already untied; its hem, scattered with small clear crystal beads like drops of dew, ends high on her bare thighs, and a thin gold anklet glints at one ankle. She holds out her hair ribbon toward the viewer on her open palm, her hand trembling, her face scarlet to the throat, eyes lifted shyly and steadily to the viewer's. Foreground: the ribbon and her hand, in sharp focus; middle: her figure in warm lantern light; behind: the lotus screen and the dark herb terrace beyond an open lattice with fireflies. Warm amber and soft peach against deep night blue; the mood is tender, trembling, chosen.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  linyue_10:
    `A hot summer night on Cloudpeak's herb terrace, where the first Flameberries have ripened. Lin Yue lies on her back on a patchwork quilt spread between the rows of red-fruited bushes, alone in the frame, in a dudou halter of sheer mint-green silk embroidered with a single pink lotus, tied only by a thin cord at her neck and another at her waist so that her shoulders, her sides and her whole back are bare against the quilt, and tiny matching silk shorts slit high up both hips, a string of red coral beads like little Flameberries round one ankle; her chestnut hair is spread loose among fallen leaves, one knee raised. She holds a single glossy red Flameberry to her lips and offers it up toward the viewer, smiling, playful and unshy at last. Seen from above at a slant so that she fills the tall frame: the berries glowing like lanterns around her, fireflies, a cup of tea knocked over at the quilt's edge, and at the very top the dark slope of the terrace and a sky of summer stars. Deep green and night blue with crimson sparks of fruit and the warm glow of her skin; the mood is joyful, sensual life on the very spot where she once waited to die.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  linyue_11:
    `A thunderstorm at night in Lin Yue's and her husband's rooms, years into their life together. Lin Yue stands at a tall window she has thrown open to the storm, alone in the frame, in a floor-length night-gown of sheer ivory silk organza slit to the hip on both sides, worn open over a blush-pink lace bodysuit with a plunging front, scalloped cut-outs at her waist and legs cut high on her hips, a fine chain of pale jade beads round her waist. The wind presses the organza against her and flings its open panels back from her bare legs, her chestnut hair unbound and blowing. A white flash of lightning behind her outlines her figure through the organza and the lace; she has turned to look back over her shoulder at the viewer, no longer flinching, and reaches one hand back toward the viewer to draw him to the window. Rain spray, a fluttering herbal on the sill held down by a jar, and the dark herb terraces below lit by lightning fill the frame around her. Storm blue and white light with her warm face; the mood is fearless, inviting and daring.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  linyue_12:
    `Lin Yue's wedding night at Cloudpeak, a quiet instant in the bridal chamber. She kneels on the red silk bridal bed facing the viewer, alone in the frame, her phoenix crown already set aside on a cushion, her red-and-gold bridal robe open and slid down to her elbows over a bridal corset of red lace worked with peach lotus blossoms and edged with tiny pale pearls, its cups shaped like lotus petals and laced up the front with a mint-green ribbon, red lace briefs, and ivory silk thigh-high stockings held by red lace garters hung with small pearl drops; her chestnut hair is half pinned with lotus pins. She holds out her left wrist to the viewer, palm up: around it is tied only a red cord, where once a black thread was wound, and her eyes on the viewer are shining and amused, inviting him to take her pulse. Red candles burn on either side, gauze bed curtains frame her in soft crimson, and beyond a round window a mist-crane flies across the moon. Crimson, gold and candlelight with the small red cord at the centre where the eye goes; the mood is tender, joyful and a little mischievous.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Ye Wan'er
  waner_4:
    `A frontispiece portrait of Ye Wan'er, the Crimson Moon Enchantress, as a mistress of puppets on a dark stage. She stands centre stage in her crimson and black silk robe with gold phoenix embroidery, black waves of hair pinned with gold, fan open in one hand, looking at the viewer over it with gold eyes and a wicked smile. From the fingers of her other hand run fine shining crimson threads down to small marionette-like figures of pompous elders and a righteous young hero, dangling and dancing at her feet. Velvet Nightmare Lotus petals swirl around her in a slow crimson spiral, and behind her rises a vast blood-red moon framed by half-drawn theatre curtains. Foreground: the little puppets and petals on black boards; middle: her figure; distance: the moon. Crimson, black lacquer and gold; the mood is delicious, dangerous glamour.` +
    STYLE,
  waner_5:
    `Lore of the house Ye Wan'er grew up in: the court of the Crimson Moon marquis on a new-moon feast night, long ago. On a raised throne of black lacquer under a crimson moon window sprawls the bored demonic marquis, his face half in shadow, a wine cup tilted in his fingers. Below him, rows upon rows of his concubines' children in bright silks perform for his favour, some dancing, some reciting, some playing lutes, with anxious mothers watching from the shadows of the colonnade. In the front row, at the centre and lit the brightest, Wan'er as a girl of about ten dances with a little fan, smiling a dazzling performer's smile while her eyes slide sideways, coolly measuring the other children. In one shadowed doorway her mother stands with a single hairpin in her hair. Crimson, black and smoky gold, the eye going from the marquis down to the child's knowing eyes; the mood is gilded and chilling.` +
    STYLE,
  waner_6:
    `Night on the roof of Cloudpeak's east courtyard, the night Ye Wan'er learned what Heaven had written for her. She stands on the ridge of the roof in her crimson silks, hair loose and wild in the wind, one bare foot on a roof tile, her finger still red with blood-oath spirit ink, and with her closed fan she slashes upward: across the whole night sky, where a vast faint scroll of heavenly script is unrolled among the stars, a single crimson stroke tears through one painted panel (a seductress dying on a young hero's sword), crossing it out. Her face is laughing and furious at once. Foreground: roof tiles, a spilled ink dish and fallen petals; middle: her figure in silhouette against the sky; top: the great dim scroll and the blazing crimson stroke. Deep indigo and silver with one shocking slash of crimson where the eye goes; the mood is defiant, theatrical revenge on Heaven.` +
    STYLE,
  waner_7:
    `An upstairs room of an inn in Qingyun Border Market at night, the instant Ye Wan'er turns the Script's trap around. In the foreground, a young man in white (Lin Feng) lunges with a shining righteous sword through a figure of Wan'er made of crimson incense smoke, which is coming apart in drifting petals around his blade. Behind him, closer to the viewer and in sharp focus, the real Wan'er leans against a lacquered pillar in her crimson silks, fan open, idly swirling his drugged wine cup in her other hand and smiling at the viewer like a co-conspirator. A clouded censer of Velvet Lotus Incense pours smoke across the floor, an overturned table spills wine and a jade token on a cord glints on the floorboards. Lantern red and smoky violet, the eye going from the lunging blade to her amused face; the mood is wicked, stylish triumph.` +
    STYLE,
  waner_8:
    `On Cloudpeak's gate wall under the moon, the moment after Ye Wan'er's first kiss, seen from the viewer's eyes (he is the man she has just kissed, unseen). She sits on the top of the wall in a sheer crimson silk robe slipped down from one shoulder to bare it and the edge of a black lace bodice, its skirt slit to the hip so that one long leg in a black silk stocking crosses over the other, a jar of plum wine beside her, and leans in close toward the viewer, her fingers hooked in the viewer's collar at the bottom of the frame. Her eyes are half-lidded and her lips parted, and with the tip of her tongue she licks a drop of plum wine from her lower lip, amused and hungry. Behind her the half-ruined gate roof, a great white moon and the dark valley falling away below; foreground: her hand and the wine jar. Moon silver and deep blue with her crimson and the warm glint on her lip; the mood is teasing, charged, dangerous.` +
    `${STYLE} ${KISS_LIMITS}`,
  waner_9:
    `Ye Wan'er's chamber on her first night, staged like an opera with crimson gauze, one lamp and plum wine, at the instant her script falls away. She kneels up on the crimson bed facing the viewer, alone in the frame, her sheer crimson opera robe dropped behind her on the sheets. She wears a black lace bodysuit cut high on the hips and low between her breasts, sheer at the sides, a small gold crescent moon embroidered at each hip, laced up the front from navel to neckline by a single long crimson ribbon, and black silk stockings seamed in crimson up the backs of her legs. The ribbon's end trails toward the viewer; at the very bottom edge of the frame the viewer's own hand (${MO}'s hand in a black-and-gold sleeve) holds it, and she is winding it slowly around his fingers, the lacing loosening as she does. Her black hair spills loose, her face is unguarded for once, lips parted, gold eyes wide and soft, the dare gone out of them. Crimson gauze curtains frame her, the lamp glows behind, and pages of a handwritten script lie scattered and forgotten across the sheets. Crimson and gold lamplight with deep shadow; the mood is tender and vulnerable under the seduction.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  waner_10:
    `Night in Cloudpeak's empty audience hall, lit only by a few low lanterns. Ye Wan'er lounges sideways across the Sect Master's high carved seat on the dais, alone, in a teddy of sheer black silk mesh crossed by straps of crimson velvet like a harness, over both shoulders, beneath her breasts and round her waist, each crossing fastened with a small gold crescent-moon ring, cut high on the hips with garter straps to black silk stockings; over it she wears the Sect Master's own black-and-gold outer robe, open and far too big, its sleeves slipped down to her elbows and its hem spilling down the steps. Her legs are draped over one armrest, a teacup she stole from his desk balanced on her knee, her fan beckoning the viewer forward, her gold eyes on the viewer with a proprietor's smile. Foreground: the steps of the dais and the long dark floor where elders bow by day; middle: her on the seat; behind: the great carved screen and dark rafters. Black lacquer and gold with her crimson as the focus; the mood is playful, possessive and confident.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  waner_11:
    `Ye Wan'er's private bath in the Shadow Hall, late at night. She sits on the broad rim of a deep black lacquer tub heaped with floating crimson lotus petals, alone in the frame, one long leg trailing in the water and the other drawn up along the rim, a cup of plum wine dangling from her fingers. She wears a slip of crimson silk soaked to a wet sheen, clinging and gone half sheer where the water has touched it, on hair-thin straps and slit to the hip on one side; it is cut away to the base of her spine, and a fine gold body chain runs from the nape of her neck down her bare back to rest at her waist. Her wet black hair is swept over one shoulder. She is turned away from the viewer toward a tall bronze mirror, which shows the front of the wet slip, and it is in the mirror that she meets the viewer's eyes, with a slow critic's smile. Candles in red glass, a folding screen painted with masks, curling steam, and her crimson robe dropped on the floor in the foreground. Crimson, black and steamy gold, the eye travelling from her bare back to her reflected gaze; the mood is decadent, teasing and sure.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  waner_12:
    `Ye Wan'er's wedding night at Cloudpeak, the instant before the bed. She kneels beside a bronze brazier in the bridal chamber, alone in the frame, her heavy phoenix crown set down on the floor beside her, her red-and-gold wedding robe fallen open to her elbows and pooled around her knees. Beneath it she wears a bridal bustier of black lace overlaid with a gold-thread phoenix, a fringe of tiny crimson tassels swinging along its lower edge, high-cut crimson lace briefs, and fine gold chains looping from her hips to the tops of sheer black stockings. One by one she feeds the pages of a handwritten script into the flames; she holds the last page, blank, up beside her face between two fingers and looks up at the viewer with a rare unguarded smile, gold eyes bright with firelight. Red candles, crimson gauze bed curtains behind her, embers and burning pages drifting upward through the tall frame like petals. Crimson and fire-gold with soft shadow; the mood is tender, free and quietly wicked.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Su Qingxue
  qingxue_4:
    `A frontispiece portrait of Su Qingxue, the Azure Peak Saintess, on the snowy roof of Cloudpeak's Scripture Tower at night. She stands tall in white and ice-blue robes, silver-white hair streaming in the wind with a jade hairpin, her crystal frost sword laid flat across her open palm, and looks down at the viewer with cool pale-blue eyes. From her feet frost spreads outward across every roof tile in branching feathered patterns, down the eaves and into the dark, and snowflakes hang still around her. Foreground: the frosted tiles and an upturned eave; middle: her figure against the moon; distance: snowbound peaks and the Milky Way. Silver, white and midnight blue with the cold gleam of the blade; the mood is proud, severe beauty.` +
    STYLE,
  qingxue_5:
    `The ambush at the Azure Mist lotus rites in falling snow, at the instant Su Qingxue closes the trap on her attackers. In a snowy plum grove she is caught mid-turn in a low sword stance, white and ice-blue robes flaring, silver hair streaming, her frost sword sweeping a great arc of ice crystals that has already sent three masked attackers in false demonic black reeling into the snow, their blades spinning away. A carved token falls from one attacker's belt in the foreground. Far behind her, small through the snow, a young man in white (Lin Feng) is only now running up with his sword half drawn and his mouth open in a speech. Snow white and plum red, the arc of frost leading the eye to her steady, cold face; the mood is cold, exact mastery.` +
    STYLE,
  qingxue_6:
    `Lore of Azure Peak: the investiture of the Saintess, years before Cloudpeak. In the vast white hall of Azure Peak, rows of disciples in white kneel on the jade floor, and at the centre a girl of about twelve, Su Qingxue, kneels with her back straight while a white-bearded Grand Elder lowers a silver Saintess token on a cord around her neck. Her face is solemn and proud and very young. Above her, in the cold air of the hall, a thin red thread that only Fate Sight would show runs from her heart up through a high window and away across the clouds toward a distant green valley. Foreground: the kneeling rows and the elder's sleeves; middle: the girl and the token; top: the window and the thread. Cold white, silver and pale blue with the red thread as the single warm line where the eye goes; the mood is grand, cold and quietly ominous.` +
    STYLE,
  qingxue_7:
    `Su Qingxue walking out of Azure Peak for the last time, in snow. She comes down the long steep white stair from the great hall alone, white robes and silver hair whipped by wind, frost sword at her hip, her chin up and her eyes forward, not looking back. High above her at the top of the stair, through the hall's open doors, a silver token glints small and alone on a dark table and grey elders stand frozen. The stair descends from the top of the tall frame to her near the bottom, where it disappears into cloud, and lotus offerings for a burned village are tucked in her sleeve. Snow white and slate grey with her pale figure in front; the mood is quiet, absolute resolve.` +
    STYLE,
  qingxue_8:
    `The snowy Martial Arena just after Su Qingxue's first kiss. She has stopped at the arena gate, alone in the frame, half turned back toward the viewer, white robes dusted with snow, the collar knocked open in the bout and slipped from one pale shoulder, the slit of her skirt fallen open to the thigh, silver hair coming loose, her frost sword hanging forgotten from one hand with its tip in the snow. Two fingers of her other hand rest on her lips, and she looks back over her shoulder at the viewer with wide eyes, her pale ears and cheeks burning crimson, caught between fury and wonder. Snow falls between her and the viewer; the trampled arena snow with the outline of someone shoved into it lies in the foreground; behind her the gate's dark beams and snowy peaks. White, silver and frost blue with the flush of her face as the warm focus; the mood is breathless and stunned.` +
    `${STYLE} ${KISS_LIMITS}`,
  qingxue_9:
    `Su Qingxue's quarters on her first night, the moment her guard gives way. She stands with her back to a frosted window, alone in the frame, half turned toward the viewer; her white robe has slid all the way down and lies pooled at her bare feet. Beneath it she wears a bodysuit of frost-white sheer lace worked in feathered patterns exactly like the frost on the glass, its long sleeves sheer down her arms, cut away completely at the back to the base of her spine and high on her hips, a thin silver chain hanging at her waist. Her silver-white hair falls unpinned down one side of her bare back; the fingertips of one hand rest on the windowpane behind her, where the feathered frost is melting into running drops of dew wherever the warmth of the room touches it. She looks at the viewer over her shoulder with steady pale eyes and parted lips, her ears pink. Far across the room, small and out of focus, her frost sword lies on a stand by the door. Moonlit blue and silver turning warm where the candle touches her skin; the mood is deliberate, trembling surrender.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingxue_10:
    `Late at night in the bed Su Qingxue now shares with her husband. She lies on her front on top of the rumpled white sheets, alone in the frame, in a very short chemise of pale ice-blue silk, backless, with fine silver chains criss-crossing her bare back from shoulder to hip, her bare legs bent up behind her and crossed at the ankles, a silver anklet on one; her silver hair is loose and spilling over the pillow, and she has been writing in a small notebook propped on the pillow with a brush. She has just noticed the viewer looking, and holds the notebook pressed against her chest, her ears scarlet, eyes narrowed in mock warning and lips fighting a smile. A candle on the bedside table, an inkstone, and a second notebook fallen open on the floor fill the foreground; frost-patterned paper screens glow behind. Soft white, silver and warm candlelight; the mood is playful, shy and secretive.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingxue_11:
    `The first snow of winter at night on the high balcony of the Scripture Tower. Su Qingxue stands in the falling snow alone in the frame, barefoot, in a corset of white silk sewn all over with tiny clear crystal beads like snowflakes and laced at the back with silver cord, and tap shorts of sheer pale-blue silk slit high at both sides; a sheer white silk robe hangs open from her elbows, slipped off both shoulders, its long hem flaring behind her in the wind; her silver hair is loose and starred with snowflakes. She is laughing out loud, head tipped back, one palm turned up to catch the flakes, and with her other hand she reaches toward the viewer to pull him out into the cold. Foreground: the doorway's warm lamplit threshold and a dropped fur blanket; middle: her figure against the snow; distance: the sleeping sect roofs and a dark sky full of flakes. Deep blue, snow white and silver, with the warm glow from the doorway on her skin; the mood is joyful, free and daring.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  qingxue_12:
    `Su Qingxue's wedding night in the bridal chamber at Cloudpeak. She sits on the edge of the red bridal bed facing the viewer, alone in the frame, her phoenix crown and hairpins laid in a precise row on the table beside her, her red-and-gold wedding gown open and fallen from her shoulders to her elbows, spread on the bed around her. Beneath it she wears a bridal bodysuit of white and silver lace plunging to the waist, sheer at the sides and embroidered there with silver plum blossoms, and sheer white silk stockings, one held by a red silk garter at her thigh; her silver hair is loose. She holds out both empty hands toward the viewer, palms up, steady and sword-calloused, nothing in reach of them, and looks at the viewer with frank, soft, unguarded eyes and a small rueful smile. Red candles, red gauze curtains, a window with frost on it beginning to melt. Crimson and gold with her silver and white; the mood is tender, trusting and a little shy.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Shen Lian
  shenlian_4:
    `A frontispiece portrait of Shen Lian, Grand Apothecary, in the heart of Cloudpeak's Nine-Tripod Alchemy Hall at night. She stands among nine great bronze cauldrons, each pouring a pillar of emerald or gold flame up into the dark rafters, her emerald and crimson robes with gold embroidery and her black hair pinned high with jade lotus ornaments, sleeves pushed up her forearms. One hand is raised like a conductor's, the nine fires bending toward it; between two fingers of the other she holds up a perfect glowing gold pill toward the viewer, and she looks at the viewer with an amused, knowing smile. Foreground: the warm stone floor scattered with herbs and reagent vials; middle: her figure; top: the fire pillars and hanging drying herbs. Emerald, bronze and gold flame; the mood is sultry, sovereign mastery.` +
    STYLE,
  shenlian_5:
    `Lore of Bamboo Sanctuary's verdict, twenty years before Cloudpeak. In a courtyard ringed by tall bamboo at night, a great bonfire of paper burns: twenty years of dual-qi formulas and notes, pages curling and flying up as sparks. Grey-robed elders stand in a disapproving line on the steps of the hall behind it. In front of the fire, Shen Lian, younger, in torn emerald robes, her hair coming down, has thrust her bare hand straight into the blaze and is pulling out a single page, her face set, not looking at it, the flames licking her sleeve. A young man in apprentice robes (Gu Wen) watches from the edge with a stricken face. The bonfire fills the centre of the tall frame, sparks rising into a black sky between bamboo; her hand and the one page are where the eye goes. Fire orange, black and bamboo green; the mood is outrage and defiance.` +
    STYLE,
  shenlian_6:
    `Shen Lian holding the doorway of her apothecary wing at Cloudpeak against the Bamboo Sanctuary retrievers. She stands in the shattered doorway in emerald silks, sleeves flaring, hair half loose, one hand flinging a fan of reagent vials that burst in mid-air into blooms of emerald fire and pink paralysing smoke, the other hand raised with a glowing talisman. In the foreground and middle, retrievers in grey Sanctuary robes are blown back, sneezing, tangled in vines that have sprouted from spilled seeds, one with his eyebrows smoking. Shelves of jars behind her glow like ammunition. Emerald, gold and smoky pink with her face fierce and amused; the mood is explosive, witty fury.` +
    STYLE,
  shenlian_7:
    `Midnight in Cloudpeak's Alchemy Hall, the first firing of Shen Lian's new twin cauldron. She stands alone before the newly forged cauldron, a great bronze vessel with two mouths and twin phoenixes coiled around its body, its core of spirit crystal glowing through cast lattices, its first fire waking in emerald and gold. One of her palms rests flat on its rim as if feeling a pulse, and her other hand holds a heavy iron key, half raised toward the locked door behind the viewer; she looks over her shoulder at the viewer with an inviting, conspiratorial smile. Lotus incense smoke curls up through the tall frame, and the hall's high shelves vanish into darkness at the top. Bronze, emerald and crystal light; the mood is intimate, anticipatory pride.` +
    STYLE,
  shenlian_8:
    `Shen Lian in her apothecary wing, the instant after her first kiss, seen from the viewer's eyes. She stands very close, alone in the frame, leaning down toward the viewer, one finger raised as if lifting the viewer's chin, a small cup of gold warming tonic steaming in her other hand. A last gold drop of the tonic glistens on her own lower lip; her eyes are open, appraising and amused, her emerald robe loosened at the collar and open to the swell of her breasts, a glimpse of gold-trimmed emerald lace beneath, its side slit fallen open over one leg. Ginger and orchid steam curls between her and the viewer; behind her, shelves of vials and a warm brazier glow out of focus. Emerald, gold and amber; the mood is slow, teasing and sure.` +
    `${STYLE} ${KISS_LIMITS}`,
  shenlian_9:
    `The night of the first dual refinement in Shen Lian's locked Alchemy Hall. She sits cross-legged on a cushion before the banked, humming twin cauldron, alone in the frame and facing the viewer, her emerald outer robe fallen from her shoulders and pooled on the cushion behind her hips. She wears a bustier of deep emerald silk embroidered with fine gold lines that trace her meridians like an acupuncture chart, fastened down the front with slim gold needles instead of hooks, a chain of small jade beads running from a choker at her throat down between her breasts to her navel, high-cut emerald silk briefs, and sheer black silk thigh-high stockings banded in gold; her black hair is coming down from its jade pins. She holds one palm out toward the viewer, open, and fine threads of jade-green and gold qi drift from her fingertips across the space toward the viewer; her eyes are heavy-lidded, her mouth curved, waiting. The cauldron's ember glow lights her from behind and one side, and the dark hall rises behind. Ember gold, bronze and emerald in deep shadow; the mood is sultry, patient and commanding.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  shenlian_10:
    `Shen Lian's apothecary bench late at night, on one of her ruthlessly long nightly examinations. She perches on the edge of the bench among vials, scales and open formula sheets, alone in the frame, in a teddy of sheer dark-green mesh embroidered with gold-thread orchid leaves and ginseng roots, plunging to the breastbone and cut out at both sides of her waist, a slim gold chatelaine chain at her hip hung with tiny stoppered glass vials, and black silk stockings on emerald satin garters; an emerald silk robe has slipped off her shoulders to her elbows, and one leg is crossed over the other. She raises two fingers toward the viewer in a beckoning, clinical gesture, as if about to take his pulse, and regards him with dry amusement and plain desire. A brush still tucked into her hair, a lamp beside her, glass jars glowing green and amber behind. Emerald, amber and gold; the mood is witty, mature allure.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  shenlian_11:
    `Shen Lian bathing in an old bronze cauldron in the Alchemy Hall after midnight. The great cooling cauldron is filled with steaming herbal water, floating with orchid petals, ginseng and slices of ginger; she sits on its broad bronze rim alone in the frame, her legs in the water to the knee, leaning forward with her arms folded on one raised knee and her cheek resting on them, looking at the viewer with drowsy, satisfied eyes. She wears a slip of emerald silk soaked through and clinging, gone translucent where it is wettest, on thin gold straps, its deep side slit open to the hip and an orchid petal stuck to her wet thigh; her wet black hair is loose down her bare back. Banked fires glow beneath neighbouring cauldrons, and the phoenix ribbon hangs from a hook in the foreground beside her dropped emerald robe. Bronze, ember orange and emerald, the steam softening everything; the mood is languid and content.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  shenlian_12:
    `Shen Lian's wedding night in the bridal chamber at Cloudpeak. She sits at a bronze mirror at a dressing table, alone in the frame and seen from behind and to one side, taking down her heavy phoenix crown pin by pin and laying each pin in a neat row on the table like surgical instruments. Her red-and-gold bridal robe has slipped off her shoulders and down to her elbows, baring her back and a corset of crimson and emerald silk brocade laced down the spine with gold cord, the phoenix ribbon still tied at her waist over it, with high-cut emerald lace briefs and black silk stockings on red garters below; her black hair is half fallen. In the mirror her eyes meet the viewer's, frank and amused and hungry, and the mirror shows the corset's low sweetheart neckline edged in gold. Red candles, red gauze bed curtains behind, a turned key in the chamber door glinting. Crimson, gold and emerald; the mood is mature, unhurried and sensual.` +
    `${STYLE} ${INTIMATE_LIMITS}`,

  // ---------------------------------------------------------------- Bai Ruoxi
  ruoxi_4:
    `A frontispiece portrait of Bai Ruoxi, the Frostveil martial prodigy, on the cracked flagstones of Cloudpeak's Martial Arena at dawn. She stands with her ice glaive planted beside her, its blade breathing frost, in her sleeveless white-silver and pale blue combat silks with leather and bronze guards, her black hair in a high ponytail whipping in the wind. Behind her, a burst of jagged ice shards erupts from the arena floor like a shattered glacier, the aftermath of her Shattered Glacier Thrust, catching the first sun. She stares straight at the viewer with fierce dark eyes rimmed in red, unbowed and challenging. Foreground: cracked stone and ice splinters; middle: her figure; distance: the wall chalked with marks and a cold pink dawn over peaks. Steel blue, white and dawn rose; the mood is fierce pride.` +
    STYLE,
  ruoxi_5:
    `Lore of the Bai clan's betrayal, years before Cloudpeak, on a frozen northern pass at dusk. Before an ancient half-buried ice tomb, Bai clan elders in heavy white furs are burying a softly glowing blue jade slip (her grandmother's Shattered Glacier art) in the snow, arranging it to look as though it had lain there for centuries, while one of them points down the pass where a young wandering swordsman's campfire flickers. In the foreground, young Bai Ruoxi in her northern combat silks strains forward, shouting, held back by two clansmen gripping her arms. Snow swirls; the pass descends through the tall frame from the tomb at the top to the campfire at the bottom. Ice blue, violet dusk and the cold glow of the slip; the mood is bitter injustice.` +
    STYLE,
  ruoxi_6:
    `Cloudpeak's Martial Arena under a grey sky, Bai Ruoxi fighting the first wave of Bai clan envoys alone. She is caught mid-spin, ponytail lashing, sleeveless combat silks and bare arms taut, her ice glaive sweeping a ring of frost that hurls four envoys in white furs off their feet and shatters their swords. On the ridge high behind her, unseen by her, a line of hidden archers has drawn their bows, and two of them are already falling, struck down by a force from outside the frame. Foreground: flying ice and broken blades; middle: her whirling figure; top: the ridge and the archers. Steel grey, white and ice blue; the mood is ferocious and a little ominous.` +
    STYLE,
  ruoxi_7:
    `Night at Cloudpeak's forge, Bai Ruoxi finishing the glaive for her new art. She stands in the snowy yard outside the forge, sleeves gone, bare arms streaked with soot, plunging the glowing new glaive blade into a drift of snow; a great explosion of white steam bursts upward around her. Her face is fierce and joyful in the orange light from the forge door behind her. In the foreground lie a hammer, ironwood hafts and a bound manual with a blank cover beside an inkstone; at the top of the tall frame the steam rises into a dark sky of falling snow. Forge orange and ice white; the mood is triumphant creation.` +
    STYLE,
  ruoxi_8:
    `The Martial Arena on the sixty-first spar, the instant Bai Ruoxi wins her first point, seen from the viewer's eyes. She stands close above the viewer, alone in the frame, the butt of her ice glaive pressed against the viewer's chest at the bottom edge, her chest heaving, the cross-collar of her sleeveless black combat top torn open in the bout to bare her collarbone and the curve of her chest, sweat on her skin and bare arms, the slit of her split skirt showing one long braced leg, black ponytail coming loose. Her free hand is already reaching for the viewer's collar, and she stares down at the viewer with wide fierce eyes and a flush rising up to her ears. Arena dust hangs in the morning light around her, the chalked wall behind. Dust gold and steel blue with her flushed face the focus; the mood is charged and abrupt.` +
    `${STYLE} ${KISS_LIMITS}`,
  ruoxi_9:
    `Cloudpeak's bathhouse, the night Bai Ruoxi finally wins cleanly. She stands at the bathhouse door in drifting steam, alone in the frame, her back to the viewer, her sleeveless combat silks shed in a trail on the floor behind her. She wears a bathing wrap of slate-grey silk with a wet sheen, tied as a halter at her nape and cut away to the base of her spine so her whole back is bare, crossed only by two thin black leather straps buckled in silver like her armour harness, cut high over her hips above bare legs. One hand is pulling her black ponytail loose so her hair falls down her back. She looks back over her shoulder at the viewer with a challenging glare and red ears, daring him to follow. Lanterns glow beyond, over the bath's dark water, and her ice glaive leans by the door. Steam white, lantern gold and cool blue; the mood is bold, impatient desire.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  ruoxi_10:
    `Midnight in the Martial Arena after a spar that ended in a draw. Bai Ruoxi lies on her back on the moonlit sand, alone in the frame, seen from above, her combat silks open and spread on the sand beneath her, in a set of black and crimson silk straps: a bralette of crossed crimson straps fastened with small silver buckles, high-cut black briefs, and a black leather harness belt at her waist with garter straps to black thigh-high stockings; her ice glaive lies beside her, black hair fanned across the sand, one arm flung over her head. She is breathing hard and smirking up at the viewer with fierce, glittering eyes, one hand lifted toward him. Around her, footprints and scuffs in the sand trace the pattern of the duel; at the top of the tall frame a wide sky of stars. Moon silver, sand and steel blue; the mood is playful, fierce and confident.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  ruoxi_11:
    `A wayside inn on the road north, on a snowy night. Bai Ruoxi sits up on a low bed spread with a great heavy bearskin by a crackling hearth, alone in the frame, her black hair loose for once over her shoulders. She wears a short chemise of frost-silver silk with a plunging neckline, laced up both sides with black cord so a ladder of bare skin shows from hip to ribs, thick black ribbed stockings to mid-thigh and a narrow black leather choker. Sitting on the bearskin, she lifts one corner of it toward the viewer with an impatient, flushed look, as if this is a duty she resents. Snow piles against the window behind her, her glaive leans against the wall, and her combat silks hang to dry by the fire. Firelight orange and fur brown against snow blue; the mood is warm, gruff and intimate.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
  ruoxi_12:
    `Bai Ruoxi's wedding night in the bridal chamber at Cloudpeak. She kneels upright on the red bridal bed facing the viewer, alone in the frame, her ice glaive planted in a stand beside the bed with her phoenix crown hung from its haft, her red-and-gold bridal robe open and slipped to her elbows over a bridal corset of crimson lacquered silk plates sewn like lamellar armour scales and buckled in silver down the front, a silver chain belt slung low on her hips over crimson lace briefs, and sheer black stockings held by silver garter clasps; her black hair is loose from its ponytail. She raises her fist in a martial salute toward the viewer and is in the act of opening it into a reaching hand, her eyes fierce and soft at once, ears red. Red candles, gauze curtains, the crimson tassels of her flank banner hung on the wall. Crimson, gold and silver; the mood is proud, tender and loving.` +
    `${STYLE} ${INTIMATE_LIMITS}`,
};
