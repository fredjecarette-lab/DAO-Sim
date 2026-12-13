// More paintings for the books (round two, see types.ts): frontispieces, action, lore, and the intimate scenes
// that follow her kisses and nights. Numbered after her first plates (plates1-4.ts).
// Writer 6: Leng Shuang, Dugu Xue, Yan Ming, Tie Shan, Feng Ling.
import type { BookPlateSpec, PlatePrompts } from "./types";
import { INTIMATE_LIMITS, KISS_LIMITS } from "./style";

const MO = "Mo Xuanye";
const STYLE =
  "Painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, tall 9:16 full-screen portrait, no text or lettering anywhere.";

export const MORE_6: Record<string, BookPlateSpec[]> = {
  // ── Queen Leng Shuang (realm maiden; round one 1-4) ──────────────────────────────────────────
  lengshuang: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Snow Sovereign",
      caption: "Breath fell as crystals in her throne room, and in ten years no one had stood close enough to see that hers did too.",
    },
    {
      n: 6,
      part: 1,
      after: "court:1",
      kind: "action",
      title: "Absolute Zero Coronation",
      caption: "The star-beasts had pressed on the astral wall all winter, and she ended the siege in one breath without taking off her gauntlets.",
    },
    {
      n: 7,
      part: 1,
      after: "tale:1",
      kind: "lore",
      title: "The Frost Heart's Price",
      caption: "Her physicians had drawn the cold in her meridians on a chart each winter for ten years, and each winter it had climbed one finger nearer her heart.",
    },
    {
      n: 8,
      part: 5,
      after: "dream:5",
      kind: "story",
      title: "Mittens on the Ice Throne",
      caption: "Long after the hold elders had gone she was still sitting on the ice throne in the lopsided grey mittens, and she would not let anyone light the lamps.",
    },
    {
      n: 9,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "That Is All",
      caption: "She said ‘That is all’ and walked away very fast, and she did not notice until the terrace stairs that she had left her gauntlet in your hand.",
    },
    {
      n: 10,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "We Command You to Dare",
      caption: "She gave the order in the royal plural, and the ‘Please’ that followed it was so quiet that only the fire heard it besides you.",
    },
    {
      n: 11,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Review Us Instead",
      caption: "The court believed she was reviewing the border reports, which lay unopened on the steps of the ice throne until dawn.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Snow on Warm Shoulders",
      caption: "For ten years snow had settled on her and stayed; that night you watched every flake melt the moment it touched her.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Bare Hands, No Winter",
      caption: "She told you, very formally, to unlace Us, and by the last silver cord there was no ‘We’ left in the room.",
    },
  ],

  // ── Dugu Xue (round one 1-3) ─────────────────────────────────────────────────────────────────
  duguxue: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Last Blade of the Tomb",
      caption: "She had been looking for nineteen years for a fight that could make one day mean something, and she grinned at every one that might.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "A Hundred Children",
      caption: "Somewhere in that line was a boy who hummed when he was scared; she kept his tune for nineteen years and could never find his name.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "The Blade That Held",
      caption: "Heaven reached for the snap it had written for her, and found Yan Ming's cinnabar folded where the flaw should have been.",
    },
    {
      n: 7,
      part: 5,
      after: "dream:3",
      kind: "lore",
      title: "The Ground Lets Go",
      caption: "Two centuries of killing intent came up out of the graves at midnight, and she stood in the middle of it with her eyes open, saying their names.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "Sloppy Guard",
      caption: "She scored it three out of ten before she had her breath back, then stole the next one before you could ask what a four would take.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Out of Reach",
      caption: "She set her sword on the far side of the room, beyond her own reach, and looked at it a long moment before she looked at you.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "A Rematch of Another Kind",
      caption: "The outer disciples learned to knock, and then learned, too late, that the Arena had no door.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Ash in Every Scar",
      caption: "The Wastes had left ash in the crease of every scar, and she let you find each one, slowly, and pretended she was not counting.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Where Her Sword Sleeps",
      caption: "She hung her red veil on the hilt of her nameless sword, which settled where it slept, and announced that the scale now went to a hundred.",
    },
  ],

  // ── Yan Ming (round one 1-3) ─────────────────────────────────────────────────────────────────
  yanming: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "Mistress of the Furnaces",
      caption: "Half the sabres in the Ashen Wastes bore her little bell stamped by the tang, and not one warlord ever thought to ask what it meant.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:2",
      kind: "lore",
      title: "What the Smith Dreams",
      caption: "For three years the same design came to her in her sleep, perfect to the last fold, and not once did she let herself dream who would carry it.",
    },
    {
      n: 6,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "One Wrong Blow",
      caption: "Every eye that ever saw the halberd called it flawless, and only she knew which of ten thousand blows had been the wrong one, on purpose.",
    },
    {
      n: 7,
      part: 2,
      after: "bond:3",
      kind: "story",
      title: "Eleven Dated Cracks",
      caption: "She had tagged each bell with the day it failed, and she knew every one of the dates the way other women know birthdays.",
    },
    {
      n: 8,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "Easy to Get Burned",
      caption: "She kept the blade whose temper that kiss had ruined, and years later you found it over her bed, tagged with the date like one of her bells.",
    },
    {
      n: 9,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Banked Coals",
      caption: "She folded her apron over the anvil with more care than she ever gave a sash, yours included.",
    },
    {
      n: 10,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "Soot in Odd Places",
      caption: "There were two sooty handprints on her waist that matched your hands exactly, and she held them up against yours to prove it before breakfast.",
    },
    {
      n: 11,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Emberthroat's Warm Water",
      caption: "The mountain that had once wanted her in a halberd kept her bathwater warm now, and she raised her cup to it every time.",
    },
    {
      n: 12,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "The Ribbon on the Hammer",
      caption: "She would not wash for the ceremony, and by morning the red silk bore soot in places the Inner Pavilion's laundress declined to discuss.",
    },
  ],

  // ── Tie Shan (Brotherhood; round one 1-3) ────────────────────────────────────────────────────
  tieshan: [
    {
      n: 4,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The Wall Knocker",
      caption: "He knocked twice on every stone before he trusted it, and he never told anyone what he was listening for.",
    },
    {
      n: 5,
      part: 1,
      after: "tale:1",
      kind: "lore",
      title: "Ninety Days at Grey Ford",
      caption: "The throne forgot them for ninety days, and two thirds of his men lay under the wall they held before anyone remembered.",
    },
    {
      n: 6,
      part: 1,
      after: "bond:2",
      kind: "story",
      title: "The Forty-Second Blow",
      caption: "The first snowflake of the year landed on the shield at the same instant her sword did, and you had bet on the snow.",
    },
    {
      n: 7,
      part: 2,
      after: "tale:3",
      kind: "action",
      title: "His Written Arrow",
      caption: "The arrow had carried his name through a thousand years of story, and it stopped a finger's width into the wyrm scale.",
    },
  ],

  // ── War-Queen Feng Ling (realm maiden; round one 1-4) ────────────────────────────────────────
  fengling: [
    {
      n: 5,
      part: 0,
      after: "open",
      kind: "portrait",
      title: "The War-Queen at Ease",
      caption: "She wore her war-silks gilded so that every soldier on the field could find her, and that, she said, was the whole of her strategy.",
    },
    {
      n: 6,
      part: 1,
      after: "court:1",
      kind: "lore",
      title: "Twelve Banners, Twelve Laws",
      caption: "Each of the twelve banners had its own songs, grudges and drinking laws, and she knew every one by heart and broke them all in turn.",
    },
    {
      n: 7,
      part: 2,
      after: "court:2",
      kind: "action",
      title: "The Wyrm Beneath the Fortress",
      caption: "Heaven had written a war-god to save her from it, and the only light anyone else held in those shafts that day was your lamp.",
    },
    {
      n: 8,
      part: 5,
      after: "dream:4",
      kind: "story",
      title: "Sun, With the Right Heart",
      caption: "After the children had gone home she stayed on the little bench and wrote ‘Sun’ forty times with the right heart, then wiped the slate so no one would know.",
    },
    {
      n: 9,
      part: 1,
      after: "kiss:1",
      kind: "intimate",
      title: "A Kiss Redirected",
      caption: "Heaven had written her a kiss under a red sky that day, and she redirected it, and made very sure her legions saw where it went.",
    },
    {
      n: 10,
      part: 3,
      after: "night:1",
      kind: "intimate",
      title: "Terms of Engagement",
      caption: "Outside, the war drums fell silent one by one on her signal, and she counted them aloud until the last one stopped.",
    },
    {
      n: 11,
      part: 4,
      after: "night:2",
      kind: "intimate",
      title: "The Council Moved Elsewhere",
      caption: "Her officers learned to hold the war council at the cookfire on certain nights, and nobody ever found the marker for the Frostveil border again.",
    },
    {
      n: 12,
      part: 5,
      after: "night:3",
      kind: "intimate",
      title: "Wrapped in the Thirteenth",
      caption: "She wrapped herself in the crooked thirteenth banner against the night wind on the rampart and dared you to call it disrespect.",
    },
    {
      n: 13,
      part: 5,
      after: "wed",
      kind: "intimate",
      title: "Every Buckle",
      caption: "She made you undo every buckle and counted them aloud, and the ring Yan Ming had hammered from the war-god's halberd was the only metal she kept on.",
    },
  ],
};

export const MORE_PROMPTS_6: PlatePrompts = {
  // ── Queen Leng Shuang ────────────────────────────────────────────────────────────────────────
  lengshuang_5: `Queen Leng Shuang of Frostveil, thirty-two, silver hair falling to her waist, eyes pale as the inside of a glacier, sits alone on her ice throne in the Frozen Citadel, wearing the crown of Astral Starsteel, a silver mantle and her white gauntlets, one gauntleted hand resting on the throne's arm and her gaze levelled straight at the viewer, utterly still. Her breath hangs before her lips as a drift of tiny ice crystals. The throne fills the middle of the frame on a high stair of blue ice; at its foot the empty, mirror-bright floor runs toward the viewer, frost ferns spreading from the lowest step. Above and behind her the citadel's shattered astral dome opens on a violet night where meteors streak down to bury themselves in distant glacier spires, glowing where they strike. Palette of ice blues, silver and starlight white, with one faint warm glint of firelight escaping a door far behind the throne; the eye climbs the stair to her face, then up to the falling stars. Regal, cold, magnificent, and very alone. ${STYLE}`,

  lengshuang_6: `Night on Frostveil's shattered astral wall: Queen Leng Shuang stands on the broken battlement in her silver mantle and white gauntlets, one arm raised, unleashing her signature art, Absolute Zero Coronation. From the ice below a vast crown of jagged frost spears erupts in a ring around the wall, impaling and freezing a tide of star-beasts (great crystalline wolves and serpents shot through with starlight) mid-leap, their glow trapped inside the ice. She is in the lower middle of the frame, mantle and silver hair torn sideways by the blast of cold, face calm and merciless; Snow Guard soldiers cower behind her with starsteel spears, their torches blown flat. The upper half is the crown of ice spears blooming outward against a sky full of falling meteors, shards of frost glittering like a second starfield. Palette of electric blue, white and violet, the beasts' trapped light pale gold; the eye goes from her raised hand up through the spears into the sky. Overwhelming, imperious power. ${STYLE}`,

  lengshuang_7: `A lore painting of the Frost Heart art: in her bare stone chamber deep in the Frozen Citadel, Queen Leng Shuang sits in meditation on a white fur, gauntlets off for once and resting beside a cup of pale frost-lotus draught, and her body is shown half-translucent, her meridians drawn as branching rivers of blue ice spreading from her heart like frost on a window, already reaching her shoulders and fingertips. She is in the middle of the frame, eyes closed, face composed, a fine rime on her lashes. Behind her hangs a long physician's chart on silk, a painted figure of a woman with ten rings of blue climbing toward its heart, one for each winter, the newest still wet; an old court physician kneels in the shadow at the edge, head bowed. The foreground holds the steaming cup and two frost lotuses on a lacquer tray; above, a narrow window shows endless snow. Palette of cold blues and bone white, the one warm note the faint pink still left in her lips. Quiet, beautiful and ominous. ${STYLE}`,

  lengshuang_8: `Evening in the throne room of the Frozen Citadel, after the petitioners from the holds have gone: Queen Leng Shuang sits alone on the ice throne, crown on, wearing a pair of lopsided grey wool mittens, a little uneven, knitted by children one row each, her two white starsteel gauntlets set aside on the throne's arm. She holds her mittened hands together in her lap and looks down at them, her composure gently giving way: lips pressed together, eyes bright, the faintest smile. She is in the upper middle of the frame; the long empty hall below her is lit only by the last blue dusk through the high windows, snow-damp footprints of forty petitioners still crossing the floor toward the throne. Frost is visibly melting from the nearest pillar where the warmth of the day has reached it. Palette of soft blue dusk and silver, the grey wool the warmest, most homely thing in the hall; the eye goes from the footprints up to the mittens, then to her face. Tender, private, deeply moved. ${STYLE}`,

  lengshuang_9: `The ice terrace of the Frozen Citadel just after her first kiss: Queen Leng Shuang is walking away very fast across the frosted terrace and has turned to look back over her shoulder at the viewer, her bare right hand pressed to her lips, cheeks flushed pink for the first time in years, frost from the spar still caught in her silver hair. Her silver mantle has swung open and back with the speed of her retreat, showing a close-fitting ice-blue silk gown cut off the shoulders, its bodice clinging, its skirt slit high on one side over a long leg in mid-stride; one white gauntlet is on her left hand, and the right gauntlet is held at the very bottom edge of the frame in a man's hand (the viewer's), the only sign of him. She fills the middle of the frame, her eyes wide, startled and furious and shining. Behind her the terrace stair climbs toward the citadel's blue towers under a pale winter afternoon sky, fine snow drifting. Palette of ice blue and white with the rose of her cheeks and lips as the only warmth; the eye goes from the gauntlet at the bottom up to her hand at her mouth. Charged and breathless. ${STYLE} ${KISS_LIMITS}`,

  lengshuang_10: `The one warm room hidden deep in the Frozen Citadel, firelit, on her first night: Queen Leng Shuang stands before a roaring hearth, crown already set on the mantel, her silver mantle unclasped and slid from her bare shoulders to lie in a heap behind her heels. She stands in a corset of sheer ice-blue silk worked all over with raised silver frost-ferns, like frost on a windowpane, laced up the front with a silver cord, its neckline low and its short sheer panels of ice-blue gauze falling open from its hem over high-cut silver silk briefs, with sheer white stockings to the top of her thighs; her silver hair is loose to her waist and glowing with firelight, and her other hand is held out, bare and palm up, toward the viewer, inviting him to cross the room. Her face is grave and proud, but her glacier eyes are not cold at all, and her lips are just parting on a word. She is in the centre of the frame, alone; the hearth's fire is behind and to one side, rimming her and the silver ferns in gold; furs are heaped on the floor in the foreground, and a small window high on the wall shows its frost beginning to melt, a single drop running down. Palette of firelight gold against silver and ice blue; the eye goes from her outstretched hand to her face. The threshold: the look before. ${STYLE} ${INTIMATE_LIMITS}`,

  lengshuang_11: `The empty throne room of the Frozen Citadel at night, court dismissed: Queen Leng Shuang lounges sideways across her ice throne in a sapphire velvet bodysuit cut high on the hip and plunging to her navel, its sides cut away to a lattice of fine silver chains over bare skin, a crystal snowflake clasped at her breastbone, with a sheer white silk robe fallen open off her shoulders and pooled on the throne behind her; her silver crown is tilted slightly askew, one bare leg hooked over the throne's arm, the other foot resting on a fur thrown down the steps. She crooks one bare finger at the viewer with a slow, very un-queenly smile, chin lifted, absolutely in command. She fills the upper middle of the frame; below her the throne stair runs toward the viewer, and on its steps lie a stack of unopened border reports with their blue wax seals and her two white gauntlets, discarded. Pale moonlight falls through the high windows in long shafts, catching the frost in the air and the silver chains; a single brazier at the foot of the throne throws warm light up onto her legs and face. Palette of moon blue, silver and sapphire with brazier gold; the eye goes up the steps, past the reports, to her finger and her smile. Regal, teasing, daring. ${STYLE} ${INTIMATE_LIMITS}`,

  lengshuang_12: `A snowy night on a high balcony of the Frozen Citadel: Queen Leng Shuang kneels up in a deep round tub of dark starsteel filled with steaming water, snow falling thickly around her, the water lapping only at her hips; her silver hair is piled up and pinned with a single silver pin, loose strands wet against her neck. She wears a slip of sheer white silk soaked through and clinging translucent to her waist and hips, its bodice a lace of silver snowflakes, its straps thin as threads and its back cut low. She rests her folded arms on the tub's rim and her chin on her arms, bare shoulders and the long curve of her back rising out of the steam, and looks up at the viewer with a rare, open, warm smile. Snowflakes land on her shoulders and melt instantly into bright droplets. She is in the lower middle of the frame; the balcony's carved ice balustrade and a white fur robe thrown over it frame her; beyond, the glacier and the holds below glitter under the night, a few warm hearth-lights scattered across the white. Palette of night blue, snow white and steam silver with the rosy warmth of her skin; the eye goes from her smile up through the falling snow. Tender, playful, contented. ${STYLE} ${INTIMATE_LIMITS}`,

  lengshuang_13: `The hidden warm room after her vow on the frozen lake, hearth banked high and roaring: Queen Leng Shuang stands with her back to the viewer before the fire, one hand resting on the mantel, her long white-and-silver wedding gown unlaced and fallen to a pool of silk round her ankles. She stands in a bridal corselet of white silk and silver lace laced up the back with silver cords, the lacing loosened to show a long line of bare back, cut high on the hip, with sheer white stockings held by silver garters tied with crimson bows; her silver hair falls to her waist, tied at the nape with a single crimson silk wedding cord. She looks back over her shoulder at the viewer, her face flushed and her eyes entirely free of ice. Her crown rests on the mantel beside the fire; her two white gauntlets lie dropped on the furs at her feet. At the very edge of the frame, out of focus, a man's hand holds the end of the last silver cord, just pulled loose, the only sign of him. She fills the centre of the frame; the window behind the fire runs with meltwater, frost streaming away. Palette of deep firelight gold and crimson over white and silver; the eye goes from the crimson cord to her face. The vow made flesh. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Dugu Xue ─────────────────────────────────────────────────────────────────────────────────
  duguxue_4: `Dugu Xue, thirty, wild raven hair, a scar across her face and more along her arms, stands among the hundred blades of the Dugu Sword Tomb in the Ashen Wastes, in her torn crimson-black battle silks, her twin brother's broken sword slung across her back and her own blade bare and resting on her shoulder. She grins straight at the viewer, biting her lower lip, eyes bright with battle-hunger. She fills the middle of the frame, low-angle, towering; around her, rusted swords stand planted in the grey ground like a dead forest, leaning at every angle, and ash blows across the scene in long streaks. Behind her the Tomb's great stone door stands open on blackness, and above it a bruised, smoke-red sky. Palette of ash grey, rust and crimson-black, her blade's edge the brightest thing; the eye goes from her grin to the broken sword on her back. Dangerous, alive, thrilling. ${STYLE}`,

  duguxue_5: `A lore painting of the Dugu Sword Tomb trial, long ago: at dusk, a long line of a hundred children of the Dugu clan, aged about eleven, each in plain grey and carrying a sword nearly as tall as themselves, files down a ramp of ash toward the Tomb's great stone door while grey-robed clan elders with torches stand watch on either side. Near the front of the frame walk an eleven-year-old Dugu Xue, raven-haired and fierce, and her twin brother holding her hand; a few places behind them a small boy is humming with his eyes squeezed shut. Above the door, inside the ancestor shrine, a carved stone tablet glows faintly, and from it a thin thread of gold light rises into the clouds, where the vast shadow of an armoured war-god with a halberd looms, waiting. The foreground holds the first steps of the ramp and the elders' torches; the middle the line of children narrowing into the dark; the top the shadow in the sky. Palette of dusk violet, torch orange and ash grey, the gold thread cold and bright; the eye follows the line from the twins to the door to the shadow. Haunting, tragic, quietly furious. ${STYLE}`,

  duguxue_6: `Ashfall Pass under a red sky, at the instant the war-god's halberd strikes: Dugu Xue meets the blow of Duan Lie's blazing halberd with her sword, and her blade holds, its folded steel glowing cinnabar red along a hidden seam where Yan Ming folded Crater Flame Lily ash into it. Around the clash, fine lines of golden script-light that were reaching for her sword snap apart like cut threads and scatter. Dugu Xue is in the foreground, braced low, split lip, ash in her raven hair, torn crimson-black silks whipping, laughing in the war-god's face; Duan Lie is half-cropped at the upper edge, a looming armoured figure with divine fire flaring in his veins, his face shocked. Behind them the pass is a steep black canyon choked with smoke and ash; tiny figures watch from the ridges. Palette of blood red sky, black rock and molten gold, the cinnabar seam the hottest point; the eye goes straight to the unbroken blade. Ferocious, triumphant. ${STYLE}`,

  duguxue_7: `Midnight among the hundred graves of the Dugu Sword Tomb: two centuries of buried killing intent erupt out of the grey ground as a whirling storm of ghostly, translucent blades, hundreds of them, each faintly carrying the shape of a child's face in its sheen, spiralling up into the night. Dugu Xue stands in the eye of the storm in her torn crimson-black silks, unharmed, hair whipped straight up, eyes open, lips moving as she says the names on the stones; the blades stream past her without touching her. She is in the lower middle of the frame, small against the vortex; around her the plain grave stones in rows, one blank stone at her feet with a single weed growing beside it. The upper frame is the spiral of pale blades dissolving into the stars. Palette of night blue and ghost silver against ash grey, her crimson the only colour; the eye spirals from her face up through the blades. Awe, release, grief let go. ${STYLE}`,

  duguxue_8: `Midnight in the Celestial Martial Arena, moonlight on the sand, just after her first kiss: Dugu Xue has pulled back half a breath to glare at the viewer, flushed and breathing hard, her lower lip caught in her teeth, one hand still fisted in the collar of the viewer's robe at the bottom edge of the frame. Her crimson-black silks were torn in the spar and have slipped off one shoulder, the neckline ripped open to her breastbone; sweat shines on her collarbone; her raven hair is wild and stuck to her cheek. A wooden practice sword lies tossed in the sand behind her, another at her feet. She fills the frame from the waist up, close and leaning in, her expression a fierce mix of triumph, hunger and disbelief; behind her the empty tiers of the arena rise into the dark, two startled cranes lifting off a pillar. Palette of cold moonlight silver and deep shadow with the warm flush of her skin and the crimson of her silks; the eye goes to her bitten lip and her eyes. Charged, breathless, combative. ${STYLE} ${KISS_LIMITS}`,

  duguxue_9: `A plain bedchamber at Cloudpeak lit by one guttering oil lamp, the night after Ashfall Pass: Dugu Xue stands with her back three-quarters to the viewer, her torn crimson-black silks shrugged down to her elbows, in a black lace bralette whose back is cut away to two thin crimson straps crossing between her shoulder blades, so her strong bare back, crossed with old scars and fresh bruises, shows whole; black-and-crimson lace briefs ride high on her hips under a harness of narrow black straps, with dark sheer stockings to the thigh. She looks back over her shoulder at the viewer with a crooked, hungry grin that is, for a heartbeat, shy. Her sword belt lies dropped on the floor at her feet; across the room, on a high rack by the door and far out of her reach, rests her sword, and she has angled her body away from it. She is in the centre of the frame; the lamp on a low table throws warm gold across her skin and deep shadows behind; ash still streaks her raven hair. Palette of lamplight amber and crimson-black shadow; the eye goes from the distant sword to her bare back to her eyes. The threshold, brave and raw. ${STYLE} ${INTIMATE_LIMITS}`,

  duguxue_10: `Dusk in the empty Celestial Martial Arena after a hard spar: Dugu Xue leans back against the arena's carved stone wall in a bodysuit of crimson-black lace and leather cut like a duellist's guard, plunging to her navel between two crossed black straps, open at the sides to bare skin, high on the hip, with black thigh-high stockings buckled to it and short black boots; her torn silk outer robe hangs open off both elbows, and a red ribbon is wrapped loosely around one wrist. One knee is bent with her boot flat against the wall. She beckons the viewer with two fingers, chin tipped up, a wicked, delighted grin, sweat on her throat and her raven hair tumbled. Two practice swords lie crossed in the sand at her feet; her own sword is planted upright in the sand a few paces away, forgotten. She fills the middle of the frame; the low sun throws long gold light and her long shadow across the sand; the tiers behind are empty but for a dropped outer disciple's broom. Palette of sunset gold, sand and deep crimson-black; the eye goes from her two fingers to her grin. Bold, playful, demanding a rematch. ${STYLE} ${INTIMATE_LIMITS}`,

  duguxue_11: `A lamplit bathhouse at an inn on the edge of the Ashen Wastes, steam rising: Dugu Xue sits on the broad edge of a deep wooden tub with her back to the viewer, only her legs in the water, grey ash floating on its surface in fine swirls. She wears a slip of sheer black silk soaked through, backless to the waist so every scar on her shoulders and back gleams wet, its thin crimson straps knotted at her nape, the silk clinging dark and translucent at her hips and slit high on one thigh. She has twisted her wet raven hair over one shoulder and looks back at the viewer with a crooked, sleepy grin, cheek on her own shoulder. At the right edge of the frame a man's sleeve and hand hold a dripping washcloth just touching one scar below her shoulder blade, the only sign of him. A plum stone and a jar of sorghum spirit sit on the tub's rim; her sword leans against the far wall, sheathed. She fills the centre; the steam softens the lantern light into a warm haze, and a small window behind shows the grey Wastes at dusk. Palette of steam white, warm amber and ash grey with her skin glowing; the eye goes from the washcloth to her grin. Tender, lazy, intimate. ${STYLE} ${INTIMATE_LIMITS}`,

  duguxue_12: `A wedding chamber at Cloudpeak hung with red silk, late on her wedding night: Dugu Xue sits barefoot on the edge of the bed, her crimson wedding robe slipped off both shoulders to her elbows and open, in a red bridal dudou of crimson silk embroidered with a single black plum branch in white blossom, tied with black cords at her nape and waist, bare-backed and cut deep at the sides, a skirt of sheer crimson gauze parted from hip to hem over her legs in black silk stockings with red garter ribbons, and a narrow black ribbon choker; her raven hair is loose and wild, and a scatter of white plum petals lies on the red coverlet. She laughs at the viewer, head thrown back slightly, one hand holding up ten fingers, then the other hand flashing all ten again, as if counting a score. On the wall above the bed hang her nameless plain-steel sword and, beside it, her twin brother's broken blade, and her red wedding veil is draped over the nameless sword's hilt. She is in the middle of the frame; red candles burn on either side; the light is warm and low. Palette of crimson, candle gold and black, the white petals and steel catching the light; the eye goes from her laugh up to the veil on the sword. Joyful, wicked, fiercely in love. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Yan Ming ─────────────────────────────────────────────────────────────────────────────────
  yanming_4: `Yan Ming, forge-mistress of the Ashen Wastes, warm-faced and curvaceous, copper-red hair tied up high with a leather cord, stands at her anvil in the heart of a roaring forge with her father's golden hammer raised overhead, mid-swing, laughing. Sleeves rolled to the shoulder, leather apron over a heat-kissed silk undershirt, sweat shining on her collarbones and bare forearms, soot on one cheek. The sparks of the blow rise around her in a great arc that takes the shape of a phoenix of fire with outspread wings, her signature art, Molten Phoenix Anvil. She fills the middle of the frame; racks of finished sabres glow along the walls, each stamped with a tiny bell near the tang; through the forge's wide doors behind her, the smoking cone of Emberthroat looms against a red evening sky. Palette of molten orange, gold and soot black, her copper hair burning in the light; the eye climbs from the anvil up the hammer into the fire-phoenix. Warm, joyous, mighty. ${STYLE}`,

  yanming_5: `A lore painting of the smith's dream: late at night in her forge, Yan Ming has fallen asleep at the drafting table in her leather apron, her copper hair loose, her cheek resting on a vast drawing of the Ember Halberd, every fold of it perfect. From the banked coals behind her, smoke rises and takes the shape of the halberd itself, made of living ember, and behind it the shadow of an armoured war-god reaches a giant hand toward its haft. A thin thread of gold runs from the dream-halberd up to the war-god's hand; another thread, black, runs from the halberd down to her own sleeping wrist. She is in the lower middle of the frame, peaceful and unaware; the drawing and her hammer fill the foreground; the dream fills the upper half, dissolving into the forge's smoke-hole and a sky full of sparks. Palette of dim ember red and soot with the gold thread bright and the black thread stark; the eye goes from her sleeping face along the black thread to the halberd and the reaching hand. Beautiful and fateful. ${STYLE}`,

  yanming_6: `Inside the erupting heart of Emberthroat: Yan Ming stands at a makeshift anvil on a shelf of black rock above a lake of lava, in a scorched leather apron, copper hair singed and whipping in the updraft, bringing her hammer down on the Ember Halberd, a magnificent weapon of living ember glowing along every fold. This is the single deliberate wrong blow: her eyes are closed, her jaw set, and at the point of impact a tiny, hairline dark fold forms in the glowing blade. Molten spray arcs around her; far above, on the crater rim, a small figure holds glowing talisman seals against the eruption, venting the mountain. She is in the centre of the frame, low and braced; the lava lake fills the foreground; the crater walls rise on both sides into smoke and a red sky. Palette of white-hot gold and orange against black rock, the hairline flaw the one dark mark; the eye goes from her closed eyes down the hammer to the flaw. Defiant, heroic, secret. ${STYLE}`,

  yanming_7: `The back room of the Artifact Forge at Cloudpeak, lit by one lamp: eleven cracked bronze bells stand and lie stacked around the small room, each with a paper tag tied to it by a string, each with a long jagged crack. Yan Ming sits on the floor among them in her leather apron, knees drawn up, her palm laid flat against the crack of the largest bell, her copper hair falling forward, her face sooty and furious and on the edge of tears. She is in the lower middle of the frame, small among the bells; the lamp beside her throws the bells' shadows huge against the walls; through a half-open door behind her the forge glows red and a figure's shadow (the Sovereign's) falls across the threshold, about to come in. Palette of dull bronze, soot and lamplight amber, the cracks catching the light like lightning; the eye goes from her hand on the crack to her face. Grief, stubbornness, the moment before comfort. ${STYLE}`,

  yanming_8: `The quench trough of the Artifact Forge an instant after her first kiss, steam still billowing: Yan Ming's face is very close to the viewer, her lips parted and just leaving his, her eyes half-lidded and amused, soot on her cheekbone, copper hair escaping its tie and curling in the steam. She holds a pair of long tongs at the frame's edge, the forgotten blade in the water hissing, and her other hand rests flat on the viewer's chest at the bottom of the frame. Her silk undershirt clings damp with steam, unlaced at the neck and sliding off one bare shoulder, sleeves rolled, the leather apron loosened and fallen from that shoulder. She fills the frame from the shoulders up, close and warm; the wall of white steam glows orange from the forge fire behind her, sparks drifting through it. Palette of steam white and forge orange with her copper and rose; the eye goes straight to her mouth and her teasing eyes. Hot, breathless, delighted. ${STYLE} ${KISS_LIMITS}`,

  yanming_9: `The Artifact Forge late at night, the fire banked to a deep red glow: Yan Ming sits on the edge of her heavy oak workbench, leaning back on one hand, her leather apron folded neatly over the anvil beside her and her sweat-damp undershirt dropped on the floor. She wears a corset of oxblood leather riveted with copper and laced up the front with fine copper wire, cut low at the bust and short at the hip, over high-cut black silk briefs, with smoke-grey stockings held by thin leather garter straps on small brass buckles; her copper hair is down over her shoulders, a smear of soot across her collarbone, her free hand resting loosely on her knee. She crooks a finger at the viewer with a low, warm, laughing look, head tilted. She fills the middle of the frame; tools hang on the wall behind her, hammers and tongs gleaming red; the coals glow below and to one side, sculpting her in ember light and deep shadow, glinting on every copper rivet. Palette of ember red, bronze and soot black; the eye goes from the folded apron to her beckoning finger to her eyes. Warm, earthy, unashamed. ${STYLE} ${INTIMATE_LIMITS}`,

  yanming_10: `Morning in the sleeping loft above the forge, sun slanting through gaps in the boards: Yan Ming lies on her front on top of rumpled linen among rolled drawings and a spilled cup, propped on her elbows with her chin in her hands, her legs kicked up behind her. She wears a cropped bralette of copper silk with a phoenix stitched across it in gold thread, tied at the back with a single bow, and high-cut black lace briefs, leaving her back and whole waist bare; on her waist, plain against her skin, are two sooty handprints, and soot streaks her shoulder blades. She grins at the viewer, wickedly pleased, holding one of her own sooty palms up beside her face as if comparing sizes. Her copper hair is a tangle; a hammer hangs on a peg above the bed. She fills the frame lengthwise from the lower left to the upper right; the loft's slanted beams and the warm glow rising from the forge below frame her. Palette of golden morning light, linen white, copper silk and soot black; the eye goes from the handprints to her raised palm to her grin. Playful, shameless, very happy. ${STYLE} ${INTIMATE_LIMITS}`,

  yanming_11: `Night on the slope of Emberthroat, at a natural hot spring in black volcanic rock: Yan Ming sits on the pool's black rock rim with her legs in the steaming water, arms spread along the rocks, her copper hair piled up and pinned with a smith's awl. She wears a slip of sheer amber silk soaked through and clinging like poured honey, its plunging neckline edged with a band of small copper chain links, its straps fine copper chains, the skirt slit high up both thighs. She raises a cup of spiced amber ale toward the volcano's smoking peak in a toast, laughing, eyes on the viewer. A jug of ale stands on the rocks beside her; her folded apron sits on a dry stone. Below and behind her the slope falls away to the lights of Furnace Town and its new bell-frame in the square; above, a faint red glow lines the crater under a sky of stars and drifting ash. She fills the lower middle of the frame; the steam glows with the mountain's warmth. Palette of night indigo and ember red, the steam rosy, her skin and the wet amber silk warm; the eye goes from her raised cup to the volcano. Content, bold, at peace with the mountain. ${STYLE} ${INTIMATE_LIMITS}`,

  yanming_12: `A bedchamber in the Inner Pavilion of Cloudpeak on her consort's night, hung with red silk and lit by tall red candles: Yan Ming kneels on the bed, her red silk robe slipped off both shoulders to her elbows and open, in a phoenix bustier of crimson silk with gold-thread feathers fanning up over the cups, a gold chain harness running from a gold collar at her throat down across her bare waist, sheer red briefs and sheer red stockings on gold garters; her copper hair is loose, soot still visible under her fingernails and a streak of it on her wrist. Beside her on the pillows, as if it were a guest, lies her father's golden hammer with a red phoenix ribbon tied in a bow around its haft. She holds out both sooty hands toward the viewer, palms up, laughing, inviting and unrepentant. She is in the centre of the frame; behind her the red bed curtains are drawn back; the candlelight is warm and close. Palette of crimson and gold with the honest black of soot; the eye goes from the ribboned hammer to her outstretched hands to her face. Joyous, earthy, devoted. ${STYLE} ${INTIMATE_LIMITS}`,

  // ── Tie Shan ─────────────────────────────────────────────────────────────────────────────────
  tieshan_4: `Tie Shan, the Iron Mountain Bastion, a towering, broad, scarred man in his fifties with grey in his beard, stands on the Grand Mountain Gate at Cloudpeak at night, his door-sized iron shield set upright beside him, one scarred fist raised to knock twice on a new stone of the battlement, head bent, listening. A huge iron stew pot simmers on a brazier at his feet, steam curling up past him. He fills the right half of the frame, a dark immovable shape edged in brazier light; along the wall behind him the newly rebuilt stones gleam with fresh mortar. Below, on the sunny terraces, the houses of the Redcinder families sleep under the moon with a goat on a roof. The top of the frame is a clear night sky over the mountain peaks; the bottom the stew pot and a stack of bowls the size of helmets. Palette of moon blue and iron grey with the warm orange of the brazier; the eye goes from his knocking fist to his listening face. Steadfast, gentle, immovable. ${STYLE}`,

  tieshan_5: `A lore painting of the siege of Grey Ford, twenty years before Cloudpeak: on a crumbling winter wall, a younger Tie Shan, black-bearded and gaunt, shield-captain of the Northern Iron Legion, sits against the parapet beside a young officer, Yan Feiyan, lean and hollow-cheeked; between them on a shield they are splitting a single dry ration cake with a knife, each pushing the bigger half toward the other. Around them along the wall the surviving soldiers are skeletal, wrapped in rags, leaning on spears; below the wall, rows of fresh graves in the snow stretch toward a frozen river ford. In the far distance on a ridge, the enemy's campfires; further still, a faint golden palace on the horizon, unconcerned. The two men fill the lower middle of the frame; the graves the middle; the sky a low, heavy grey. Palette of bitter winter greys and browns, the ration cake the only warm colour; the eye goes from the knife to the graves to the distant palace. Hunger, loyalty, bitter humour. ${STYLE}`,

  tieshan_6: `The courtyard below the Grand Mountain Gate on the first day of snow: Dugu Xue, raven-haired in torn crimson-black silks, is mid-leap, her sword striking Tie Shan's great iron shield, and a crack is racing across the shield's face at the instant of impact, iron splinters spraying. Tie Shan, huge and scarred, braced behind it, has just realised, his eyes going wide and his mouth beginning to open in a vast laugh. The very first snowflakes of the year are falling, one caught bright on the shield's rim. They fill the middle of the frame, frozen in the moment; around the courtyard a ring of startled onlookers, Redcinder children and outer disciples, and on the steps in the foreground a jar of sorghum spirit sits waiting. Above, the gate's roof against a pale white sky full of snow. Palette of iron grey, snow white and crimson, the crack a bright silver line; the eye goes to the crack and the single snowflake. Exhilarating, comic, warm. ${STYLE}`,

  tieshan_7: `Ashfall Pass at the moment the Script fires its arrow: Tie Shan stands braced in the black canyon with his new shield of starsteel and Crimson Wyrm scale raised, and the arrow, trailing a long streak of golden script-light, strikes it dead centre and stops, a finger's width deep, the golden light bursting off the shield's red-scaled face in a ring of sparks and dissolving words. His face behind the shield rim is grim, calm, a little amused. He fills the centre of the frame; behind him and to one side Cloudpeak's people hold the flank with drawn blades; far behind on the ridge a young armoured figure with a halberd (Duan Lie) stands waiting for a death that does not come. Ash falls through a smoky red sky. Palette of black rock, red scale and molten gold; the eye goes straight to the arrow in the shield. Unbreakable, defiant of fate. ${STYLE}`,

  // ── War-Queen Feng Ling ──────────────────────────────────────────────────────────────────────
  fengling_5: `War-Queen Feng Ling, conqueror of twelve mercenary banners, lounges in a camp chair heaped with a tiger pelt outside her war tent on the field of black glass below her volcanic fortress, in gilded war-silks and a heavy gold pauldron, her dark wine-red hair held by a horned gold headdress, scars on her bare arms. A curved sabre rests across her knees and a wineskin hangs from one hand; she grins straight at the viewer, chin up, utterly at ease. She fills the lower middle of the frame; behind her twelve tall banners in twelve colours crack in the hot wind in a great ring, and beyond them the fortress glows red at its forge-mouths under a smoky sky. The widows' ledger lies open on a drum beside her, ink pot balanced on it. Palette of crimson, gold and obsidian black with volcanic orange; the eye goes from her grin up to the banners. Bold, glamorous, magnetic. ${STYLE}`,

  fengling_6: `A lore painting of the Twelve Banners at camp law: the great war tent at night on the black glass, its walls rolled up, and around a long table twelve banner captains sit beneath their own banners, each a different company: the Iron Mothers, women in grey widows' veils with round shields; the Gold Crows in black feathers and gold; the Black Sand Riders in dusty dark leathers; and others in rust, green and bone white. At the head of the table War-Queen Feng Ling is mid arm-wrestle with a captain twice her size, winning by kicking his chair out from under him, laughing, gold pauldron gleaming. She is in the upper middle of the frame, the clear centre; captains roar, toast and pound the table around her; the foreground holds wine cups, a spilled map and the open widows' ledger. Above, the twelve banners hang from the tent poles like a canopy. Palette of torch gold and crimson against black, each banner its own colour; the eye goes from the banners to her. Rowdy, warm, a whole army's character in one room. ${STYLE}`,

  fengling_7: `Deep in the shafts beneath Feng Ling's volcanic fortress: a colossal wyrm of black stone and molten veins rears out of a lava lake, its head the size of a house, and War-Queen Feng Ling is in mid-leap onto its brow, sabre raised in both hands, her art Crimson Scorched Sky blazing along the blade as a sheet of red fire. Her gilded war-silks and wine-red hair stream behind her, her face fierce and laughing. She is in the upper middle of the frame against the wyrm's glowing eye; far below, on a narrow ledge in the lower corner, a tiny figure holds up a single lamp, its small steady light the only other light in the dark. The cavern walls rise on all sides, cut with old mining stairs and chains; the lava throws everything into red. Palette of molten orange and red against black, her gold and the lamp's pale yellow; the eye goes from the lamp up to her sabre. Thrilling, defiant: she saves herself. ${STYLE}`,

  fengling_8: `Dusk in the new schoolroom of the town on the black glass, the children gone home: War-Queen Feng Ling sits alone on a small bench built for a ten-year-old, knees up near her ears, gold pauldron set on the floor, writing on a child's slate with a stub of chalk, tongue between her teeth in fierce concentration. The slate is covered in the same character repeated many times in crooked rows (drawn as indistinct marks, not legible text). Her expression is intent and private, a little proud, a little sad. She is in the middle of the frame, lit by the last orange light through a window; around her rows of empty benches, primers stacked in a crate, small sandals left under a desk; the crooked thirteenth banner hangs on the wall above the teacher's table. Palette of warm dusk orange and slate grey with her crimson and gold; the eye goes from the slate to her face. Tender, funny, quietly profound. ${STYLE}`,

  fengling_9: `The ridge above Ashfall Pass under a blood-red sky, the war-god's defeat still smoking below: War-Queen Feng Ling stands close to the viewer, an instant after the kiss, ash smeared across her lips and cheek, wiping her mouth slowly with the back of her gold gauntlet, grinning, her eyes bright and challenging. Two fingers of her other hand are still hooked into a man's black-and-gold belt at the bottom edge of the frame, the only sign of him. Her gilded war-silks are torn open at one shoulder and down the side, baring a scarred shoulder and a long line of her ribs, her gold pauldron dented, wine-red hair loose from its horned headdress. She fills the frame from the waist up; below and behind her, down the slope, her legions roar and raise their sabres and banners, cheering. Palette of red sky, ash grey and gold; the eye goes from her hooked fingers to her mouth to her eyes. Triumphant, bold, irresistible. ${STYLE} ${KISS_LIMITS}`,

  fengling_10: `Inside her crimson war tent at night, the flaps just fallen shut: War-Queen Feng Ling stands on a great tiger-pelt rug, her heavy gold pauldron lying where it has clanged onto the carpet, unbuckling a bracer with her teeth while her other hand reaches out toward the viewer. Her war-silk robe hangs half shed from her elbows, and under it she wears a bralette cut like a breastplate of red lacquered silk, edged in small gold scales and fastened at the breastbone with a gold tiger-head clasp, high-cut crimson briefs with a belt of linked gold scales slung low on her hips, and dark stockings; gilded trim catches the lamplight, scars bright on her arms and ribs, wine-red hair loose from its horned gold headdress. Her look at the viewer is fierce, delighted and certain. She is in the centre of the frame; a brass lamp burns low beside a tiger-pelt divan behind her; on the tent walls the shadows of the twelve banners outside fall like watching giants, and through the gap in the flap a single war drum stands silent. Palette of crimson, gold and lamplight against dark; the eye goes from the dropped pauldron to her reaching hand to her eyes. The threshold, taken by storm. ${STYLE} ${INTIMATE_LIMITS}`,

  fengling_11: `The war tent late at night, the map table cleared by force: War-Queen Feng Ling reclines across the great map table of the Ashen Wastes in a black-and-gold silk teddy cut like a war banner, plunging deep, its sides open to a lacing of gold cord over bare skin, its high-cut hem fringed with small gold tassels, and dark stockings laced up the back seams with red cord; campaign markers lie scattered around her and a few have spilled onto the tiger pelt below, her sabre stuck point-down through a corner of the map. She lies propped on one elbow, a wine cup in her hand, one knee raised, her wine-red hair spilling over the map's northern border, and holds up a single small carved marker between two fingers toward the viewer with a wicked, teasing grin. She fills the frame diagonally; lamps glow on poles at each corner of the table; the twelve banners' tassels hang from the tent roof above. Palette of crimson, black, gold and parchment with deep shadows; the eye goes from the marker in her fingers to her grin. Playful, outrageous, daring. ${STYLE} ${INTIMATE_LIMITS}`,

  fengling_12: `Night on the rampart of the War-Queen's fortress in the Ashen Wastes, a red moon low over the black glass: Feng Ling stands half turned at the battlement with the crooked thirteenth banner, badly stitched, crimson and gold, thrown round her shoulders like a war cape, its folds clutched at her collarbone in one fist and whipped open and back by the night wind. Beneath it she wears a short chemise of sheer crimson silk slit up both sides to the waist, its neckline plunging to a gold tiger-head clasp, a fine gold body chain slung across her hips, her feet bare on the stones. She looks at the viewer over her bare shoulder with a dare in her eyes, her wine-red hair streaming in the wind, the horned gold headdress set on the parapet beside a wine jar. She is in the centre of the frame; below the wall the field of black glass shines with the red moonlight, and the twelve banner camps glow with fires. Palette of red moon, black glass and banner crimson-gold; the eye goes from the crooked banner to her bare shoulder to her eyes. Daring, proud, intimate. ${STYLE} ${INTIMATE_LIMITS}`,

  fengling_13: `Her war tent on the wedding night, the drums outside silent: War-Queen Feng Ling stands on the tiger pelt with her arms lifted above her head, the last piece of her armour gone, in a red silk wedding chemise as sheer as smoke, its bust of crimson lace, slit to the hip on both sides and slipped off one shoulder, tied at the waist with a red wedding ribbon, and sheer red silk stockings with lace tops, her feet bare; she is breathing hard, eyes bright as forge-light and fixed on the viewer. A trail of armour pieces leads across the carpet toward her, pauldrons, bracers, greaves, scarred leather, each laid down where it was taken off; on her lifted hand a plain dark ring of halberd-steel shows a tiny bite mark. Her wine-red hair is loose, her horned headdress set aside on the divan, a red wedding sash flung over it. She is in the centre of the frame; lamplight warms her from below; on the tent walls the shadows of the thirteen banners stand guard. Palette of crimson, dark gold and warm lamplight; the eye follows the trail of armour to her raised arms and her eyes. Triumphant, tender, the vow made flesh. ${STYLE} ${INTIMATE_LIMITS}`,
};
