// Who is walking beside you, for the Walk's shared scenes (data/walkMoments.ts). The shared pools are written for
// anyone, so each companion's own voice comes in here (audit, Dec 2026: “Chi Yue, thirty thousand years old, counts
// stepping stones aloud”; “every man's father mended harness”):
//   kinds     what sort of person they are (royal, ancient, blind, warrior, scholar, shy, bold), read from the
//             roster (title, personality tags, home court) with a few set by hand; a scene can leave some out;
//   asides    six lines of hers for the romance and intimate scenes, three of each, woven into whichever shared
//             scene plays, so no two women walk through the same scene in the same words;
//   mending   who taught each man to mend his own kit (the broken strap);
//   codas     after the reveal (game/reveal.ts), what the old name for him sounds like now.
import type { Companion, GameState } from "../types/game";
import { pastRevealed } from "../game/reveal";

export type WalkKind = "royal" | "ancient" | "blind" | "warrior" | "scholar" | "shy" | "bold";

/** The realm maidens who rule a court of their own (data/domains). */
const SOVEREIGNS = new Set(["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"]);

/** Set by hand where the roster's words don't say it. */
const KIND_EXTRA: Record<string, WalkKind[]> = {
  moqing: ["blind", "scholar", "ancient"],
  meiying: ["ancient"],
  shuyao: ["ancient", "shy"],
  yanluo: ["ancient"],
  xuanji: ["ancient"],
  shenlian: ["bold"],
  waner: ["bold"],
  qingcheng: ["bold"],
  liuqing: ["bold"],
  qingmo: ["scholar"],
  xiewuyou: ["scholar"],
  guwen: ["scholar"],
  xinglan: ["scholar"],
  linyue: ["shy"],
  huaqian: ["warrior"],
  yingxue: ["warrior"],
};

/** What sort of person this is, read from the roster first. */
export function walkKinds(c: Pick<Companion, "id" | "title" | "personalityTags" | "combatRole">): Set<WalkKind> {
  const tags = (c.personalityTags ?? []).join(" ");
  const out = new Set<WalkKind>(KIND_EXTRA[c.id] ?? []);
  if (SOVEREIGNS.has(c.id) || /Empress|Queen|Princess|Sovereign|Matriarch/.test(c.title ?? "")) out.add("royal");
  if (/Centur|Millenni|Thousand Years|Older Than|Twelve Centuries/i.test(tags)) out.add("ancient");
  if (/Blindfold/i.test(c.title ?? "")) out.add("blind");
  if (c.combatRole === "Vanguard" || /Duellist|Blade|Sabre|Marshal|Brawler|Soldier|War|Escort|Killer/i.test(tags)) out.add("warrior");
  if (/Scholar|Chronicler|Reader|Weiqi|Footnot|Quiet Brilliance/i.test(tags)) out.add("scholar");
  if (/Shy|Soft-Spoken|Whispers|Slow to Thaw|Cold Until Thawed|Silent/i.test(tags)) out.add("shy");
  if (/Flirt|Teaser|Siren|Possessive|Villainess|Charmer|Shameless|Delighted/i.test(tags)) out.add("bold");
  return out;
}

/** Married to him: “wife” for the Principal Consort, “consort” for the rest (household.ts, a realm maiden wed in her realm). */
export function walkSpouse(state: Pick<GameState, "storyFlags" | "household">, id: string): "wife" | "consort" | null {
  const h = state.household;
  if (h?.principalId === id || state.storyFlags.includes(`principal_${id}`)) return "wife";
  if (h?.consorts?.includes(id) || state.storyFlags.includes(`consort_${id}`) || state.storyFlags.includes(`wed_${id}`)) return "consort";
  return null;
}

// ---------------------------------------------------------------------------------------------------------------
// Asides: three for the romance scenes, three for the intimate ones, each a beat that fits after any scene.
// ---------------------------------------------------------------------------------------------------------------
export interface WalkAsides {
  romance: [string, string, string];
  intimate: [string, string, string];
}

export const WALK_ASIDES: Record<string, WalkAsides> = {
  linyue: {
    romance: [
      "Her fingers find your wrist out of habit and stay there. “Too fast,” she reports, very professionally. Then, much smaller: “Mine too... I checked. Please don’t laugh at me, Senior Brother.”",
      "“I used to pray nobody would notice me,” Lin Yue says, so quietly the wind nearly takes it. “It kept me alive. Now I keep hoping you will... notice, I mean. Every time.”",
      "She tucks a sprig of something green into your collar and doesn’t explain it. When you ask, she goes pink. “For fevers. You haven’t got one. I just... wanted something of mine on you.”",
    ],
    intimate: [
      "Afterwards she lays her ear against your chest and counts under her breath, ten beats to a line of the old pickers’ song. “Just making sure,” she whispers. “You’re the only patient I’ve ever wanted to keep.”",
      "“I used to think I was written to be held while I died,” she murmurs into your shoulder. “This is better, {name}. This is so much better... don’t let go yet.”",
      "Her hands, a healer’s hands, learn you the way they would learn a wound, slow and certain. “I know every scar now,” she says, and her voice isn’t shy at all. “Every one. They’re mine to look after.”",
    ],
  },
  waner: {
    romance: [
      "Wan’er walks two fingers up your sleeve like an actress taking the stage. “Do you know what the audience wants from this scene, my saint~? The villain to stop being so patient.” Her mouth is very close. “Be a villain.”",
      "“I’ve played the seductress to princes,” she purrs, “and never once wanted the curtain to stay up.” The fan snaps shut. Her voice drops to nothing. “With you I keep forgetting my lines, {name}. It’s ruinous.”",
      "She hooks her arm through yours and turns you so that every passer-by, every bird and every unlucky goat can see. “Front row,” she murmurs. “I want the whole world to watch me have you~”",
    ],
    intimate: [
      "“Curtain,” Wan’er breathes, and laughs low in her throat when you don’t let it fall. “Oh, encore, my saint. Encore. I’ll write you a hundred acts and you’ll play every one~”",
      "She traces your jaw with one painted nail, slowly, as if signing her name. “Heaven wrote me to drug a hero in a scene like this,” she murmurs. “I’d much rather be drunk on you. Far better reviews~”",
      "When it is quiet she lies with her chin on your chest, watching you as if you were the only play in the world worth the ticket. “Say my name,” she says, not purring at all. “Not the role. Mine.”",
    ],
  },
  qingxue: {
    romance: [
      "“One,” Qingxue says, staring hard at the horizon, “I am not accustomed to this. Two, I do not wish to become accustomed to it.” A breath. “Three. I do. That is the problem, Sect Master {surname}.”",
      "She has taken your hand and seems to have no plan for what comes next. Her ears are scarlet. “Azure Peak taught me the sword answers everything,” she says stiffly. “It does not answer this. You will have to.”",
      "“I cut a red thread once,” she says, her fingers tightening on yours. “I would cut it again, every time, if it led here.” Then she goes quiet, which is how she says the rest.",
    ],
    intimate: [
      "Afterwards she lies with the frost gone out of her entirely, her cheek on your shoulder. “Sect Master {surname},” she begins, then stops. “No. {name}.” She says it again, testing it like an edge. “{name}.” It holds.",
      "“I counted the ways this could go wrong,” Qingxue confesses into the dark. “There were seven. None of them happened.” She presses closer. “I would like to stop counting now. Make me.”",
      "Her sword lies where she dropped it: the first time in her life she has set it down without thinking. She notices, and laughs, a small astonished sound. “You see what you do to me.”",
    ],
  },
  shenlian: {
    romance: [
      "Shen Lian takes your wrist the way she would a patient’s and holds it a beat too long. “Pulse quick, pupils wide, colour high,” she says. “Diagnosis: you want me, child.” She doesn’t let go. “Good. Mutual.”",
      "“Ling Su swore I’d die alone in a laboratory with my eyebrows singed off,” she says, leaning into your side. “I intend to prove her wrong in at least one respect. The eyebrows are negotiable.”",
      "She brushes something invisible from your lapel and leaves her hand flat on your chest. “Circulation excellent,” she murmurs. “I should like to examine the rest of you at length. Somewhere without witnesses.”",
    ],
    intimate: [
      "“Six hours across a cauldron,” Shen Lian says afterwards, breathless and unrepentant. “I knew then. A woman doesn’t match breath with a man that long by accident, little Sovereign.” She bites your ear. “Again. For science.”",
      "She lies across you as if you were her own sun-warmed stone, entirely content. “A hundred years the eldest in every room,” she murmurs. “With you I’m only greedy. It’s wonderful. Prescribe me more.”",
      "“Open your meridians,” she whispers, the old joke, and then neither of you is laughing. Much later: “Clinically,” she says, “that was a miracle. I shall write it up. Privately. Every detail.”",
    ],
  },
  ruoxi: {
    romance: [
      "“Every loss to you is on a wall,” Ruoxi says, not looking at you. “I counted every one.” A pause. “This is not a loss. I do not know what to count it as.” Her hand closes on yours like a grip on a haft. “I will learn.”",
      "She stops in the road, plants her feet and kisses you as if it were a strike she had drilled for weeks. Then she steps back. “There. Done. Do not look so pleased.” She looks extremely pleased.",
      "“You are the only one who beat me and stayed,” she says flatly. “Everyone else won and left.” Her grip on your sleeve does not loosen. “Do not leave. That is an order. I do not give orders.”",
    ],
    intimate: [
      "Afterwards Ruoxi lies with her head on your chest and her fist resting over your heart, as if on guard. “One exchange,” she mutters. “Lost it. Gladly.” A pause. “Rematch.”",
      "“In the north a warrior wants only victory,” she says into your neck. “I want you. Every day. It is a weakness.” Her hold tightens. “I am keeping it.”",
      "She traces the scars on your forearm, counting them as she counts everything. “Eleven. I know where each came from now.” Then, very low: “I would take any of them for you.”",
    ],
  },
  qingcheng: {
    romance: [
      "“I keep a ledger on everyone,” Qingcheng says lightly. “Debts, favours, interest.” She turns your hand over in hers. “Yours has a column I use for no one else. Desire. It is overdrawn, Sect Master. Badly.”",
      "She straightens your collar with precise fingers and does not step back. “Clause three of our arrangement,” she murmurs. “Never written down. No one else stands this close to you.” A small smile. “Do sign it.”",
      "“People think I sold my secrets to be safe,” she says, looking out over the valley. “I sold them for a seat at your table. The best trade of my life.” Her fingers lace with yours. “I intend to collect the interest.”",
    ],
    intimate: [
      "Afterwards she lies along your side, running a fingertip down your chest like a column of figures. “Paid in full,” she says, and then, against your skin: “No. I renegotiate. More, my lord. Every night. Compounded.”",
      "“I have bought and sold men far more powerful than you,” Qingcheng whispers, her nails resting lightly at your throat. “I would burn every ledger I own to keep this one entry.” She kisses the place. “Mine.”",
      "She wears nothing but the jade seal of her office, which she refuses to take off. “Collateral,” she says, perfectly serious, “in case you forget who holds your debts.” Then she laughs, and pulls you down.",
    ],
  },
  sutang: {
    romance: [
      "“Between you and me,” Su Tang says in a rush, “half the kitchen thinks I’m courting you and the other half thinks you’re courting me, and I’ve been taking bets both ways, and honestly...” She stops. Short, flat: “I want both halves to win.”",
      "“Do you know what you’re worth in tea?” she asks, hooking her arm in yours. “I worked it out. Every cup in the Nine Provinces.” She leans her head on your shoulder. “Not enough. You’re not for sale. I checked.”",
      "She chatters about porters and laundresses and the Azure Peak cook’s affair until, mid-sentence, she simply stops and kisses you. “Sorry,” she says, not sorry at all. “You were listening so nicely. I couldn’t help it.”",
    ],
    intimate: [
      "“Don’t tell anyone,” Su Tang whispers afterwards, giggling into your shoulder, “but I’ve heard every rumour in the province about what you’re like, and they were all wrong.” Short, flat, delighted: “Better. Much.”",
      "She curls up against you, for once completely quiet. Then: “Nobody wrote me into anything. Not the Script, not a song.” Her arms tighten. “Write me in here. Just here. That’s all I want.”",
      "“Forty-one teahouses,” she murmurs, fingers walking down your chest, “and not one will ever hear a word of tonight.” A wicked little laugh. “Some secrets I keep for myself.”",
    ],
  },
  yunxi: {
    romance: [
      "“A hundred years I guarded a valley and asked nothing for myself,” Yun Xi says, in the unhurried way she says everything. “It seems I was saving it all up.” She keeps your hand. “Forgive me. I am terribly out of practice at wanting.”",
      "She watches you as if you were weather she had waited a century to see. “You speak like someone older than I am, Sect Master,” she murmurs, “and you look at me like someone very young.” Her smile is slow. “I find I like both.”",
      "“The mist used to answer only me,” she says, as it curls about your ankles and climbs. “Now it follows you about like a cat.” A faint, ironic sigh. “I suppose it learned that from its mistress.”",
    ],
    intimate: [
      "Afterwards she lies with her hair spread across your chest like water over stone, entirely at peace. “I have outlived everyone who ever held me,” she says softly. “Do me the courtesy, Sect Master, of being the exception.”",
      "“I was written as the bride of a boy whose knees I bandaged,” Yun Xi murmurs, amused, her fingers in your hair. “Heaven has no taste. I have a great deal.” She draws you down. “Let me show you.”",
      "She is so calm, always, that the small sound she makes when you kiss her throat surprises you both. She laughs, low. “A century of composure, and you undo it in a breath. How very rude. Do it again.”",
    ],
  },
  mingyue: {
    romance: [
      "“You’re a low C, darling,” Ming Yue murmurs, fingertips drumming a slow chord on your arm. “I’ve known since the first day. The note the rest of the song is waiting to come home to.” She smiles. “I’d like to come home.”",
      "She hums something under her breath, a tune you have never heard, and catches you listening. “It isn’t finished,” she says, oddly plain. “It’s yours. Every time I write it, it wants more of you in it.”",
      "“I’ve flirted with half the princes of the Gorge,” she sighs, leaning into you, “and always knew exactly how it would end. With you I haven’t a clue.” She takes your hand. “Mm. I adore not knowing.”",
    ],
    intimate: [
      "Afterwards she lies tangled in you, humming, playing a phrase up and down your spine. “Andante,” she murmurs. “Then something much faster. Then andante again.” A lazy smile. “I’ll write it down. Nobody will ever be allowed to play it.”",
      "“All my life the Script tuned me to someone else’s string,” Ming Yue whispers. “You’re the first sound I ever chose.” She presses closer. “Play me again, darling. Slowly.”",
      "Her mouth is at your ear and she is laughing, low and delighted. “Listen,” she says. “Your heartbeat’s out of time. I did that.” A long, satisfied breath. “The best thing I’ve ever composed.”",
    ],
  },
  huaqian: {
    romance: [
      "Hua Qian falls into step close enough that her shoulder brushes yours. “Attempt seventy-three,” she murmurs. You wait. She kisses your jaw, once. “Successful.”",
      "“Used to count ways to kill you.” A pause. “Now I count ways to keep you.” Her fingers find your wrist. “More of those.”",
      "She stops, looks at you a while, and says only, “Mine.” Then she walks on, and does not explain, and does not need to.",
    ],
    intimate: [
      "Afterwards she lies with her knife on the floor and her hand on your chest. “Never sleep unarmed,” she whispers. A pause. “Did tonight.”",
      "“Three moons,” Hua Qian murmurs against your throat. “Thought I’d die.” Her teeth graze. “Didn’t. Want this instead.”",
      "She is shameless, and quiet, and very precise. Much later, a satisfied breath at your ear: “Attempt thirty-three. Flawless.”",
    ],
  },
  chilian: {
    romance: [
      "Chi Lian tips your chin up with one crimson nail. “You looked away first,” she purrs. “Again.” She doesn’t let you. “Three centuries I’ve played this game, boy. You’re the first I ever wanted to lose to.”",
      "“Kneel,” she says lazily, and when you don’t, her smile turns slow and pleased. “No. You never do.” She steps in until there is no space left. “Then I’ll come to you. Just this once. Tell no one.”",
      "The air around her warms until the stones steam. “Don’t flatter yourself,” Chi Lian murmurs, as her fingers slide into your sleeve. “I’m always this hot.” A beat. “Around you, rather more.”",
    ],
    intimate: [
      "Afterwards she lies across you as if you were her throne, entirely unashamed. “I let you win that one,” she says, with a lazy, wicked smile. “I’ll let you win the next one too. Tell anyone and I’ll boil you.”",
      "“The Script wrote me on a leash,” Chi Lian murmurs, steam rising off her skin, “for some hero to tug.” She bites your lip. “I choose my own leash, boy. And whose hand holds it.”",
      "She makes you ask for it. Then she makes you ask again, to hear it. Then she gives you far more than you asked for, laughing low in her throat, a woman who has never lost a contest she cared about.",
    ],
  },
  zhaolinyu: {
    romance: [
      "Zhao Linyu clicks an abacus bead on the cord at her wrist. “Let’s call it an investment,” she says briskly, stepping close. “High risk. Uncertain return.” The bead clicks again. She kisses you. “Noted. Returns excellent.”",
      "“I’ve priced everything in this province,” Linyu says. “Rice, silk, loyalty, a magistrate’s conscience.” Her sentences go short. “Not you. I tried. I can’t. I don’t want to.”",
      "She takes your arm in full view of the road, as if signing a public contract. “Let them talk. The Golden Vault backs its holdings openly.” Her grip tightens. “And you are my largest holding, Sovereign.”",
    ],
    intimate: [
      "Afterwards she lies propped on one elbow, tracing sums on your chest with a fingertip. “I was working out what tonight was worth,” she admits. Then, short: “I stopped. Some things aren’t a ledger.”",
      "“Father taught me never to want what I can’t afford,” Linyu whispers. “I can afford anything.” Her mouth finds yours. “And I want this. Constantly. It’s terrible for business.”",
      "For once the abacus is off her wrist, set down on the floor with its beads still. “No counting tonight,” she announces, as if declaring a holiday. She keeps her word, gloriously, for hours.",
    ],
  },
  liuqing: {
    romance: [
      "“Shall we say I’m curious?” Liu Qing murmurs, her shoulder against yours. “Or fond? Or quite helplessly lost?” A soft hum. “All three, patron. I’ve stopped choosing.”",
      "“Men have bought my evenings,” she says lightly, “my songs, my silences.” She turns your hand palm up, as if to read it. “You’re the only one I’ve ever wanted to give one to for nothing.” A hum. “Isn’t that strange?”",
      "“Do you know what I’d ask for, if you asked?” You ask. She smiles. “Isn’t it obvious, my dear? A door that locks, a lamp that lasts, and you.” A hum. “In reverse order.”",
    ],
    intimate: [
      "Afterwards she lies with her hair across your chest, humming a pavilion song with every word changed. “At nine they priced my teeth,” she murmurs. “Tonight nobody paid for anything.” A soft laugh. “Isn’t it lovely?”",
      "“Shall we say once more?” Liu Qing whispers. “Or twice? Or until the lamp gives out?” Her fingers draw a slow line down your back. “Choose, my dear. I’ll pretend to be surprised by whichever.”",
      "She is slow, and deliberate, and entirely herself, and when you say her name she stops to look at you. “Again,” she murmurs. “My own name. I paid so long for it. I like how it sounds in your mouth.”",
    ],
  },
  fengzhi: {
    romance: [
      "Feng Zhi taps her jade seal against her lips, considering you like a weiqi board. “We have decided,” she announces, “that you will walk on Our left.” Then, quieter, in another voice: “I want you close. That’s all.”",
      "“It is decreed,” she says gravely, “that the Sovereign of Cloudpeak shall kiss the Princess before the next milestone.” She lowers the seal. “I’m not joking.” She isn’t. She waits, imperious and pink.",
      "“Every man at court wanted Our throne,” Feng Zhi says. “Through me, around me, over me.” She takes your hand. “You never once looked at it. I’m afraid that’s fatal. I want you rather badly.”",
    ],
    intimate: [
      "Afterwards she lies with her head on your chest, seal and crown somewhere on the floor. “We are very pleased,” she says. Then the royal voice slips entirely. “I am. I’m so happy I don’t know what to do with my hands.”",
      "“Exile taught me to want nothing I couldn’t hold,” Feng Zhi whispers. Her fingers close on your wrist, hard. “I’m holding. Don’t you dare move, Sovereign. It is decreed.” She isn’t joking at all.",
      "She plays you like weiqi, patient, encircling, three moves ahead, until you are entirely hers. Then she laughs against your mouth. “Capture,” she murmurs. “Every stone. I win.”",
    ],
  },
  yaoling: {
    romance: [
      "“Mm-hm! I’ve decided,” Yao Ling says, swinging your hand. “You’re my sunlight. Plants grow toward the sun, you know. It isn’t a choice.” She leans into you. “Well. It was a little bit a choice.”",
      "“When I was a sprout this valley was a swamp,” she says cheerfully, “and I never once wanted to move my root.” Suddenly shy: “Now I’d move it anywhere you’re standing. Isn’t that silly, Sunlight?”",
      "She tucks a tiny leaf behind your ear, then another, then a third. “Counting,” she explains. “One for every time I wanted to kiss you today.” She runs out of leaves. “Hm. I’ll need a bigger tree.”",
    ],
    intimate: [
      "Afterwards she lies curled against you, warm as a seed in soil, humming. “Three hundred years,” Yao Ling murmurs, “and nobody told me it was like this.” A sleepy giggle. “Mm-hm. I’m putting down roots.”",
      "“Sunlight,” she whispers, and her cheeks go faintly gold. “You make me bloom out of season. Every season.” She tugs you closer. “Don’t stop. I’m not finished growing.”",
      "She is endlessly curious and endlessly delighted, and she wants to try everything twice. “For science,” Yao Ling declares, then ruins it by giggling. “Mm-hm. And because I like you. Mostly that.”",
    ],
  },
  xiuyin: {
    romance: [
      "“You’re,” Xiu Yin begins, and stops. “Lovely. Efficient. I mean...” She goes silent and red, then, very bravely, takes your hand. “...mm. The first one. I meant the first one.”",
      "“I measured the distance between us on the walk,” she admits softly. “It keeps getting smaller. Three fingers, then two, then...” She closes the last of it, leaning into your arm. “None. It’s an elegant number.”",
      "She plays three notes on her flute and lowers it. “That’s you,” she says. “I’ve been working out the rest of the array.” A very small smile. “It needs me in it. I checked twice.”",
    ],
    intimate: [
      "Afterwards she lies very still, tracing a pattern on your chest that you slowly realise is a formation diagram. “Binding array,” she whispers. “Two nodes.” Her voice wobbles. “...mm. Permanent. If you’d like.”",
      "“I used to think I could only love work that was perfect,” Xiu Yin whispers. “You aren’t perfect.” A pause. “You’re... better. Unfinished. I want to spend a very long time on you.”",
      "She is shy until she isn’t, and then astonishingly exact about what she wants. Much later, scarlet to the ears, she hides her face in your neck. “...mm. Don’t repeat any of that. Ever. Unless I ask.”",
    ],
  },
  xuanji: {
    romance: [
      "“Young man,” Xuan Ji says, with the heavy irony she saves for you, “I have been a widow long enough to forget what it is to wait for someone’s step.” She tucks her hand into your arm. “Mm. I find I remember perfectly.”",
      "“At my age one should be past such things,” she murmurs, watching you rather than the view. “Tea, gardening, gentle disapproval of the young.” Her thumb strokes your knuckle. “Mm. We’ll see.”",
      "“Song Heng wrote that I should not stay sad,” Xuan Ji says quietly. “I have decided to take his advice.” She regards you over the rim of a cup that isn’t there, amused and entirely sure. “He would have liked you, young man.”",
    ],
    intimate: [
      "Afterwards she rests her head on your shoulder like still water, warm and unhurried. “I was married once,” she says softly. “I know the difference between comfort and this.” A low laugh. “This is not comfort, young man.”",
      "“Slowly,” Xuan Ji murmurs, “as water finds its way through stone.” Her hands are patient and very sure. “There is no hurry. I intend to have all night, and a great many nights after.”",
      "She pours two cups of tea afterwards, as she always does, and then forgets them entirely. “Mm,” she says, much later, rueful and delighted. “Cold. A first. You are a terrible influence.”",
    ],
  },
  qinshuang: {
    romance: [
      "Qin Shuang grabs your collar and kisses you, hard and fast, then shoves you back. “That’s one!” she announces, scarlet. “Don’t you dare call it a draw. I’m going for two.”",
      "“Forty-two duels,” she says, “and I never once wanted to lose.” She scowls at the road. “Round you I keep wanting to fall over. Just so you’ll catch me.” She grabs your hand, furious. “That doesn’t count!”",
      "“My rival,” Qin Shuang says, very loud, so the whole road can hear. Then, much quieter, so only you can: “{name}.” She goes silent and red, and doesn’t take it back.",
    ],
    intimate: [
      "Afterwards she lies sprawled across you, breathing hard and grinning. “That doesn’t count,” she pants. “Again! Best of three!” Then, softer, her forehead on yours: “Best of forever. I’m keeping score.”",
      "“I trained against luck,” she says into your shoulder. “I trained in thunderstorms. I never trained for this.” A breath. “I don’t want to win. I want to stay.”",
      "She is as fierce here as in the ring, and laughs the whole time. “Forty-three!” she crows at one point, and refuses to say what she is counting. You have a fairly good idea.",
    ],
  },
  yingxue: {
    romance: [
      "Ying Xue sniffs the air, then you. “Wind’s turned,” she says. “Smells like you’re about to kiss me, Big Cat.” She waits. “Took you long enough.”",
      "“Wolves pair for life,” she says, out of nowhere, stalking along beside you. A long pause. “Tracker’s knowledge. Just a fact.” Her shoulder bumps yours, and stays there.",
      "Later she drops a brace of snow hare at your feet without a word; that is how she says it. When you smile she scowls. “Don’t. It’s just food.” It is very much not just food.",
    ],
    intimate: [
      "Afterwards she lies curled against you like a fox in a den, warm for once. “Cold my whole life,” she mutters. “Brazier, furs, three blankets.” She burrows closer. “You’re better than all of them, Big Cat.”",
      "“I track things,” Ying Xue whispers. “Spoor. Sign. What they want.” Her fingers walk slowly down your chest. “I know what you want. You’re easy to read.” A low laugh. “So am I.”",
      "She is wordless, fierce and very warm. Afterwards she pulls the furs over you both and says, deadpan, “Wind’s turned.” A long pause. “Stay till it turns back.”",
    ],
  },
  lengshuang: {
    romance: [
      "“Kneel,” the Queen begins, out of long habit, and stops. Her breath frosts. “No.” She steps closer instead, which visibly costs her. “We find We would rather stand beside you.” A pause. “I would.”",
      "Leng Shuang walks in silence for a full li. Then: “We have been told We are cold.” More silence. “We were. It was easier than wanting.” She looks at you. “I want. That is all.”",
      "“Do not mistake this for weakness,” she says, very formally, as her gauntleted hand closes over yours. “A queen chooses. We have chosen.” The frost on her lashes melts. “I have.”",
    ],
    intimate: [
      "Afterwards she lies very still in the firelight, the frost gone from her lashes. “Our hands do not feel yet,” Leng Shuang says quietly. “The rest of me does.” A silence, used for once as a gift. “I did not know there was this much of me.”",
      "“Kneel,” she breathes, and this time she does not stop herself, and this time she is laughing. It is the first time you have heard the Queen of Frostveil laugh. She does not seem to know what to do with it.",
      "She sets the crown face down on the table, as a mirror is turned in a house of mourning. “Tonight We are no one’s queen,” she says. A breath that steams. “Only yours.”",
    ],
  },
  fengling: {
    romance: [
      "“Right,” Feng Ling says, like a general opening a campaign. “I’ve laid siege to you for weeks. Drums, banners, the lot.” She grabs your collar. “This is the assault. Surrender, or I take you by storm.”",
      "She laughs from the belly at something you said, then stops and looks at you with sudden, terrible tenderness. “Eighteen years of war,” she says. “Nothing in any of it ever made me feel like that. Don’t tell my captains.”",
      "“In the baggage train you learn to grab what you want before the army eats it,” Feng Ling says, and hooks her arm through yours, hard. “So. Grabbed. Mine. File any objections with the widows’ ledger.”",
    ],
    intimate: [
      "Afterwards she lies sprawled and laughing, hair wild, one arm flung across your chest like a banner planted on taken ground. “Victory,” she declares. Then, gentler: “Yours too. I’m told that’s allowed.”",
      "“I count my dead every night,” Feng Ling says quietly into the dark. “Tonight I’m counting something else.” She kisses your shoulder, your throat, your mouth. “One. Two. Three. Don’t make me lose count.”",
      "She loves the way she makes war: loudly, shamelessly, and with a surprising amount of patience. At the end she is laughing so hard the bed shakes. “Twelve banners,” she gasps. “And this. Best campaign of my life.”",
    ],
  },
  meiying: {
    romance: [
      "“Darling liar,” Mei Ying purrs, curling round your arm. “I’ve worn a hundred faces for a hundred men, and not one of them looked at the real one.” The purr goes out of her voice. “You do. Stop it. Don’t stop it.”",
      "She conjures a little fox of blue fire on her palm and sets it chasing its tail round your wrist. “It likes you,” she says. Then, quite plainly: “So do I. More than is safe, little villain.”",
      "“I could make you see anyone,” she murmurs, her face flickering through a dozen beauties. Then it settles, scar and all. “But I’d rather you wanted this one.” She waits, and for once she is not acting.",
    ],
    intimate: [
      "Afterwards she lets every glamour fall, one ragged silver tail curled possessively over your leg. “Two hundred years I wore their ghosts,” she whispers. “Tonight I wore nothing at all.” A shaky laugh. “Terrifying. Again, please.”",
      "“Little villain,” she purrs, nipping your ear, “you’ve no idea how many hearts I’ve broken.” Then, quietly and plainly: “I’ll stop now. One is enough. This one.”",
      "She plays a dozen parts in one night, shameless and theatrical and delighted, and then at the very end, none at all. “That was me,” she whispers. “The last one. Did you know?” You did.",
    ],
  },
  shuyao: {
    romance: [
      "“If it please you,” Shu Yao murmurs, so softly you lean in to hear, “this one would like to hold your hand.” You give it. She holds it like a letter four centuries in the sending. “That is all this one wished.”",
      "“This one waited four hundred years for someone who did not come,” she says. “It is a strange thing, to find you came without being called.” Her fingers tighten. “This one would like you to keep coming.”",
      "She walks so close that her sleeve is inside yours. “In my day,” she says, very dry and very quiet, “this would have been a scandal.” A pause. “This one finds she enjoys scandal.”",
    ],
    intimate: [
      "Afterwards her soul-lantern glows by itself in the dark, warm and steady, though no one lit it. Shu Yao looks at it, then at you, and her smile is very small and very old. “If it please you,” she whispers, “stay until it goes out.”",
      "“This one was a bride once,” Shu Yao says softly, “for a night that never came.” She draws your hand to her heart. “Tonight came. If it please you, let it come again.”",
      "She is quiet, and courteous, and devastating, and at the end she says only, in the old formal way, “This one is yours.” Then, in a voice four centuries younger: “I am.”",
    ],
  },
  yanming: {
    romance: [
      "Yan Ming wipes a smudge off your cheek with her thumb, then leaves the thumb there. “Bad temper on this metal,” she says, grinning. “Needs heat. Needs folding.” She kisses you. “Lots of folding, Sovereign.”",
      "“A smith knows when the iron’s ready,” she says, bumping your hip with hers. “It goes the colour of a sunset and it hums.” A sidelong look. “I’ve been humming for weeks. You’d think you’d notice.”",
      "She laughs at something, big and warm, then sobers. “{name},” she says, which she only does when she’s scared. “I’d forge you a hundred blades. I’d melt down my own name. I just want you around to see it.”",
    ],
    intimate: [
      "Afterwards she lies sprawled and laughing against you, flushed as a forge at full heat. “Quenched,” Yan Ming declares. “Tempered. Folded four times at least.” She stretches. “Not done, mind. Still hot. Feel.”",
      "“Father said a bell only rings true if you pour it all at once,” she murmurs. “No holding back. Every bit of the metal.” Her hands are rough and warm and sure. “So. All at once.”",
      "She teases you right up until she doesn’t, until she goes very quiet and holds on. “Don’t you dare crack,” she whispers. “I’d never find a metal like you again.”",
    ],
  },
  duguxue: {
    romance: [
      "Dugu Xue stops, squints at you and says, “Your guard’s open.” Then she steps through it and kisses you, and laughs when she pulls back. “Told you. Open. By the Tomb, you’re easy.”",
      "“I don’t ask for comfort,” she says gruffly, not looking at you. “Never have.” A pause. “Company. I ask for company.” She bumps your shoulder with hers. “Yours. Every day. That’s the whole request.”",
      "“A hundred children in the Tomb,” she says. “Whetted for a war-god.” She takes your hand in her callused one. “I picked my own edge. It points at you.”",
    ],
    intimate: [
      "Afterwards she lies with her head on your chest, laughing softly at nothing. “Best duel I ever lost,” she says. “Rematch. Tomorrow. And after.” A beat. “By the Tomb. I mean it.”",
      "“Most men flinch when I touch them,” Dugu Xue says, running a scarred palm down your chest. “Too many calluses.” She grins. “You don’t flinch.” The grin fades. “Don’t ever.”",
      "She takes everything tonight and laughs while she does it, and at the very end, when she thinks you’re asleep, she whispers: “The hundredth sword’s mine. It’s for you.” She doesn’t know you heard.",
    ],
  },
  shenyi: {
    romance: [
      "“This one requests,” Shen Yi says formally, “by the rites of the Pavilion, permission to...” She stops. Her composure cracks. “I want to kiss you. There. I said it. Please stop looking at me like that.”",
      "“Is it always like this?” she asks, earnest as a novice. “The wanting? Does it pass?” You tell her no. She considers this gravely. “Good,” she says. “This one does not wish it to.”",
      "“I was a blade for the Tribunal,” Shen Yi says quietly. “I served the hand that held me.” She takes yours. “This is not service. This is choosing. This one chooses you, every day, without being told.”",
    ],
    intimate: [
      "Afterwards she lies as stiff as a sentry for a full minute, then gives up all pretence of composure and buries her face in your chest. “That was not ceremonial,” she says, muffled and mortified. “At all. This one would like to do it again.”",
      "“By the rites,” Shen Yi breathes, and then forgets entirely which rites, and laughs at herself, a sound you have never heard from her. “I don’t care,” she whispers. “Not about any of them. Only you.”",
      "She asks you, very seriously, what you like. She listens with total attention. Then she does all of it, with the earnestness she brings to everything, and you are entirely undone.",
    ],
  },
  qingmo: {
    romance: [
      "“Strictly speaking,” Qing Mo says, “the record suggests I find you tiresome.” She steps closer. “The record is wrong. I am issuing a correction.” She kisses you. “Footnote: repeatedly.”",
      "She has taken out a brush and is writing on the inside of your wrist. You look. It says, in her finest hand, “mine”. She looks at it, then at you, and goes pink. “A primary source,” she says. “For the archive.”",
      "“I have read ten thousand love poems for work,” Qing Mo says coolly. “Every one overstated.” She studies you a while. “I withdraw the criticism. Pending further research.”",
    ],
    intimate: [
      "Afterwards you find she has written a line of verse down your spine in ink. “It isn’t finished,” she says, faintly breathless, brush still in hand. “Lie still. The record must be complete.”",
      "“The Chronicle says nothing of this,” Qing Mo murmurs against your skin. “An unforgivable omission.” Her mouth moves lower. “I shall have to write it myself. In detail. With citations.”",
      "She loses her composure entirely, which she will later deny, and then loses it again, which she will deny more firmly. “Off the record,” she whispers, the very last thing. “The best night of my life.”",
    ],
  },
  huaqing: {
    romance: [
      "“If another woman looked at you the way I am about to,” Empress Hua Qing says evenly, “I would post her to a very distant province.” She takes your arm. “Consider that a declaration.”",
      "“I have been married twice,” she says, looking straight ahead. “I loved them both. I buried them both.” Her hand stays on your arm. “I thought I was finished choosing. I find I would pull down the Cloud Throne to keep you. Make of that what you like.”",
      "“Three thousand years,” Hua Qing observes, “and I have never once waited at a window for a man.” A dry pause. “I have had a window built facing your road. It is very large.”",
    ],
    intimate: [
      "Afterwards she lies propped on one elbow, imperial even undressed. “I have been loved well before,” she says quietly. “I remember them. I always will.” She touches your face. “And I would cross every heaven for one more night of this.”",
      "“I gave a crown away once, on a floor,” Hua Qing murmurs. “I would do it every day for this.” Her mouth is at your ear. “Do not make me say anything warmer. I will only do warmer things about it.”",
      "She is crisp, and certain, and utterly unhurried, as befits an empress. Afterwards she says only: “Acceptable.” Then, a good while later, very softly: “That was a lie. I should like it noted.”",
    ],
  },
  xinglan: {
    romance: [
      "“You’re going to say something charming,” Xing Lan says, cutting you off before you begin. “I’ve read it. Page forty.” You kiss her instead. She stops dead. “That,” she says faintly, “was not on page forty.”",
      "“I know how every story ends,” she says. “Every one.” She looks at you. “Yours keeps running off the page.” A small, startled smile. “I want to read the rest of it. Beside you. In the margins.”",
      "“I love you,” Xing Lan says, quite clearly, and then stops walking, astonished. She did not see it coming. She stares at you as if you had written the line yourself; then, slowly, she smiles, and does not take it back.",
    ],
    intimate: [
      "Afterwards she lies with her cheek on your chest, perfectly silent, which for her is a kind of awe. “I didn’t know,” she says at last. “What would happen. Any of it.” A small, wondering laugh. “I didn’t know.”",
      "“Heaven’s Daughter,” she murmurs, “written as the prize for whichever hero came next.” Her fingers lace with yours. “I’d rather write my own reward.” She pulls you down. “Unforeseen. Unscripted. Now.”",
      "She tries to predict you, and fails, and tries again, and fails, and at last gives up predicting anything at all. “Margins,” she whispers afterwards, utterly undone. “Nothing but margins. I could live here.”",
    ],
  },
  chiyue: {
    romance: [
      "“Ten thousand years ago you bowed to me and walked away,” Chi Yue says lazily. “Very politely. I have never forgiven it.” She hooks one finger in your collar. “Kiss me, boy, and I may consider a pardon.”",
      "“I have watched empires fall for less than the way you just looked at me,” she murmurs. “Two, at least.” A slow smile. “Do it again. I am feeling generous with empires today.”",
      "“Thirty thousand years,” Chi Yue observes, “and I still enjoy a good game.” Her crimson eyes rest on you. “You are the best I have played in an age, boy. I intend to make it last.”",
    ],
    intimate: [
      "Afterwards she lies across you as across a divan in a palace of her own, utterly at ease, utterly pleased. “I tore the sky once,” she says. “It was less satisfying.” A slow, wicked smile. “Not by much. But less.”",
      "“Boy,” she breathes, and there is nothing mocking in it now. “You took ten thousand years to come back.” Her nails trace your spine. “I shall take every one of them back from you tonight. Slowly.”",
      "She is unhurried and decadent and infinitely patient, and she has had thirty thousand years to practise. Afterwards she laughs at your face, low and delighted. “Oh, boy,” she says. “That was the beginning.”",
    ],
  },
  yemo: {
    romance: [
      "“We are bored by almost everyone,” Ye Mo says, and then corrects herself, which she never does. “I am not bored by you. I find it alarming.” She takes your arm. “Distract me from the alarm.”",
      "“Twelve centuries,” she remarks, “and I have only ever wanted three things: a worthy enemy, a loyal friend, and a man who would not kneel.” A languid smile. “How economical of you to be all three.”",
      "“In public I am cruel,” Ye Mo murmurs. “In private I am fair.” She leans in until her lips brush your ear. “With you, in private, I intend to be neither. I intend to be greedy.”",
    ],
    intimate: [
      "Afterwards she watches you with the lazy attention she usually saves for a coup in progress. “Interesting,” she says. “I was not bored once.” A pause. “I shall have to execute someone to restore my reputation.” She is, probably, joking.",
      "“We have had lovers,” Ye Mo says. “I have not.” She lets the difference settle, epigrammatic even now. Then she kisses you as if starting a war she fully intends to win.",
      "She is languid, and then not languid at all, and afterwards she laughs, a real laugh startled out of her. “Oh,” she says. “Oh, I like you. How inconvenient. Come here.”",
    ],
  },
};

/** When she is his wife or consort: a beat of it, woven in after her own (the Walk's romance scenes). */
export const SPOUSE_ASIDES: ((name: string, role: "wife" | "consort") => string)[] = [
  (n, role) => `Halfway home ${n} stops to straighten your collar, as a ${role} has every right to, and leaves her hand on it a while.`,
  (n, role) => `A pedlar on the road calls her “young lady”. “${role === "wife" ? "Wife" : "Consort"},” ${n} corrects him, pleasantly, and takes your arm to make the point.`,
  (n) => `${n} turns the ring on her finger as she walks, the way some people touch a talisman: a small, private check that it is still there, and so are you.`,
  (n, role) => `“Do you know,” ${n} says, “I still forget, some mornings, that I’m your ${role}.” She smiles at the road. “And then I remember, and it’s the best part of the day.”`,
  (n) => `At the inn ${n} signs the ledger with your name written beside hers, in a hand that dares the innkeeper to say anything. He does not.`,
  (n, role) => `At the ford ${n} lets you carry her across, which she would never have allowed before she was your ${role}, and complains the whole way that you are doing it wrong.`,
  (n) => `${n} tells a ferryman, unasked, how the two of you met. It is not quite how you remember it. Hers is the better version, and you let it stand.`,
  (n, role) => `Somewhere on the road ${n} has begun to say “we” about Cloudpeak, the way a ${role} does, without noticing when she started.`,
];

/** A shared romance or intimate scene, with a line of her own woven in (and, once wed, one of that). */
export function weaveAside(state: Pick<GameState, "storyFlags" | "household">, c: Companion, tier: "romance" | "intimate", text: string, roll: number): string {
  const set = WALK_ASIDES[c.id];
  if (!set) return text;
  const lines = set[tier];
  const own = lines[Math.floor(roll * lines.length) % lines.length];
  const role = c.gender === "female" ? walkSpouse(state, c.id) : null;
  const wed = role && tier === "romance" && roll * 7 % 1 < 0.5 ? SPOUSE_ASIDES[Math.floor(roll * 13) % SPOUSE_ASIDES.length](c.name, role) : "";
  return [text, own, wed].filter(Boolean).join("\n\n");
}

// ---------------------------------------------------------------------------------------------------------------
// The broken strap: who taught each man to mend his own kit.
// ---------------------------------------------------------------------------------------------------------------
export const MENDING: Record<string, string> = {
  luchen: "“Master mended our sandals by lamplight and made me watch every stitch,” he says, not looking up. “He’d say this knot looks like a drowned spider.”",
  hanfeng: "“Guard quartermaster taught me. Said a man who can’t mend his own kit dies of a broken buckle.” He bites the thread. “Heh. He died of a prince.”",
  xiewuyou: "“A man who keeps cipher ink in his sleeves learns to sew them himself, my lord,” he says pleasantly. “Tailors talk. I have had two hanged for it.”",
  baizhan: "He answers with a nod first, as always. “Road’s long,” he says at last. “Learned on it. Nobody else was going to.”",
  guwen: "“Same knot I close wounds with,” he says, not looking up. “Hm. I’ve sewn up worse than leather, and it complained less.”",
  yanfeiyan: "“At Iron Gate we boiled the harness for soup,” he says, hoarse. “Mended it first, out of habit. Noted, carry on.”",
  tieshan: "“My father was a mason. Couldn’t sew a button.” He tests the knot. “The army taught me. A wall-man mends everything that holds.”",
  yanluo: "“A headsman keeps his own scabbard,” he says, in that low, measured way. “No one else will touch it. Wise of them.”",
  lingxiao: "“The Legions inspect stitching at dawn,” he says. “A loose strap is a lie about readiness.” The faintest pause. “I told a great many of those, once.”",
  moqing: "He works by touch, quick and sure, blindfold untroubled. “Two hundred years sewing in the dark, young master,” he says mildly. “Hold the lamp for yourself, not for me.”",
};

// ---------------------------------------------------------------------------------------------------------------
// After the reveal: the old name for him, said by someone who knows now.
// ---------------------------------------------------------------------------------------------------------------
/** Appended to one of their stories when it plays after the reveal and the word is in it. */
export const REVEAL_CODAS: Record<string, { word: RegExp; coda: string }> = {
  shenlian: {
    word: /\bchild\b/,
    coda: "She still says “child”. Since the Tribunal she says it the way one would say it to a mountain: on purpose, and a little louder, daring the mountain to object.",
  },
  chilian: {
    word: /\bboy\b/,
    coda: "“Boy,” she still calls you, ten thousand years notwithstanding. She has decided it is funnier now, and she says it with a slow, delighted relish that was not there before.",
  },
  xuanji: {
    word: /young man/,
    coda: "“Young man,” she says, as ever. Since the Tribunal the irony has doubled, and so, you suspect, has the fondness.",
  },
  meiying: {
    word: /little villain|darling liar/,
    coda: "She has not changed what she calls you. “Ten thousand years and still a little villain,” she purrs, when anyone asks. “Some things don’t grow.”",
  },
  yunxi: {
    word: /Young Master|Sect Master/,
    coda: "She knows now why you always sounded older than her. Since the Tribunal she has stopped choosing what to call you, and simply smiles, as if she had guessed it a century ago.",
  },
};

/** One of their stories, as told now (after the reveal, the old name for him carries what they know). */
export function revealCoda(state: Pick<GameState, "storyChapterIndex" | "storyBeatIndex">, id: string, text: string): string {
  const r = REVEAL_CODAS[id];
  return r && pastRevealed(state) && r.word.test(text) ? `${text}\n\n${r.coda}` : text;
}
