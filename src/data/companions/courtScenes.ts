// Authored Inner Court scenes between specific companions (see docs/STORY_BIBLE.md).
// Picked by generateSectPulseEvent when both companions are present; minChapter keeps a scene
// hidden until both have plausibly met (the later of their arrival chapters).
// "actor*" stats apply to actorId, "target*" stats to targetId.
import type { CourtScene } from "../../types/companionStory";
import type { SectPulseDialogueLine } from "../../types/game";

/** Display names used as dialogue speaker labels. */
const N: Record<string, string> = {
  linyue: "Lin Yue",
  sutang: "Su Tang",
  qingxue: "Su Qingxue",
  waner: "Ye Wan'er",
  luchen: "Lu Chen",
  hanfeng: "Han Feng",
  yunxi: "Fairy Yun Xi",
  shenlian: "Shen Lian",
  ruoxi: "Bai Ruoxi",
  mingyue: "Ming Yue",
  huaqian: "Hua Qian",
  xiewuyou: "Xie Wuyou",
  chilian: "Chi Lian",
  qingcheng: "Gu Qingcheng",
  zhaolinyu: "Zhao Linyu",
  liuqing: "Liu Qing",
  baizhan: "Bai Zhan",
  fengzhi: "Princess Feng Zhi",
  yaoling: "Yao Ling",
  xiuyin: "Xiu Yin",
  guwen: "Gu Wen",
  xuanji: "Matron Xuan Ji",
  qinshuang: "Qin Shuang",
  yingxue: "Ying Xue",
  yanfeiyan: "Yan Feiyan",
  lengshuang: "Queen Leng Shuang",
  duguxue: "Dugu Xue",
  yanming: "Yan Ming",
  tieshan: "Tie Shan",
  fengling: "War-Queen Feng Ling",
  meiying: "Mei Ying",
  shuyao: "Shu Yao",
  yanluo: "Yan Luo",
  yemo: "Empress Ye Mo",
  shenyi: "Shen Yi",
  qingmo: "Qing Mo",
  lingxiao: "Ling Xiao",
  moqing: "Mo Qing",
  huaqing: "Empress Hua Qing",
  xinglan: "Xing Lan",
  chiyue: "Matriarch Chi Yue",
};

const l = (speakerId: string, text: string, emotion?: string): SectPulseDialogueLine => ({
  speakerId,
  speakerName: N[speakerId],
  text,
  emotion,
});

export const COURT_SCENES: CourtScene[] = [
  // =====================================================================
  // CHAPTER 2 — Cloudpeak & Azure Mist
  // =====================================================================
  {
    id: "cs_osmanthus_treasons",
    actorId: "sutang",
    targetId: "linyue",
    kind: "tea",
    minChapter: 2,
    title: "Osmanthus Cakes and Small Treasons",
    summary:
      "Su Tang has smuggled a plate of honeyed osmanthus cakes into Lin Yue's herb room and is feeding her gossip with them, one cake per rumour.",
    lines: [
      l("sutang", "Rumour the first: the outer disciples say Lin Feng swore a blood oath to drag you home. Eat.", "Conspiratorial"),
      l("linyue", "*She doesn't touch the cake.* He would. He'd burn half a valley to prove he's right, and call it rescuing me.", "Worried"),
      l("sutang", "Rumour the second: there's a voice in his ring that tells him where the treasures are buried. *Pushes the plate closer.* Eat, or you'll hear the third one hungry.", "Coaxing"),
      l("linyue", "...What's the third?", "Wary"),
      l("sutang", "That you've smiled more on this mountain in ten days than in ten years at home. That one I started myself.", "Gentle"),
    ],
    choices: [
      {
        label: "Sit down and take a cake. 'Tell me the fourth rumour.'",
        outcomeText:
          "Su Tang brightens and lowers her voice. The fourth rumour is about you, and it is mostly flattering. Lin Yue laughs for the first time all week.",
        actorAff: 3,
        targetAff: 3,
        targetTrust: 2,
      },
      {
        label: "Promise Lin Yue: 'Your brother drags no one off my mountain.'",
        outcomeText:
          "Lin Yue's hands stop trembling. Behind her back Su Tang mouths 'well said' and steals the last cake.",
        targetTrust: 5,
        actorTrust: 2,
        righteous: 2,
      },
      {
        label: "Ask Su Tang, quietly, who started the first rumour.",
        outcomeText:
          "She names an Azure Peak outer deacon and the tea-house where he drinks. Useful. Lin Yue never notices the exchange.",
        actorTrust: 4,
        actorAwe: 2,
        demon: 1,
      },
    ],
  },
  {
    id: "cs_guardian_comes_down",
    actorId: "yunxi",
    targetId: "linyue",
    kind: "tea",
    minChapter: 2,
    title: "A Guardian Comes Down the Mountain",
    summary:
      "Fairy Yun Xi has crossed from Azure Mist in plain grey robes just to look at Lin Yue's face — and then, for much longer, at yours.",
    lines: [
      l("yunxi", "Little Yue. You've put on weight. Good. Your brother never once remembered to feed you.", "Tender"),
      l("linyue", "Elder Sister Yun Xi, you shouldn't have left the valley. If the Alliance hears you visited a ruined sect—", "Anxious"),
      l("yunxi", "The Alliance hears what I let it hear. *Her gaze settles on the Sovereign, mild as mist and twice as thick.* I raised two children. One went looking for fortune in a stranger's ring and let it do his thinking.", "Measuring"),
      l("yunxi", "The other I find under your roof. So I will ask once, gently. What do you see when you look at her?", "Grave"),
      l("linyue", "*Very small.* ...Yun Xi.", "Mortified"),
    ],
    choices: [
      {
        label: "Tell the truth: 'A black thread. Heaven marked her to die for his awakening. I'm cutting it.'",
        outcomeText:
          "Yun Xi is silent a long time. Then she bows — a guardian saintess, bowing to a ruin. Lin Yue doesn't understand why her own eyes are wet.",
        actorTrust: 5,
        actorAwe: 3,
        targetTrust: 3,
        righteous: 3,
      },
      {
        label: "Answer lightly: 'A healer who brews terrible tea.'",
        outcomeText:
          "Lin Yue protests; Yun Xi laughs despite herself. The question waits, unanswered, for another visit.",
        targetAff: 4,
        actorAff: 2,
      },
      {
        label: "Turn it back: 'What did you see, when you let Lin Feng keep that ring?'",
        outcomeText:
          "The mist around Yun Xi goes very still. She knew there was an old soul in the ring. She never asked what it wanted from the boy. Now she will, and she will remember who made her ask.",
        actorAwe: 4,
        actorTrust: 1,
        targetAwe: 2,
        demon: 1,
      },
    ],
  },
  {
    id: "cs_healer_vs_moon",
    actorId: "linyue",
    targetId: "waner",
    kind: "jealousy",
    // Looks back on the Azure Mist tournament (ch2_b4).
    minChapter: 3,
    title: "The Healer Doesn't Trust the Moon",
    summary:
      "Lin Yue has planted herself between Ye Wan'er and the door of your study, holding a medicine tray like a shield.",
    lines: [
      l("linyue", "He's resting. He's been coughing blood since the tournament and he won't let anyone say so.", "Stubborn"),
      l("waner", "Mm. And you'd stop me with... broth?", "Amused"),
      l("linyue", "With whatever I have. I saw your eyes in the tournament gallery. You watch people like they're a play.", "Defiant"),
      l("waner", "Sweet child, they are. *She tilts the tray level with one finger.* You're the scene where the sister dies so the hero can weep. Every bad play has one. I'd rather not watch it.", "Quiet"),
      l("linyue", "*The tray rattles.* ...What?", "Shaken"),
    ],
    choices: [
      {
        label: "Open the door: 'Enough, Wan'er. She shouldn't hear it like that.'",
        outcomeText:
          "Wan'er inclines her head — chastened, or pretending to be. Lin Yue sets down the tray and holds your sleeve a moment longer than she needs to.",
        actorAff: 4,
        actorTrust: 3,
        targetJeal: 2,
        righteous: 2,
      },
      {
        label: "Let Wan'er finish: 'She deserves to know what she's up against.'",
        outcomeText:
          "Wan'er tells it plainly, without a single flourish. Lin Yue goes white, then very calm, and asks how to fight it.",
        actorTrust: 3,
        actorAwe: 3,
        targetTrust: 3,
      },
      {
        label: "Take the broth and thank Lin Yue warmly. Ignore Wan'er entirely.",
        outcomeText:
          "Lin Yue beams. Wan'er, unused to being ignored, stays for supper just to be noticed.",
        actorAff: 5,
        targetAff: 1,
        targetJeal: 3,
      },
    ],
  },
  {
    id: "cs_gourd_and_greenhorn",
    actorId: "luchen",
    targetId: "hanfeng",
    kind: "spar",
    minChapter: 2,
    title: "The Gourd and the Greenhorn",
    summary:
      "Lu Chen is on his back in the practice yard for the ninth time. Han Feng hasn't put down his wine gourd once.",
    lines: [
      l("luchen", "Again! Senior Han, again — I almost had you that time!", "Fired Up"),
      l("hanfeng", "You almost had the ground. Ground's undefeated, boy.", "Dry"),
      l("luchen", "Big Brother! Tell him the Lu family sword doesn't need body tempering. It's a sword art of the spirit!", "Indignant"),
      l("hanfeng", "*A long swallow.* I stood guard in the old court ten years with a body like a brick and a sword like a kitchen knife. The men with sword arts of the spirit are the ones I buried.", "Weary"),
      l("luchen", "...That's a terrible thing to say.", "Stung"),
      l("hanfeng", "It was a terrible thing to do. Up.", "Gruff"),
    ],
    choices: [
      {
        label: "Pick up a practice sword beside Lu Chen: 'Two on one, Senior Han.'",
        outcomeText:
          "You both end up in the dust. Han Feng laughs until he coughs and, for the first time, passes the gourd.",
        actorAff: 4,
        targetAff: 3,
        actorAwe: 2,
      },
      {
        label: "Back Han Feng: 'Listen to him, little brother. Bones first, spirit later.'",
        outcomeText:
          "Lu Chen sulks for an hour, then trains until midnight. Han Feng nods at you once, which from him is a speech.",
        actorTrust: 2,
        actorAwe: 2,
        targetTrust: 4,
      },
      {
        label: "Ask Han Feng why an Emperor's guard drinks on a ruined mountain.",
        outcomeText:
          "He doesn't answer. But that night his old guard token is on your desk, with a note: 'Ask me sober.'",
        targetTrust: 5,
        targetAwe: 1,
      },
    ],
  },
  {
    id: "cs_two_snows",
    actorId: "qingxue",
    targetId: "yunxi",
    kind: "tea",
    minChapter: 2,
    title: "Two Snows of Azure Mist",
    summary:
      "The Azure Peak Saintess and the Fairy of Azure Mist share a pot of tea in perfect posture and perfect silence. Then Qingxue breaks it.",
    lines: [
      l("qingxue", "Senior Yun Xi. Were you told, too? That we would both... favour him.", "Stiff"),
      l("yunxi", "Lin Feng? I bandaged his knees and taught him his letters. Heaven has a coarse sense of humour.", "Serene"),
      l("qingxue", "My master arranged three 'chance encounters' between us this spring. I believed they were chance.", "Bitter"),
      l("yunxi", "Nothing near that boy has been chance since he found that ring. *She pours.* What matters is what you chose once you noticed.", "Kind"),
      l("qingxue", "*A glance at the Sovereign, then away.* I chose to come here and find out who did the noticing for me.", "Guarded"),
    ],
    choices: [
      {
        label: "'You both chose. That's the one part the Script can't write.'",
        outcomeText:
          "Yun Xi smiles into her cup. Qingxue repeats the words under her breath, as if testing an unfamiliar sword.",
        actorTrust: 4,
        actorAwe: 3,
        targetTrust: 2,
        righteous: 2,
      },
      {
        label: "'Lin Feng's luck was borrowed. Whatever is left of it, I'd rather neither of you stood beside him.'",
        outcomeText:
          "Qingxue's frost flickers; Yun Xi sets her cup down very carefully. Neither argues.",
        actorAwe: 4,
        targetAwe: 3,
        demon: 1,
      },
      {
        label: "Pour the next cup yourself and ask Yun Xi for stories of the young Qingxue.",
        outcomeText:
          "There is exactly one story, involving a frozen pond and a goose. Qingxue leaves the table. She comes back.",
        actorAff: 3,
        targetAff: 4,
      },
    ],
  },
  {
    id: "cs_frost_meets_moon",
    actorId: "waner",
    targetId: "qingxue",
    kind: "jealousy",
    // Looks back on the Azure Mist tournament (ch2_b4).
    minChapter: 3,
    title: "Frost Meets the Crimson Moon",
    summary:
      "Su Qingxue's sword is half-drawn in the plum courtyard. Ye Wan'er lounges on the railing as if the frost were a breeze she ordered.",
    lines: [
      l("qingxue", "You were in the tournament gallery. You laughed when Lin Feng's ring began to glow.", "Icy"),
      l("waner", "Because it was funny, Saintess. An old ghost in a ring whispering him the answers, and all of Azure Peak calling it talent.", "Amused"),
      l("qingxue", "*Frost creeps along the railing toward Wan'er's fingers.* You speak as if you knew how the day would end.", "Suspicious"),
      l("waner", "I know how days like that are always written to end. Then our Sovereign wrote over it. Didn't you feel the page tear? *She leans close enough to fog the frost.* You looked lovely, confused.", "Teasing"),
      l("qingxue", "The Sovereign is a gentle man. He would never— *Wan'er laughs.* ...Get off my railing.", "Flustered"),
    ],
    choices: [
      {
        label: "Side with Qingxue: 'Wan'er. Off the railing.'",
        outcomeText:
          "Wan'er slides down with a theatrical sigh. Qingxue's frost relaxes — and she glances at you, grateful and annoyed to be grateful.",
        actorJeal: 3,
        targetAff: 4,
        targetTrust: 3,
        righteous: 1,
      },
      {
        label: "Tease them both: 'If you two are going to stare like that, at least spar.'",
        outcomeText:
          "They turn on you in perfect unison — the first thing they have ever agreed on. Later you hear the clash of a sword and a laughing fan until moonset.",
        actorAff: 3,
        targetAff: 2,
        deepenInterRomance: true,
      },
      {
        label: "Ask Wan'er what else she read in the Script.",
        outcomeText:
          "She smiles like a cat finding cream. 'Later, my dear villain. In private.' Qingxue's sword goes all the way back into its sheath, very loudly.",
        actorTrust: 4,
        targetAwe: 2,
        targetJeal: 2,
        demon: 1,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 3 — Crimson Gorge & the early sect
  // =====================================================================
  {
    id: "cs_two_frost_blades",
    actorId: "ruoxi",
    targetId: "qingxue",
    kind: "spar",
    minChapter: 3,
    title: "Two Frost Blades at Dawn",
    summary:
      "The arena is rimed white. Bai Ruoxi has just knocked Su Qingxue's sword aside — and Qingxue is, almost, smiling.",
    lines: [
      l("ruoxi", "You hold back. Azure Peak teaches its saintesses to lose prettily.", "Blunt"),
      l("qingxue", "Azure Peak teaches restraint. *She re-centres her stance.* You were taught nothing at all.", "Cool"),
      l("ruoxi", "I was taught by my elders. They smiled at me for nineteen years and sold my bloodline on the twentieth. The rest I taught myself.", "Cold"),
      l("qingxue", "...Then I apologise.", "Respectful"),
      l("ruoxi", "Don't apologise. Stop holding back.", "Fierce"),
    ],
    choices: [
      {
        label: "Call the bout: 'Again. Qingxue — no restraint this time.'",
        outcomeText:
          "The next exchange cracks three arena tiles. Both women are bleeding a little and look happier than you've ever seen them.",
        actorAff: 2,
        actorAwe: 3,
        targetAff: 3,
        targetAwe: 3,
      },
      {
        label: "Step in and cross blades with Ruoxi yourself.",
        outcomeText:
          "You disarm her in four moves. She stares at her empty hand, then asks — very quietly — to be taught. Qingxue watches you the whole time.",
        actorAwe: 5,
        actorTrust: 2,
        targetAwe: 3,
      },
      {
        label: "Ask Ruoxi which elders sold her.",
        outcomeText:
          "She names them one by one, flatly. You remember every name. She sees that you do.",
        actorTrust: 5,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_counting_fan_ribs",
    actorId: "huaqian",
    targetId: "xiewuyou",
    kind: "scheme",
    minChapter: 3,
    title: "The Assassin Counts the Fan's Ribs",
    summary:
      "Xie Wuyou is explaining a plan with his fan. Hua Qian is watching the fan — specifically its steel ribs — the way a cat watches a bird.",
    lines: [
      l("xiewuyou", "—and so, as the Classic of Rites observes, the guest who arrives with gifts leaves with secrets. We send the Azure Peak envoy a peach-blossom wine he cannot refuse—", "Eloquent"),
      l("huaqian", "Your fan has eleven ribs. Four are sharpened. One is hollow.", "Flat"),
      l("xiewuyou", "*The fan stills.* ...A scholar must have his little comforts.", "Caught"),
      l("huaqian", "The hollow one is bitter cassia. Good for a guest. Better for a host.", "Watchful"),
      l("xiewuyou", "My dear Lady Hua, the Sovereign hired neither of us to suspect each other.", "Smooth"),
      l("huaqian", "Nobody hired me to be here. That's why I'm careful.", "Flat"),
    ],
    choices: [
      {
        label: "Hold out your hand for the fan.",
        outcomeText:
          "Xie Wuyou surrenders it with a rueful bow. You empty the hollow rib onto the floor. Hua Qian almost smiles; Xie Wuyou almost doesn't mind.",
        actorTrust: 4,
        targetTrust: 2,
        targetAwe: 3,
        righteous: 1,
      },
      {
        label: "'Keep the poison. Use it on the envoy's wine.'",
        outcomeText:
          "Xie Wuyou beams. Hua Qian revises her estimate of how dangerous you are — upward.",
        actorAwe: 4,
        targetAff: 4,
        demon: 3,
      },
      {
        label: "'Lady Hua. The contract on my head — do you still have it?'",
        outcomeText:
          "She produces it from her sleeve, folded small. 'Unpaid,' she says. 'I keep it to remember I chose.' Xie Wuyou looks at her with new respect.",
        actorAff: 4,
        actorTrust: 3,
        targetAwe: 1,
      },
    ],
  },
  {
    id: "cs_fan_moon_reputation",
    actorId: "waner",
    targetId: "xiewuyou",
    kind: "scheme",
    minChapter: 3,
    title: "A Fan, a Moon, and Your Reputation",
    summary:
      "Ye Wan'er and Xie Wuyou are drafting, between them, the rumours the Righteous Alliance will hear about you next month.",
    lines: [
      l("waner", "Version one: the Sovereign of Cloudpeak is a mortal fraud. Version two: he is a demon who eats hearts. Wuyou, which do you prefer?", "Delighted"),
      l("xiewuyou", "Both, in sequence. Let them laugh at the first and fear the second. Then he appears — humble, healing orphans — and they will hate themselves for believing either.", "Smug"),
      l("waner", "*Claps softly.* Disgraced ministers are such a treat.", "Purring"),
      l("xiewuyou", "Enchantresses who saw through him in a single night are rarer. Tell me — what did you see?", "Curious"),
      l("waner", "A man the Script wrote as a villain, who decided to read the ending first. *She glances up.* Shall we ask him which mask he'd like?", "Sly"),
    ],
    choices: [
      {
        label: "'No rumours. Let them see what I actually do.'",
        outcomeText:
          "Both schemers look at you as if you'd proposed walking into a tribulation unarmed. Then Xie Wuyou quietly burns both drafts, impressed despite himself.",
        actorTrust: 2,
        targetAwe: 4,
        righteous: 3,
      },
      {
        label: "'Version two first. Fear travels faster.'",
        outcomeText:
          "Within a month, Alliance disciples make warding signs at Cloudpeak's name. Wan'er sends you a lacquered box of their panicked letters, for your amusement.",
        actorAff: 4,
        targetAff: 3,
        demon: 3,
      },
      {
        label: "'Version three: a saint with something to hide. Let them dig — and find exactly what we bury.'",
        outcomeText:
          "Wan'er laughs so hard she has to sit down. Xie Wuyou writes it in his little book under 'The Lord's Brilliance, Vol. I'.",
        actorAff: 3,
        actorAwe: 2,
        targetAff: 3,
        targetAwe: 2,
        demon: 1,
        righteous: 1,
      },
    ],
  },
  {
    id: "cs_maid_saw_knife",
    actorId: "sutang",
    targetId: "huaqian",
    kind: "banter",
    minChapter: 3,
    title: "The Maid Who Saw the Knife",
    summary:
      "Su Tang sets a cup of tea in front of Hua Qian, then a second cup — right beside the knife Hua Qian thought nobody had seen.",
    lines: [
      l("sutang", "Jasmine for you, and a little osmanthus water for your friend under the table. She looks thirsty.", "Sweet"),
      l("huaqian", "*Pause.* You saw.", "Wary"),
      l("sutang", "I poured tea in an inn full of Righteous disciples, Elder Sister. I see everyone's knives. Yours is the only one that ever pointed somewhere useful.", "Bright"),
      l("huaqian", "I was sent to kill your master.", "Flat"),
      l("sutang", "And you didn't. So now you're just a guest with bad manners. *Pats her shoulder.* Drink your tea.", "Cheerful"),
    ],
    choices: [
      {
        label: "'Su Tang, you're promoted. Head of keeping an eye on Lady Hua.'",
        outcomeText:
          "Su Tang salutes with the teapot. Hua Qian says nothing, which Su Tang correctly reports to you as 'flattered'.",
        actorAff: 3,
        actorTrust: 3,
        targetTrust: 2,
      },
      {
        label: "Ask Hua Qian to teach Su Tang how to throw a knife.",
        outcomeText:
          "Su Tang is a disturbingly good student. Hua Qian, for the first time, looks like somebody's older sister.",
        actorAwe: 3,
        targetAff: 3,
        targetTrust: 3,
        demon: 1,
      },
      {
        label: "'Lady Hua. Who in the Blood Lotus took the contract — and who paid?'",
        outcomeText:
          "She tells Su Tang, not you, and Su Tang repeats it word for word with a curtsy. The buyer was an elder of the Righteous Alliance.",
        actorAwe: 2,
        targetTrust: 4,
      },
    ],
  },

  {
    id: "cs_two_brides_one_hero",
    actorId: "chilian",
    targetId: "mingyue",
    kind: "harem",
    minChapter: 3,
    title: "Chu Tianming's Two Brides",
    summary:
      "The Script wrote both Chi Lian and Ming Yue into Chu Tianming's peach-blossom fortune. Tonight, on the rocks above Chi Lian's spring, they share a jar of his stolen wine and compare notes.",
    lines: [
      l("mingyue", "He wrote me a poem on the first night. It rhymed 'moon' with 'moon'.", "Wry"),
      l("chilian", "He told me my eyes were lotus flames, then tried to seal me in a gourd. Peach-blossom luck — every woman he meets is a treasure he's 'fated' to collect.", "Scornful"),
      l("mingyue", "And when his luck pulled you toward him, did you feel it? Like a hand at the small of your back?", "Curious"),
      l("chilian", "Like a leash. Until a certain ruined Sovereign walked into my spring, looked at that thread, and cut it with two fingers. *She licks wine from her lip.* After that I felt something else entirely.", "Smouldering"),
      l("mingyue", "*A slow, sly chord.* So did I. Then we share a taste, Demoness.", "Teasing"),
      l("chilian", "We share a Sovereign. Taste is another matter. *Her eyes find him over the jar.* And I don't share my spring easily.", "Possessive"),
    ],
    choices: [
      {
        label: "Pour them more of Chu Tianming's wine: 'To the hero who lost two brides in one season.'",
        outcomeText:
          "They toast. Three provinces away, Chu Tianming chokes on nothing and falls off his horse in front of his admirers. The court hears of it within the week.",
        actorAff: 3,
        targetAff: 3,
        demon: 1,
      },
      {
        label: "'No one here belongs to anyone because Heaven said so. Not to him — not to me.'",
        outcomeText:
          "Ming Yue's chord stops. Chi Lian studies you a long moment, then says that is exactly the sort of thing that makes a demoness want to belong.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 2,
      },
      {
        label: "'I'll be in the spring. Decide between you who joins me first.'",
        outcomeText:
          "They settle it by pipa contest, then arm-wrestling, and refuse to tell you the result. When you reach the water both are already in it to the chin, each refusing to get out first, and you spend the night on the rocks, fully dressed, refereeing.",
        actorAff: 4,
        targetAff: 3,
        actorJeal: 2,
        targetJeal: 2,
      },
    ],
  },
  {
    id: "cs_night_watch",
    actorId: "huaqian",
    targetId: "linyue",
    kind: "jealousy",
    minChapter: 3,
    title: "Night Watch",
    summary:
      "At midnight Lin Yue brings a blanket to the Sovereign's door — and finds Hua Qian already sitting on the roof above it, knife across her knees.",
    lines: [
      l("linyue", "Lady Hua! What are you doing up there?", "Startled"),
      l("huaqian", "Watching. Three Alliance scouts tonight. Two left. One is under your plum tree.", "Flat"),
      l("linyue", "*Looks at the plum tree. Looks back.* ...Is he alive?", "Alarmed"),
      l("huaqian", "Sleeping. Very deeply. *Pause.* You bring him a blanket every night.", "Observant"),
      l("linyue", "He forgets to sleep. Someone has to remember. *She lifts her chin.* And you sit on his roof every night.", "Brave"),
      l("huaqian", "Someone has to. I watch his door; you warm it. Stay off the knife side and we'll get along.", "Possessive"),
    ],
    choices: [
      {
        label: "Open the door: 'Both of you, inside. I'll make the tea.'",
        outcomeText:
          "Hua Qian comes down from the roof for the first time. They sit on either side of you, exactly equidistant — two guards and one treasure.",
        actorAff: 3,
        targetAff: 3,
        actorJeal: -2,
        targetJeal: -2,
      },
      {
        label: "'Lady Hua. Teach Lin Yue where the scouts hide.'",
        outcomeText:
          "Lin Yue learns frighteningly fast. Within a month she finds a scout Hua Qian missed, and the assassin is impressed for exactly as long as it takes to be annoyed.",
        actorTrust: 3,
        targetTrust: 3,
        targetAwe: 3,
      },
      {
        label: "Thank Lin Yue for the blanket with a kiss on her brow.",
        outcomeText:
          "Lin Yue goes pink to the ears and floats away. Hua Qian says nothing from the roof — but the knife across her knees turns over, twice.",
        actorJeal: 3,
        targetAff: 5,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 4 — Jade Metropolis
  // =====================================================================
  {
    id: "cs_song_she_paid_for",
    // After the dock quarrel they do not speak until Ming Yue's bond story reunites them.
    flag: "bond_mingyue_complete",
    actorId: "liuqing",
    targetId: "mingyue",
    kind: "crush",
    minChapter: 4,
    title: "The Song She Paid For",
    summary:
      "Ming Yue is playing in the Crimson-Jade Pavilion. Liu Qing has arrived from Jade Metropolis unannounced, holding a purse she clearly means to pay with.",
    lines: [
      l("liuqing", "'Moon over Weeping Willows' used to cost ten taels. I've brought twelve. Interest.", "Composed"),
      l("mingyue", "*The strings go still.* You spent everything you had on that dock. I didn't think you'd spend anything else on me.", "Startled"),
      l("liuqing", "I didn't buy it to spend on anything else. *She sets the purse down.* We used to say whoever got out first would come back for the other.", "Soft"),
      l("mingyue", "We got out on the same day, and I spent four years sulking about a quarrel I started. We aren't even.", "Wistful"),
      l("liuqing", "Then play, and we'll see who owes whom.", "Tender"),
    ],
    choices: [
      {
        label: "Quietly leave the pavilion to them.",
        outcomeText:
          "Through the wall you hear the slow version of the song, the one Ming Yue never plays for anyone. Neither of them comes to supper.",
        actorAff: 3,
        targetAff: 4,
        deepenInterRomance: true,
      },
      {
        label: "Sit and listen — and pay the twelve taels yourself.",
        outcomeText:
          "Both women give you the same amused exasperation, like sisters. Liu Qing pockets her purse and leaves her hand on Ming Yue's shoulder.",
        actorAff: 2,
        actorTrust: 2,
        targetAff: 2,
        targetTrust: 2,
      },
      {
        label: "'Liu Qing. What does a Metropolis broker know that she came all this way to say?'",
        outcomeText:
          "Liu Qing's smile turns professional: someone in the Metropolis has been asking what Cloudpeak is worth, and paying well for the answer. Ming Yue lays down her pipa unfinished.",
        actorTrust: 4,
        actorAwe: 2,
        targetJeal: 2,
      },
    ],
  },
  {
    id: "cs_bid_counterbid",
    actorId: "zhaolinyu",
    targetId: "fengzhi",
    kind: "jealousy",
    minChapter: 4,
    title: "Bid and Counter-Bid",
    summary:
      "Zhao Linyu and Princess Feng Zhi are bidding against each other — at your tea table — for the seat nearest you.",
    lines: [
      l("zhaolinyu", "Three hundred spirit stones for the seat on his left. A thousand for whoever pours his wine after midnight.", "Appraising"),
      l("fengzhi", "This princess offers the Harbour customs seal for a month — and needs no wine to keep him up past midnight. The seal is worth thirty thousand, and you know it.", "Haughty"),
      l("zhaolinyu", "A seal the guilds have ignored since your exile, Highness. I appraise it at the price of the wax.", "Cutting"),
      l("fengzhi", "And I appraise you at whatever Fang Yi's heavenly eye says you're worth. Last month, I hear, he priced you as a 'patroness'.", "Venomous"),
      l("zhaolinyu", "*Her teacup cracks.* ...Then pray the Sovereign never asks me what you're worth, Highness.", "Furious"),
    ],
    choices: [
      {
        label: "Take the seat between them yourself.",
        outcomeText:
          "Neither wins; both are furious; both stay. By the third pot they are united in mocking Fang Yi's taste in robes.",
        actorAff: 3,
        targetAff: 3,
        actorJeal: -2,
        targetJeal: -2,
      },
      {
        label: "Accept the seal: 'Sold, to Her Highness.'",
        outcomeText:
          "Feng Zhi glows with regal triumph. Zhao Linyu marks the date in her ledger, under 'Debts'.",
        actorJeal: 4,
        targetAff: 5,
        targetTrust: 2,
      },
      {
        label: "Sell the left seat to Zhao Linyu — then give Feng Zhi the right.",
        outcomeText:
          "Zhao Linyu realises she has paid for the second-best seat and laughs in reluctant admiration. The stones go in your sleeve.",
        actorAwe: 3,
        targetAwe: 3,
        stones: 100,
        demon: 1,
      },
    ],
  },
  {
    id: "cs_spear_holds_umbrella",
    actorId: "baizhan",
    targetId: "zhaolinyu",
    kind: "banter",
    minChapter: 4,
    title: "The Spear Who Holds the Umbrella",
    summary:
      "It's raining. Bai Zhan has held an umbrella over Zhao Linyu for an hour while she argues with a herb merchant. His own shoulder is soaked through.",
    lines: [
      l("zhaolinyu", "Bai Zhan, you're dripping on my ledger.", "Distracted"),
      l("baizhan", "Yes, Young Mistress.", "Patient"),
      l("zhaolinyu", "Move the umbrella.", "Impatient"),
      l("baizhan", "Then you'll drip on your ledger, Young Mistress.", "Patient"),
      l("zhaolinyu", "*Finally looks up.* ...You've done this since I was nineteen. Father's dead, the caravan house is half mine, and you still walk on my left so the carts splash you first.", "Softening"),
      l("baizhan", "Somebody should, Young Mistress.", "Steady"),
    ],
    choices: [
      {
        label: "Hold a second umbrella over Bai Zhan.",
        outcomeText:
          "The big spearman looks at it as if it were a foreign weapon. Zhao Linyu laughs and pulls you both under hers.",
        actorAff: 3,
        actorTrust: 3,
        targetAff: 2,
      },
      {
        label: "'Your guardian deserves a rank in my sect, not a wet shoulder.'",
        outcomeText:
          "Zhao Linyu agrees before you finish, as if she'd only been waiting for permission. Bai Zhan pretends not to be moved.",
        actorTrust: 4,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "Ask Bai Zhan what he'd do if Fang Yi came for her.",
        outcomeText:
          "'What I did to the last three,' he says simply. Zhao Linyu didn't know about the last three.",
        actorAwe: 3,
        targetAff: 3,
        targetAwe: 2,
      },
    ],
  },
  {
    id: "cs_old_friends_sharper_knives",
    actorId: "waner",
    targetId: "qingcheng",
    kind: "scheme",
    minChapter: 4,
    title: "Old Friends, Sharper Knives",
    summary:
      "Gu Qingcheng has arrived with the Upper Tribunal's cipher ledgers sewn into her sleeves. Ye Wan'er greets her like a sister — by trying to pick one.",
    lines: [
      l("waner", "Qingcheng, darling. Nine years out and you still smell of the Upper Court. Incense and paranoia.", "Purring"),
      l("qingcheng", "*Catches Wan'er's wrist without looking.* And you smell of my left sleeve. Still clumsy.", "Dry"),
      l("waner", "Still faster than you think. What's in the ledgers?", "Curious"),
      l("qingcheng", "Every name the Tribunal has 'Corrected' in three hundred years. Patriarch Cang keeps very tidy accounts.", "Cool"),
      l("waner", "And ours?", "Sharp"),
      l("qingcheng", "*Her eyes go to the Sovereign.* His is on the last page. It was not there when I walked out with them. Not crossed out. Not yet.", "Grave"),
    ],
    choices: [
      {
        label: "'Then we make sure there's nothing left to write.' Ask to see the page.",
        outcomeText:
          "The ink is fresh. Wan'er stops smiling. Qingcheng watches you read without blinking, and decides something.",
        actorTrust: 2,
        actorAwe: 2,
        targetTrust: 5,
      },
      {
        label: "'Wan'er, leave her sleeves alone. Qingcheng — you're safe here.'",
        outcomeText:
          "Qingcheng's composure slips for exactly one breath. Wan'er pouts and steals a pastry instead.",
        actorAff: 1,
        targetAff: 4,
        targetTrust: 2,
        righteous: 2,
      },
      {
        label: "'Copy the ledgers. Sell the Alliance the pages about its own elders.'",
        outcomeText:
          "Wan'er kisses Qingcheng's cheek in delight. Qingcheng, already reaching for the inkstone, says she'd hoped you would ask.",
        actorAff: 3,
        targetAff: 3,
        targetAwe: 2,
        demon: 3,
      },
    ],
  },
  {
    id: "cs_two_ledgers",
    actorId: "liuqing",
    targetId: "qingcheng",
    kind: "scheme",
    minChapter: 4,
    title: "Two Ledgers Compared",
    summary:
      "Gu Qingcheng and Liu Qing sit across from each other with two ledgers and two cups of cold tea. Neither has blinked in some time.",
    lines: [
      l("liuqing", "Fang Yi visited the Jade Pavilion every ninth night this spring. He drank peach wine and talked about his eye.", "Smooth"),
      l("qingcheng", "And he met a Tribunal envoy every ninth night after that. Interesting coincidence.", "Cool"),
      l("liuqing", "I don't sell coincidences, Lady Gu. I sell patterns. Trade me one.", "Inviting"),
      l("qingcheng", "Fang Yi's heavenly eye was never a gift. It was a loan. Heaven lent it, and the Tribunal kept the receipt.", "Precise"),
      l("liuqing", "*Slowly closes her ledger.* ...That's worth more than everything I brought.", "Impressed"),
      l("qingcheng", "I know. You'll owe me.", "Faint Smile"),
    ],
    choices: [
      {
        label: "'No debts between my people. Share everything, both of you.'",
        outcomeText:
          "They exchange the look of two professionals told to give away their stock. Then they do — and the map on your wall grows three new pins.",
        actorTrust: 3,
        targetTrust: 3,
        righteous: 1,
      },
      {
        label: "Let them haggle, then buy the debt yourself.",
        outcomeText:
          "You now own a favour from Liu Qing, and Gu Qingcheng owes you for brokering it. Both seem to find the arrangement attractive.",
        actorAff: 3,
        actorAwe: 2,
        targetAff: 3,
        targetAwe: 2,
      },
      {
        label: "'Who holds the receipt? Find me that envoy.'",
        outcomeText:
          "By nightfall you have a name, a face and a favourite pleasure-boat. Liu Qing and Qingcheng clink cold teacups.",
        actorAwe: 3,
        targetAwe: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_brothers_wine_gourd",
    actorId: "hanfeng",
    targetId: "baizhan",
    kind: "banter",
    minChapter: 4,
    title: "Brothers Over the Wine Gourd",
    summary:
      "The caravan captain and the disgraced guard have found the Spirit Kitchen's cooking wine. Both refuse to admit it's the second jar.",
    lines: [
      l("hanfeng", "Four years guarding a prince who never learned my name.", "Maudlin"),
      l("baizhan", "Ten years guarding a little mistress who learned everyone's price.", "Mellow"),
      l("hanfeng", "To bad masters.", "Raising the Gourd"),
      l("baizhan", "*Lifts the jar.* To good ones. Late.", "Warm"),
      l("hanfeng", "*Squints at the doorway.* There he is. Sit, Sect Master. Tell the spear what you did to Lin Feng at the tournament. He doesn't believe me.", "Tipsy"),
    ],
    choices: [
      {
        label: "Sit, drink, and tell it — with embellishments.",
        outcomeText:
          "By the end, the tournament has eight more Elders and one dragon. Bai Zhan swears brotherhood on the spot; Han Feng claims he arranged it.",
        actorAff: 4,
        targetAff: 4,
      },
      {
        label: "Pour them tea instead: 'Tomorrow you're both drilling the outer disciples.'",
        outcomeText:
          "Groans. But both are on the field at dawn — red-eyed and, somehow, excellent.",
        actorTrust: 3,
        actorAwe: 2,
        targetTrust: 3,
        targetAwe: 2,
      },
      {
        label: "Ask each what his old master would think of Cloudpeak.",
        outcomeText:
          "Han Feng goes quiet. Bai Zhan says, 'He'd be jealous,' and they laugh until the jar is empty.",
        actorTrust: 4,
        targetTrust: 3,
        righteous: 1,
      },
    ],
  },
  {
    id: "cs_duel_nobody_wins",
    actorId: "qingxue",
    targetId: "waner",
    kind: "spar",
    minChapter: 4,
    title: "A Duel Nobody Wins",
    summary:
      "Su Qingxue challenged Ye Wan'er to settle 'the matter of the railing'. It has gone on for an hour. Nobody has drawn blood. Everybody has noticed.",
    lines: [
      l("qingxue", "Stop dodging.", "Frustrated"),
      l("waner", "Stop missing, Saintess. *She slips past a frost-thrust close enough to steal a hairpin.* Oh — I'll keep this.", "Gleeful"),
      l("qingxue", "That was a gift from my master.", "Icy"),
      l("waner", "Then he has good taste in hairpins and none in heroes. He's the one who arranged your little meetings with Lin Feng, isn't he? *Twirls the pin.* I'd want it back too.", "Knowing"),
      l("qingxue", "*Lowers her sword.* ...Why do you always know exactly where to cut?", "Unsettled"),
      l("waner", "Because I watch you, darling. *Softer, almost surprised at herself.* More than I meant to.", "Unguarded"),
    ],
    choices: [
      {
        label: "Call it a draw: 'Wan'er, return the pin. In person. Tonight.'",
        outcomeText:
          "She does. What was said, neither will tell you. Qingxue wears the pin next morning slightly crooked, as if someone else put it in.",
        actorAff: 3,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Take the hairpin from Wan'er yourself and return it to Qingxue.",
        outcomeText:
          "Qingxue thanks you formally. Wan'er watches the pin change hands with a strange expression — and, for once, makes no joke.",
        actorAff: 4,
        actorTrust: 2,
        targetJeal: 3,
      },
      {
        label: "Ask Qingxue whether her master still writes to Lin Feng.",
        outcomeText:
          "He does, still, whatever is left of the boy. Qingxue hands you the latest letter and walks away. Wan'er follows her, quietly.",
        actorTrust: 4,
        targetAwe: 2,
        demon: 1,
      },
    ],
  },

  {
    id: "cs_mask_and_believer",
    actorId: "qingcheng",
    targetId: "linyue",
    kind: "banter",
    minChapter: 4,
    title: "The Mask and the Believer",
    summary:
      "Lin Yue is telling Gu Qingcheng, eyes shining, how kindly the Sovereign took in thirty refugees from the Metropolis. Gu Qingcheng recruited all thirty.",
    lines: [
      l("linyue", "He gave them rooms, rice, a stipend — and asked nothing back. Not even their names.", "Glowing"),
      l("qingcheng", "He didn't need their names, little healer. I gave him those last week, along with where each of them used to work.", "Pleasant"),
      l("linyue", "Where they worked?", "Puzzled"),
      l("qingcheng", "The Alliance tea-houses. The Tribunal envoy's kitchen. Fang Yi's counting-room. Thirty grateful mouths in thirty useful places. *She sips.* He's very kind.", "Silken"),
      l("linyue", "*Slowly.* ...He is kind. He sat up all night with the little girl who had the fever. I was there.", "Stubborn"),
      l("qingcheng", "*A pause, and something softer.* Yes. That's the part I never could explain either.", "Thoughtful"),
    ],
    choices: [
      {
        label: "Smile gently: 'Lady Gu likes her stories, Lin Yue.'",
        outcomeText:
          "Lin Yue relaxes at once. Qingcheng lifts her cup to you in silent tribute to a mask perfectly worn.",
        actorAwe: 3,
        targetAff: 2,
        targetTrust: 4,
        demon: 1,
      },
      {
        label: "'Both are true. I protect them, and they protect us.'",
        outcomeText:
          "Lin Yue thinks about it a long time, then nods — and starts teaching the refugees' children to read. Which, Qingcheng notes, makes them even more loyal.",
        actorTrust: 3,
        targetTrust: 3,
        targetAwe: 3,
        righteous: 2,
      },
      {
        label: "'Qingcheng, don't corrupt my healer. That privilege is mine.'",
        outcomeText:
          "Qingcheng laughs outright. Lin Yue goes crimson to the ears — and, after some consideration, does not object.",
        actorAff: 3,
        targetAff: 4,
        demon: 1,
      },
    ],
  },
  {
    id: "cs_heaven_grade_brick",
    actorId: "sutang",
    targetId: "zhaolinyu",
    kind: "banter",
    minChapter: 4,
    title: "The Heaven-Grade Brick",
    summary:
      "Su Tang has raced up from the Metropolis with the best gossip of her life. Zhao Linyu, who ran the auction, is trying to stay dignified and failing.",
    lines: [
      l("sutang", "Ninety thousand! He bid ninety thousand spirit stones! For a brick!", "Ecstatic"),
      l("zhaolinyu", "A Heaven-grade relic of the ancient Cloudpeak founder, according to Fang Yi's heavenly eye, which Heaven had lit up for the evening like a festival lantern. *Her lips twitch.* It was the Sovereign's old body-tempering brick. Han Feng signed the certificate.", "Straight-Faced"),
      l("sutang", "And then he stood on the stage and told everyone his eye has never once been wrong!", "Gleeful"),
      l("zhaolinyu", "And then he dropped it, and it broke, and it was brick all the way through. So he appraised the pieces. Heaven-grade, every one. *Her composure finally cracks.* Ninety thousand!", "Howling"),
      l("sutang", "*Spins to the Sovereign, glowing.* How did you know his eye would see a relic?", "Adoring"),
    ],
    choices: [
      {
        label: "'His eye sees what Heaven wants him to find. I only wrapped it nicely.'",
        outcomeText:
          "Su Tang writes it down to quote in every tea-house in the Provinces. Zhao Linyu hands you a pouch: 'Your share, after my commission. My commission was large.'",
        actorAff: 3,
        targetAff: 3,
        stones: 200,
        demon: 1,
      },
      {
        label: "'Give half to the Metropolis orphanage — anonymously, in Fang Yi's name.'",
        outcomeText:
          "The orphanage thanks Fang Yi publicly. He can neither admit he was fooled nor refuse the gratitude. Zhao Linyu calls it the cruellest kindness she has ever seen.",
        actorAwe: 2,
        targetAwe: 3,
        righteous: 3,
      },
      {
        label: "Ask Su Tang what Fang Yi said when the brick broke.",
        outcomeText:
          "Su Tang performs it in full, voice and all, standing on a chair. Zhao Linyu laughs until she cries and has to be helped from the room.",
        actorAff: 4,
        targetAff: 2,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 5 — Bamboo Sanctuary
  // =====================================================================
  {
    id: "cs_ledger_no_debts",
    // After the dock quarrel they do not speak until Ming Yue's bond story reunites them.
    flag: "bond_mingyue_complete",
    actorId: "liuqing",
    targetId: "mingyue",
    kind: "tea",
    minChapter: 5,
    title: "A Ledger with No Debts",
    summary:
      "Liu Qing is teaching Ming Yue to keep accounts. Ming Yue is mostly drawing little moons in the margins.",
    lines: [
      l("liuqing", "Income on the left, expenditure on the right. Debts in red.", "Patient"),
      l("mingyue", "And this one? *She taps a line in Liu Qing's own hand.* 'M.Y. — owed: everything. Paid: nothing.'", "Teasing"),
      l("liuqing", "*Reaches for the page; is too slow.* An old entry. From the boat. Before.", "Flustered"),
      l("mingyue", "You kept it. Eighteen years.", "Soft"),
      l("liuqing", "Brokers don't erase debts. We just... stop calling them in.", "Embarrassed"),
      l("mingyue", "Then call it in. *She slides the brush across.* I'll pay in songs. Installments.", "Tender"),
    ],
    choices: [
      {
        label: "Discover urgent business at the far end of the pavilion. Take your time.",
        outcomeText:
          "When you return, the line is crossed out and rewritten in Ming Yue's looping hand: 'Paid in full. Payment ongoing.'",
        actorAff: 3,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Tease them: 'Shall I audit this ledger?'",
        outcomeText:
          "Liu Qing turns the exact colour of the red ink. Ming Yue laughs and tucks the page into her sleeve — for safekeeping.",
        actorAff: 2,
        actorTrust: 1,
        targetAff: 4,
      },
      {
        label: "Ask Liu Qing whether she ever meant to call that debt in.",
        outcomeText:
          "'Every day,' she says honestly. 'I just couldn't afford to lose.' Ming Yue goes very quiet and finds her hand under the table.",
        actorTrust: 4,
        targetTrust: 3,
      },
    ],
  },
  {
    id: "cs_formation_kept_blooming",
    actorId: "xiuyin",
    targetId: "yaoling",
    kind: "crush",
    minChapter: 5,
    title: "The Formation That Kept Blooming",
    summary:
      "Xiu Yin's warding formation on the Mystic Herb Terrace has sprouted. Every node is now a small flower. Yao Ling is very, very sorry, and also delighted.",
    lines: [
      l("xiuyin", "Th-the nodes are supposed to be jade. Nine of them. In a lattice.", "Flustered"),
      l("yaoling", "They were so lonely! All that qi going round and round and nothing growing — so I whispered to them a little and — *beams* — look, the north one's a snow lotus!", "Delighted"),
      l("xiuyin", "The north one is supposed to stop intruders.", "Faint"),
      l("yaoling", "It still will! Probably. Snow lotuses are very fierce once you know them.", "Earnest"),
      l("xiuyin", "*Kneels to examine it; very quietly.* ...The lattice still holds. Better than before. How did you—", "Wondering"),
      l("yaoling", "I didn't do the maths. You did. I only made it pretty.", "Shy"),
    ],
    choices: [
      {
        label: "'Leave it. Cloudpeak's first flowering formation. Write it up together.'",
        outcomeText:
          "Three nights in the Scripture Tower. Xiu Yin's notes become very neat whenever Yao Ling leans over her shoulder.",
        actorAff: 3,
        actorAwe: 1,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Gently scold Yao Ling: 'Ask before you whisper to someone's work.'",
        outcomeText:
          "Yao Ling apologises with a crown of clover for Xiu Yin, who wears it all day and pretends not to notice.",
        actorTrust: 3,
        targetTrust: 3,
        targetAff: 2,
        righteous: 1,
      },
      {
        label: "Test it — step inside the formation.",
        outcomeText:
          "The snow lotus snaps at your ankle with surprising venom. Xiu Yin is torn between horror and pride; Yao Ling applauds.",
        actorAff: 2,
        actorAwe: 3,
        targetAwe: 3,
      },
    ],
  },
  {
    id: "cs_exploding_cauldron",
    actorId: "shenlian",
    targetId: "yaoling",
    kind: "banter",
    minChapter: 5,
    title: "The Lesson of the Exploding Cauldron",
    summary:
      "The Nine-Tripod Alchemy Hall has a new hole in the ceiling. Shen Lian is soot-faced and smiling; Yao Ling is soot-faced and not.",
    lines: [
      l("shenlian", "Again, little sprout. Tell me what went wrong.", "Amused"),
      l("yaoling", "I put the fire-ginseng in early because it said it wanted to go in, Master.", "Sheepish"),
      l("shenlian", "It said. Herbs talk to you, and you listen like a girl listening to a handsome stranger. Every herb wants in early, child. That's why we have recipes.", "Sharp"),
      l("yaoling", "You didn't follow a recipe for the dual-qi elixirs. That's why they threw you out.", "Pouting"),
      l("shenlian", "*Pause.* ...Cheek. Three hundred years old and still all cheek.", "Arch"),
      l("shenlian", "Yes, they threw me out. Which is why you'll follow the recipe until you're good enough to be thrown out properly.", "Fond"),
    ],
    choices: [
      {
        label: "'Teach her the dual-qi method. Cloudpeak expels no one for brilliance.'",
        outcomeText:
          "Shen Lian looks at you a long moment, her sharp tongue silent. Then she unseals a box she hasn't opened in twenty years.",
        actorAff: 2,
        actorTrust: 5,
        targetAwe: 2,
        demon: 1,
      },
      {
        label: "Side with Yao Ling: 'Maybe the ginseng was right.'",
        outcomeText:
          "Shen Lian throws a soot-rag at you with deadly accuracy. Yao Ling giggles for the first time all afternoon.",
        actorAff: 2,
        targetAff: 4,
      },
      {
        label: "Mend the ceiling yourself, quietly, while they argue.",
        outcomeText:
          "They both notice at once and stop mid-sentence. Shen Lian calls it the most romantic thing a sect master has done for her; Yao Ling asks if romance is always this dusty.",
        actorAff: 3,
        actorAwe: 2,
        targetAff: 3,
        targetAwe: 1,
      },
    ],
  },
  {
    id: "cs_old_colleagues",
    actorId: "guwen",
    targetId: "shenlian",
    kind: "banter",
    minChapter: 5,
    title: "Old Colleagues, Old Grudges",
    summary:
      "Gu Wen has found Shen Lian's notes on dual-qi elixirs in the Alchemy Hall. He is reading them as if they owe him money.",
    lines: [
      l("guwen", "Page nine. You doubled the yin herbs without a stabiliser. This is how three apprentices at Cinnabar Pill Valley spent a month unable to stop laughing.", "Stern"),
      l("shenlian", "And you, Gu Wen, wrote the report that got me expelled. Still keeping minutes?", "Sharp"),
      l("guwen", "I wrote what happened. I also wrote that the same elixir saved the dean's life the year before. They only read the first half.", "Measured"),
      l("shenlian", "*Silence.* ...You never told me that.", "Thrown"),
      l("guwen", "You never stopped throwing cauldrons at me long enough to ask.", "Weary"),
    ],
    choices: [
      {
        label: "'Then work together. Gu Wen's rigour, Shen Lian's nerve.'",
        outcomeText:
          "It goes badly for a week and brilliantly after. The Alchemy Hall's yield rises; the shouting does not fall.",
        actorTrust: 3,
        actorAwe: 2,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "Ask Shen Lian what she'd do with an apology twenty years late.",
        outcomeText:
          "'Frame it,' she says. Gu Wen offers one. She frames it. It hangs crooked above the cauldrons, and nobody is allowed to straighten it.",
        actorAff: 2,
        targetAff: 4,
        targetTrust: 2,
      },
      {
        label: "Pocket page nine: 'Some Alliance elder owes us a month of laughter.'",
        outcomeText:
          "Gu Wen looks at you, disappointed. Shen Lian looks at you, delighted. You weigh which look you'd rather earn.",
        actorTrust: -2,
        targetAff: 4,
        demon: 3,
      },
    ],
  },
  {
    id: "cs_spring_water_unspoken",
    actorId: "xuanji",
    targetId: "xiuyin",
    kind: "tea",
    minChapter: 5,
    title: "Spring Water and Unspoken Things",
    summary:
      "In the Sanctuary springs, Matron Xuan Ji is brushing out Xiu Yin's hair — something, plainly, she has done since Xiu Yin was small.",
    lines: [
      l("xuanji", "You've been playing the flute at night again. The bamboo told me.", "Warm"),
      l("xiuyin", "I-it's a formation tune. For the northern lattice.", "Evasive"),
      l("xuanji", "It's the courting tune of the southern villages, my dear. I danced to it before I was married.", "Knowing"),
      l("xiuyin", "*Hides her face in her sleeves.* Grandmother.", "Mortified"),
      l("xuanji", "Mu Qingyang's cauldron hums whenever you pass. The Script would have you fall for that boy. *She gently teases out a knot.* I'm glad your tune is for someone else. Whoever she is.", "Tender"),
    ],
    choices: [
      {
        label: "'Her name is Yao Ling, and she'd be honoured.'",
        outcomeText:
          "Xiu Yin makes a sound like a struck chime. Xuan Ji laughs — the first true laugh the springs have heard since she was widowed.",
        actorAff: 4,
        targetAff: 3,
        actorTrust: 2,
      },
      {
        label: "Ask Xuan Ji about the man she danced with.",
        outcomeText:
          "She tells you, without sorrow, of a husband who died holding a pass against the Alliance. Xiu Yin has never heard the whole story either.",
        actorTrust: 5,
        actorAff: 1,
        targetTrust: 2,
      },
      {
        label: "Kneel and offer to finish the knot.",
        outcomeText:
          "Xuan Ji yields the comb with an arch look. Xiu Yin sits very still. The matron says nothing — but she notes how gently you work.",
        actorAff: 3,
        actorAwe: 1,
        targetAff: 3,
      },
    ],
  },
  {
    id: "cs_two_healers_one_patient",
    actorId: "yaoling",
    targetId: "linyue",
    kind: "tea",
    minChapter: 5,
    title: "Two Healers, One Patient",
    summary:
      "You came back from the Bamboo Sanctuary with a cut on your arm. Lin Yue and Yao Ling are now arguing — very politely — over who gets to treat it.",
    lines: [
      l("linyue", "Gentle Dew closes wounds without scars. It's what my meridian is for.", "Earnest"),
      l("yaoling", "And then he'll have no scar and no story! Moon-moss is better. It tingles. *Waves a fistful of moss.* It sings a little.", "Bubbly"),
      l("linyue", "Wounds shouldn't sing.", "Doubtful"),
      l("yaoling", "Everything should sing! *Pause.* Is that why your brother's so grumpy? Nothing in Azure Mist sings?", "Curious"),
      l("linyue", "*A startled laugh.* ...Maybe. Elder Mo in his ring certainly doesn't.", "Amused"),
    ],
    choices: [
      {
        label: "Hold out your arm: 'Both. Gentle Dew beneath, moon-moss over.'",
        outcomeText:
          "It heals in an hour and hums for two days. They write the combination down together and call it 'Cloudpeak Balm'.",
        actorAff: 2,
        actorTrust: 3,
        targetAff: 2,
        targetTrust: 3,
      },
      {
        label: "Let Lin Yue treat it, and ask Yao Ling to teach her moon-moss.",
        outcomeText:
          "Lin Yue's hands linger as she works. Yao Ling, unbothered, teaches her anyway — and steals a strand of your hair 'for science'.",
        actorAff: 2,
        targetAff: 4,
      },
      {
        label: "'It's a scratch. Go and treat the outer disciples instead.'",
        outcomeText:
          "They do — forty-one of them in an afternoon. Word of Cloudpeak's mercy spreads through the Bamboo Sanctuary.",
        actorAwe: 2,
        targetAwe: 2,
        righteous: 3,
      },
    ],
  },

  {
    id: "cs_unsolicited_advice",
    actorId: "shenlian",
    targetId: "xiuyin",
    kind: "banter",
    minChapter: 5,
    title: "Unsolicited Advice from the Alchemy Hall",
    summary:
      "Shen Lian has cornered Xiu Yin in the Scripture Tower and is offering advice about Yao Ling that nobody asked for. Xiu Yin is trying to hide inside a scroll.",
    lines: [
      l("shenlian", "My little sprout talks about you constantly. Your fingers. Your flute. How your ears go red. Shall I tell you what that means, formation girl?", "Wicked"),
      l("xiuyin", "I-it means she's observant.", "Strangled"),
      l("shenlian", "It means she's three hundred years old, has never once been kissed, and has decided it ought to be you. *She taps the scroll.* So stop calculating and go and be kissed.", "Blunt"),
      l("xiuyin", "There's — there's a proper sequence. Tea, then poetry, then—", "Panicked"),
      l("shenlian", "Then I'll die of old age, and I'm a hundred and forty. *Leans in.* Dual cultivation is a perfectly respectable discipline, darling. I wrote three treatises.", "Purring"),
      l("xiuyin", "*Vanishes entirely behind the scroll.* Sovereign, please. Make her stop.", "Mortified"),
    ],
    choices: [
      {
        label: "'Shen Lian is right about the sequence. Skip to the end.'",
        outcomeText:
          "Xiu Yin makes a sound like a kettle. That evening Yao Ling comes to supper with her lips slightly bitten and an air of enormous satisfaction. Shen Lian takes full credit.",
        actorAff: 3,
        targetAff: 2,
        targetTrust: 1,
      },
      {
        label: "Rescue her: 'Leave her be, Shen Lian. She'll get there in her own time.'",
        outcomeText:
          "Xiu Yin peeks over the scroll, grateful. Shen Lian sighs that you're no fun — then quietly leaves all three treatises on Xiu Yin's desk.",
        actorAff: 1,
        targetAff: 2,
        targetTrust: 4,
      },
      {
        label: "'And who taught you what's in those treatises, Shen Lian?'",
        outcomeText:
          "Shen Lian turns slowly, eyes glinting. 'Would you like a private lesson, Sovereign?' Xiu Yin uses the distraction to flee the tower at a dead run.",
        actorAff: 5,
        targetTrust: 1,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 6 — Frostveil
  // =====================================================================
  {
    id: "cs_thunder_frost_47",
    actorId: "qinshuang",
    targetId: "ruoxi",
    kind: "spar",
    minChapter: 6,
    title: "Thunder Against Frost, Round Forty-Seven",
    summary:
      "Qin Shuang's thunder sabre and Bai Ruoxi's frost blade have been crashing in the Celestial Martial Arena since dawn. The scorekeeping disciple has fainted.",
    lines: [
      l("qinshuang", "Forty-seven! I'm ahead! Twenty-four to twenty-three!", "Exhilarated"),
      l("ruoxi", "Twenty-three each. In bout four you stepped out of the ring.", "Unimpressed"),
      l("qinshuang", "My foot was hovering!", "Outraged"),
      l("ruoxi", "My elders gave your cousin my clan's art in the snow and called it his fortune. Qin feet don't hover. Qins don't need to play fair.", "Cold"),
      l("qinshuang", "*The sabre dips.* ...Haoran did that? He's meant to be some destined hero. He never told me.", "Stung"),
      l("ruoxi", "...Then you're not him. Raise your sabre.", "Grudging"),
    ],
    choices: [
      {
        label: "'Bout forty-eight. I'll keep score — honestly.'",
        outcomeText:
          "It's a draw. Qin Shuang demands forty-nine. Ruoxi, astonishingly, agrees.",
        actorAff: 3,
        actorAwe: 2,
        targetAff: 3,
        targetAwe: 2,
      },
      {
        label: "Tell Qin Shuang the rest of what her cousin did.",
        outcomeText:
          "Her sabre crackles. 'Then I'll beat it out of him myself.' Ruoxi looks at her as if for the first time.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 1,
      },
      {
        label: "'I'll fight the winner.'",
        outcomeText:
          "There isn't one. Without a word between them, they decide to fight you together — and very nearly win.",
        actorAwe: 4,
        targetAwe: 4,
      },
    ],
  },
  {
    id: "cs_rangers_oath",
    actorId: "yingxue",
    targetId: "lengshuang",
    kind: "tea",
    minChapter: 6,
    title: "The Ranger's Oath Renewed",
    summary:
      "Ying Xue kneels in the snow outside Queen Leng Shuang's quarters, though no one asked her to. The Queen has been pretending not to notice. For an hour.",
    lines: [
      l("lengshuang", "Rise, Ying Xue. We are guests in another's sect.", "Regal"),
      l("yingxue", "I swore at your coronation. The night of the three uncles. Oaths don't care whose roof.", "Steady"),
      l("lengshuang", "That oath was to Frostveil's queen. Frostveil bends its knee to the Sovereign now.", "Cool"),
      l("yingxue", "Frostveil can kneel. I track. Your tracks lead here.", "Stubborn"),
      l("lengshuang", "*The ice in her voice cracks, very slightly.* ...Then come inside before you freeze, stubborn thing.", "Softening"),
    ],
    choices: [
      {
        label: "'Your oath is to her. My sect will honour it.'",
        outcomeText:
          "Ying Xue bows to you once and to her queen twice, and stands guard outside the Queen's door from then on — but warm.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 2,
      },
      {
        label: "Kneel in the snow beside Ying Xue.",
        outcomeText:
          "The Queen of Frostveil stares at two stubborn figures in the snow and, for the first time in years, laughs aloud.",
        actorAff: 3,
        targetAff: 5,
        targetAwe: 2,
      },
      {
        label: "Ask Ying Xue what she tracked on the night of the three uncles.",
        outcomeText:
          "She glances at her queen; Leng Shuang nods. The third uncle's escape route — and Qin Haoran's footprints beside it.",
        actorTrust: 3,
        actorAwe: 2,
        targetTrust: 3,
      },
    ],
  },
  {
    id: "cs_flute_and_leaf",
    actorId: "yaoling",
    targetId: "xiuyin",
    kind: "crush",
    minChapter: 6,
    title: "Lessons in Flute and Leaf",
    summary:
      "Under the Scripture Tower's eaves, Xiu Yin is teaching Yao Ling the flute. Yao Ling is mostly teaching the flute to grow leaves.",
    lines: [
      l("yaoling", "Why does it squeak when I play and sing when you play?", "Pouting"),
      l("xiuyin", "Y-your fingers. Here. *She moves Yao Ling's hand two holes down — and forgets to let go.*", "Flustered"),
      l("yaoling", "...Oh.", "Startled"),
      l("xiuyin", "That's — the — middle note. The fifth node of the lattice tune.", "Rambling"),
      l("yaoling", "Xiu Yin. You're holding my hand.", "Bright"),
      l("xiuyin", "*Very small.* It's a formation note.", "Scarlet"),
    ],
    choices: [
      {
        label: "Clear your throat in the doorway — then leave very quietly.",
        outcomeText:
          "The flute plays all evening. Badly, then well, then not at all for a long while. Yao Ling comes to breakfast with Xiu Yin's ribbon in her hair and a very smug little smile.",
        actorAff: 3,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Ask them for a duet at the next court banquet.",
        outcomeText:
          "They are terrible at it and enchanting anyway. Half the court sighs; Shen Lian wipes an eye and denies it.",
        actorAff: 2,
        actorAwe: 1,
        targetAff: 3,
        targetAwe: 1,
      },
      {
        label: "Tease Xiu Yin: 'That's not the fifth node.'",
        outcomeText:
          "Xiu Yin turns scarlet but doesn't let go. Yao Ling says the flute agrees with you.",
        actorAff: 3,
        targetAff: 2,
        targetTrust: 1,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 7 — Ashen Wastes
  // =====================================================================
  {
    id: "cs_rations_old_soldiers",
    actorId: "yanfeiyan",
    targetId: "tieshan",
    kind: "banter",
    minChapter: 7,
    title: "Rations for Two Old Soldiers",
    summary:
      "Yan Feiyan has set out two bowls of millet, measured to the grain. Tie Shan eats his slowly, as if the army might not come back with more.",
    lines: [
      l("yanfeiyan", "Half-ration. Like the winter at Broken Ford.", "Weary"),
      l("tieshan", "You gave me your half that winter.", "Grave"),
      l("yanfeiyan", "You were the wall. A wall needs eating. I was only the man who begged the court for grain thirty-one times.", "Bitter"),
      l("tieshan", "Thirty-two. I counted. *He pushes his bowl across.* Your turn.", "Steady"),
      l("yanfeiyan", "*Looks up at the Sovereign.* This sect has granaries. Do you know what that means to a man like me?", "Hoarse"),
    ],
    choices: [
      {
        label: "Throw open the granary and set a third bowl — a full one — for yourself.",
        outcomeText:
          "You eat with them, full rations, in silence. Then the stories come: Broken Ford, the court that starved them, the twelve hundred who lived.",
        actorTrust: 5,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "'It means you're my quartermaster. Starve no one.'",
        outcomeText:
          "Yan Feiyan stands, salutes with a millet spoon, and audits the Spirit Kitchen before nightfall. Tie Shan approves in silence.",
        actorAwe: 3,
        actorTrust: 3,
        targetAwe: 2,
      },
      {
        label: "'Which court official refused the thirty-two requests? I'd like his name.'",
        outcomeText:
          "The marshal tells you. Tie Shan, quietly, adds the man's address.",
        actorTrust: 3,
        targetTrust: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_two_crowns_corridor",
    actorId: "fengling",
    targetId: "lengshuang",
    kind: "jealousy",
    minChapter: 7,
    title: "Two Crowns, One Corridor",
    summary:
      "Queen Leng Shuang and War-Queen Feng Ling have met in the narrow corridor to your study. Neither will step aside. The frost and the smoke have reached the ceiling.",
    lines: [
      l("fengling", "Snow Queen. I hear you killed three uncles. I killed twelve banner-lords. Shall we compare?", "Mocking"),
      l("lengshuang", "Your banner-lords were mercenaries. My uncles were family. It is not a contest. It is a grief.", "Icy"),
      l("fengling", "Everything's a contest. That's why Heaven handed you a pretty swordsman for a consort and handed me a reincarnated war-god. They wanted us tamed.", "Scornful"),
      l("lengshuang", "*A pause.* ...Duan Lie, too?", "Surprised"),
      l("fengling", "Duan Lie. Heaven's matchmaking has no imagination. *A wolfish grin at the study door.* Neither of us said yes to them. We both came to knock on this one instead.", "Grinning"),
    ],
    choices: [
      {
        label: "'Then pass together. Neither of you kneels to Heaven's matchmaking — or to each other.'",
        outcomeText:
          "They pass shoulder to shoulder, which in a corridor this narrow is nearly an embrace. Neither will admit it was a truce.",
        actorTrust: 3,
        targetTrust: 3,
        actorJeal: -3,
        targetJeal: -3,
        righteous: 1,
      },
      {
        label: "Open the study door for Leng Shuang first.",
        outcomeText:
          "The Snow Queen inclines her head graciously. Feng Ling's smoke turns to sparks, and she starts plotting how to be first tomorrow.",
        actorAwe: 1,
        actorJeal: 4,
        targetAff: 5,
      },
      {
        label: "'Settle it in the arena. Winner sits at my right hand at the war council.'",
        outcomeText:
          "The arena's ice and ash take a week to clear. Feng Ling wins by a hair and is insufferable for the whole council.",
        actorAff: 4,
        actorAwe: 3,
        targetAwe: 3,
        targetJeal: 2,
        demon: 1,
      },
    ],
  },
  {
    id: "cs_blade_keeps_breaking",
    actorId: "duguxue",
    targetId: "yanming",
    kind: "banter",
    minChapter: 7,
    title: "The Blade That Keeps Breaking",
    summary:
      "In the Celestial Artifact Forge, Dugu Xue hands Yan Ming her sixth broken sword this week. Yan Ming takes it the way a mother takes a muddy child.",
    lines: [
      l("duguxue", "It broke.", "Flat"),
      l("yanming", "It broke because you cut a waterfall with it, Xue. I saw. The waterfall's still upset.", "Fond"),
      l("duguxue", "The waterfall lived. Nobody else in the blood trial did. A sword should be at least as strong as a waterfall.", "Distant"),
      l("yanming", "*The hammer pauses.* ...That's the first time you've mentioned the trial.", "Careful"),
      l("duguxue", "*Staring into the fire.* Make it stronger. I don't want to be the last one standing beside a broken thing again.", "Hollow"),
      l("yanming", "*Very gently.* Then stand beside me while I make it.", "Warm"),
    ],
    choices: [
      {
        label: "Work the forge bellows for Yan Ming.",
        outcomeText:
          "Three of you, one fire, all night. The seventh sword does not break. Dugu Xue falls asleep beside the anvil, and Yan Ming drapes her apron over her.",
        actorTrust: 4,
        targetAff: 3,
        targetTrust: 2,
      },
      {
        label: "Ask Dugu Xue what she wants — not the sword.",
        outcomeText:
          "She thinks so long the iron cools. 'Someone to spar with who won't die,' she says at last — and looks at you.",
        actorAff: 4,
        actorTrust: 3,
        targetAwe: 1,
      },
      {
        label: "'Quench it in Duan Lie's war-iron. Let the war-god's luck temper her blade.'",
        outcomeText:
          "Yan Ming hesitates; Dugu Xue does not. The blade drinks the stolen fortune and rings like a temple bell.",
        actorAwe: 4,
        targetAwe: 3,
        demon: 3,
      },
    ],
  },
  {
    id: "cs_duel_addict_sword_maniac",
    actorId: "qinshuang",
    targetId: "duguxue",
    kind: "spar",
    minChapter: 7,
    title: "The Duel-Addict Meets the Sword-Maniac",
    summary:
      "Qin Shuang has challenged Dugu Xue. Dugu Xue has accepted. Everyone else has left the arena, and two disciples are already writing their wills.",
    lines: [
      l("qinshuang", "First to yield! *Her sabre crackles.* Or first to fall, I'm not picky!", "Thrilled"),
      l("duguxue", "No one yields in my clan's duels.", "Flat"),
      l("qinshuang", "That's because your clan's all dead, isn't it? *Pause.* Wait. That was rude. Sorry. Still want to fight.", "Sheepish"),
      l("duguxue", "*Head tilts.* ...You apologised mid-challenge.", "Puzzled"),
      l("qinshuang", "Cloudpeak rules. We don't kill our sisters. The Sect Master is very boring about it.", "Cheerful"),
      l("duguxue", "*The faintest change in her face.* Sisters.", "Quiet"),
    ],
    choices: [
      {
        label: "Referee: 'First blood, then tea.'",
        outcomeText:
          "First blood is Qin Shuang's, by a hair, on Dugu Xue's sleeve. Dugu Xue drinks the tea. No one has ever asked her to before.",
        actorAff: 3,
        actorTrust: 2,
        targetAff: 3,
        righteous: 2,
      },
      {
        label: "'No rules. Show me what the Dugu trial made.'",
        outcomeText:
          "You stop it the instant it turns real. Qin Shuang is shaking and thrilled; Dugu Xue looks at you as if you'd handed her a gift.",
        actorAff: 2,
        actorAwe: 4,
        targetAwe: 3,
        demon: 2,
      },
      {
        label: "Take Qin Shuang's place.",
        outcomeText:
          "Dugu Xue fights you with something very like joy. Qin Shuang heckles you both with tremendous enthusiasm.",
        actorAff: 2,
        targetAwe: 5,
      },
    ],
  },
  {
    id: "cs_duet_lantern_roof",
    // After the dock quarrel they do not speak until Ming Yue's bond story reunites them.
    flag: "bond_mingyue_complete",
    actorId: "mingyue",
    targetId: "liuqing",
    kind: "crush",
    minChapter: 7,
    title: "Duet for the Lantern Roof",
    summary:
      "On the roof of the Crimson-Jade Pavilion, two figures sit beneath one lantern: Ming Yue with her pipa, Liu Qing with nothing in her hands for once.",
    lines: [
      l("mingyue", "Chu Tianming sent a letter. Peach-blossom paper. Whatever is left of his luck, it still thinks the Script made me for him.", "Wry"),
      l("liuqing", "*She reads it, then folds it into a very small square.* His handwriting is terrible.", "Cool"),
      l("mingyue", "You're jealous.", "Teasing"),
      l("liuqing", "I'm a broker. I know the value of things. *She sets the square in the lantern flame.* And I know what isn't for sale.", "Steady"),
      l("mingyue", "*One soft chord.* Say it plainly, Qing. Just once. No ledgers.", "Hopeful"),
      l("liuqing", "...You aren't. Not to him, not to Heaven. Not even to me. You're simply mine, if you'll have it.", "Tender"),
    ],
    choices: [
      {
        label: "Sit at the roof's far edge and keep watch while they talk.",
        outcomeText:
          "The song that follows has no name, and then there is no song at all. You keep the night quiet for them. When you climb down, the lantern is out and Liu Qing's ledger lies forgotten in the gutter — her outer robe beside it.",
        actorAff: 4,
        targetAff: 4,
        deepenInterRomance: true,
      },
      {
        label: "'Cloudpeak will witness it. Let the whole court hear the song.'",
        outcomeText:
          "The court gathers below. Ming Yue plays; Liu Qing never lets go of her sleeve. In your Fate Sight, the last pink stain the Script left on her thread washes out.",
        actorAff: 3,
        actorTrust: 2,
        targetAff: 3,
        targetTrust: 2,
        righteous: 1,
      },
      {
        label: "Gather the letter's ashes. His handwriting might still be useful.",
        outcomeText:
          "Neither woman objects. Liu Qing even tells you which of Chu Tianming's debts to call in first.",
        actorTrust: 3,
        targetAwe: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_enchantress_not_laughing",
    actorId: "waner",
    targetId: "qingxue",
    kind: "crush",
    minChapter: 7,
    title: "The Enchantress Is Not Laughing",
    summary:
      "Su Qingxue came back from the Ashen Wastes with a wound she hid from everyone. Ye Wan'er found it anyway, and is binding it in the moonlit pavilion with unusual care.",
    lines: [
      l("qingxue", "I can bind my own arm.", "Stiff"),
      l("waner", "You can. Badly, and then you'll call it frostbite. *She ties a careful knot.* Duan Lie's men?", "Quiet"),
      l("qingxue", "They said the Script had no place for an Azure Peak saintess in this war. They tried to give me an ending.", "Hollow"),
      l("waner", "*Her fingers stop.* ...I'm not laughing.", "Serious"),
      l("qingxue", "I noticed. It's worse than when you laugh.", "Unsettled"),
      l("waner", "It's not worse. It's honest. Don't get used to it. *Her thumb traces the inside of Qingxue's wrist, where no bandage is needed.*", "Soft"),
    ],
    choices: [
      {
        label: "Stay at the pavilion door and let them have this.",
        outcomeText:
          "Qingxue doesn't pull her arm away. The pavilion lamp is put out from inside. Their rivalry, the court notes next morning, has become very quiet and very close.",
        actorAff: 3,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Come in and kneel to check the wound yourself.",
        outcomeText:
          "Both women look up at you — then, very briefly, at each other, with the same expression. Neither of them can name it.",
        actorAff: 2,
        actorJeal: 2,
        targetAff: 4,
        targetJeal: 1,
      },
      {
        label: "'Who in Duan Lie's camp gave the order?'",
        outcomeText:
          "Wan'er answers before Qingxue can: a name, a tent, an hour. Her smile comes back, with an edge like a knife.",
        actorAwe: 3,
        targetTrust: 3,
        demon: 2,
      },
    ],
  },

  {
    id: "cs_war_gods_rejected_brides",
    actorId: "fengling",
    targetId: "duguxue",
    kind: "harem",
    minChapter: 7,
    title: "The War-God's Rejected Brides",
    summary:
      "Duan Lie, the reincarnated war-god, sent betrothal gifts to both War-Queen Feng Ling and Dugu Xue this morning — the same gifts, by the same courier. Both women have brought them to your arena.",
    lines: [
      l("fengling", "A war-axe with my name on it. Gilded. He thinks I'll carry his banner if the toy is shiny enough.", "Contemptuous"),
      l("duguxue", "A sword. *She holds it up; it is magnificent.* He wrote that the Script made me to stand at his side.", "Flat"),
      l("fengling", "And?", "Curious"),
      l("duguxue", "*She snaps it over her knee.* It was weaker than the waterfall.", "Flat"),
      l("fengling", "*Barks a laugh.* Ha! I like you, sword-girl. I melted mine into a chamber pot and sent it back with my compliments.", "Delighted"),
      l("duguxue", "*Her eyes go to the Sovereign.* I already know who I stand beside. Heaven can send its gifts elsewhere.", "Possessive"),
    ],
    choices: [
      {
        label: "'Send him one more gift, from me. A mirror.'",
        outcomeText:
          "Duan Lie receives polished bronze and a note: 'So you can watch yourself lose.' He smashes it, and his luck cracks with it. The two women frame the courier's terrified receipt.",
        actorAff: 3,
        targetAff: 3,
        demon: 2,
      },
      {
        label: "Take the broken sword: 'The Forge will make you something worthy, Xue.'",
        outcomeText:
          "Dugu Xue goes very still at the sound of her name in your mouth. Feng Ling notices, and demands a gift of her own by dinner.",
        actorJeal: 3,
        targetAff: 5,
      },
      {
        label: "'Two queens of the battlefield. Lead my vanguard together when we march on him.'",
        outcomeText:
          "They size each other up like rival wolves, then clasp hands so hard both wrists bruise. Duan Lie's scouts report them already drilling.",
        actorTrust: 3,
        actorAwe: 2,
        targetTrust: 3,
        targetAwe: 2,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 8 — Velvet Abyss
  // =====================================================================
  {
    id: "cs_fox_cant_scare_ghost",
    actorId: "meiying",
    targetId: "shuyao",
    kind: "crush",
    minChapter: 8,
    title: "The Fox Who Couldn't Scare a Ghost",
    summary:
      "Mei Ying has spent the evening casting illusions at Shu Yao — fox-fire, falling petals, a phantom dragon. Shu Yao has not looked up from her lantern once.",
    lines: [
      l("meiying", "That was a nine-headed serpent, ghost. Nine heads. Most people scream.", "Indignant"),
      l("shuyao", "I've been dead four hundred years. The serpent will have to try harder.", "Mild"),
      l("meiying", "Nine centuries of illusion, and you yawn at me. Do you know how insulting that is to a fox?", "Offended"),
      l("shuyao", "*Finally looks up.* The petals were nice.", "Thoughtful"),
      l("meiying", "*All nine tails fluff at once.* The petals were an afterthought.", "Flustered"),
      l("shuyao", "Then do the afterthought again.", "Faint Smile"),
    ],
    choices: [
      {
        label: "Watch from the shadows as the petals fall again.",
        outcomeText:
          "Mei Ying lets them fall for an hour, softer each time. Shu Yao's lantern burns a shade warmer.",
        actorAff: 3,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "'You're out of practice, Mei Ying. Try making her laugh instead.'",
        outcomeText:
          "Mei Ying turns herself into a very small, very offended fox. Shu Yao laughs — wind chimes in an empty house — and the fox spends the night in her lap.",
        actorAff: 2,
        targetAff: 4,
      },
      {
        label: "Ask Shu Yao what does frighten her.",
        outcomeText:
          "'Being forgotten,' she says. Every one of Mei Ying's illusions goes out at once.",
        actorTrust: 2,
        targetTrust: 4,
        targetAff: 1,
      },
    ],
  },
  {
    id: "cs_courtiers_smile",
    actorId: "meiying",
    targetId: "yemo",
    kind: "scheme",
    minChapter: 8,
    title: "The Courtier's Smile",
    summary:
      "Empress Ye Mo reclines on a borrowed throne in your Inner Pavilion. Mei Ying kneels before her, smiling. Both smiles have teeth.",
    lines: [
      l("yemo", "Little fox. Three hundred years at my court, and you never once mentioned that Cardinal Yin was raising a boy in the eastern wing.", "Languid"),
      l("meiying", "Your Majesty never asked. Your Majesty was busy being magnificent.", "Sweet"),
      l("yemo", "Ye Xuan nearly took my throne. Demon-blooded and Heaven-blessed. *She inspects a nail.* Did your clan's last scion want him to?", "Dangerous"),
      l("meiying", "Your fox wanted to see which of you the Script would let win. *She rises.* Then the Sovereign came, and the Script stopped being interesting.", "Bold"),
      l("yemo", "*A long, slow look at the Sovereign, as if pricing a throne.* Hm. On that, fox, we agree. Though I saw him first in my Abyss. Remember that when you sneak into his chambers.", "Possessive"),
    ],
    choices: [
      {
        label: "'The past belongs to Cardinal Yin. Both of you serve Cloudpeak now — or neither does.'",
        outcomeText:
          "Two ancient women, briefly united in offence that you dared — and briefly united in liking it.",
        actorTrust: 3,
        actorAwe: 3,
        targetTrust: 3,
        targetAwe: 3,
      },
      {
        label: "Side with the Empress: 'Mei Ying. You owe her an answer.'",
        outcomeText:
          "Mei Ying gives it: three of Ye Mo's courtiers who dined with Cardinal Yin. Ye Mo rewards her with a smile that is almost real.",
        actorTrust: 2,
        actorJeal: 2,
        targetAff: 4,
        targetTrust: 2,
      },
      {
        label: "'Let the fox keep her secrets. Secrets are what make her useful.'",
        outcomeText:
          "Mei Ying blows you a kiss. Ye Mo laughs low, as if she has found a successor to Cardinal Yin worth watching.",
        actorAff: 5,
        targetAwe: 2,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_empress_remembers_wedding",
    actorId: "yemo",
    targetId: "shuyao",
    kind: "tea",
    minChapter: 8,
    title: "The Empress Remembers a Wedding",
    summary:
      "Empress Ye Mo has come to Shu Yao's lantern-lit room with a cup of grave-moss tea and something unusual on her face: hesitation.",
    lines: [
      l("yemo", "Four hundred years ago a bride drowned on her wedding night, and no underworld would take her. She drifted into my Abyss with her lantern still lit.", "Soft"),
      l("shuyao", "And you let her stay.", "Quiet"),
      l("yemo", "I was curious what a ghost would do with eternity. You lit lanterns for the dead no one mourned. For four centuries.", "Distant"),
      l("shuyao", "You never said thank you.", "Plain"),
      l("yemo", "*She sets the cup down.* Empresses don't. *A long pause.* Thank you.", "Halting"),
      l("shuyao", "...You're getting soft in this sect, Majesty.", "Faint Smile"),
    ],
    choices: [
      {
        label: "Light a lantern for Shu Yao's own name.",
        outcomeText:
          "Shu Yao stares at it as though no one has ever done such a thing. Ye Mo looks away, very regally, and says nothing at all.",
        actorAwe: 1,
        targetAff: 5,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "Tease the Empress: 'Soft suits you, Majesty.'",
        outcomeText:
          "Ye Mo threatens to have you flayed, in a tone suggesting she'd count it as a date. Shu Yao hides a smile behind her lantern.",
        actorAff: 4,
        targetAff: 2,
      },
      {
        label: "Ask who drowned her.",
        outcomeText:
          "Shu Yao doesn't know. Ye Mo does, and always has. The groom's family still keeps a shrine; the Empress gives you its location.",
        actorTrust: 3,
        targetTrust: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_demonesses_hot_spring",
    actorId: "chilian",
    targetId: "meiying",
    kind: "harem",
    minChapter: 8,
    title: "Demonesses at the Hot Spring",
    summary:
      "Chi Lian has invited Mei Ying to her hot spring. Within a quarter hour they have disagreed about everything except you.",
    lines: [
      l("chilian", "Three hundred years I ruled the Gorge, fox. Chu Tianming was 'destined' to tame me. I put him in a mud pool.", "Lazy"),
      l("meiying", "Four hundred years at the Velvet Court. Ye Xuan was destined to free me. I put him in a dream where he was a duck.", "Smug"),
      l("chilian", "*Laughs; the steam swirls.* A duck.", "Delighted"),
      l("meiying", "For three days. He still quacks at fountains.", "Innocent"),
      l("chilian", "*A slow glance at the Sovereign on the stones.* And this one? Destined to be our villain, apparently. Which of us tames him first — and which waits her turn behind the screen?", "Sly"),
      l("meiying", "Neither, sister. He tames us, and we let him think it was his idea. *She flicks water at him, then drifts closer.* That's the fun.", "Playful"),
    ],
    choices: [
      {
        label: "Sit at the spring's edge: 'Try.'",
        outcomeText:
          "The rest of the evening is a contest of nerve you cannot lose and are not allowed to win: they flick water, drift close, and drift away again, and at the second bell both demonesses claim victory and leave you alone with a cooling spring.",
        actorAff: 4,
        targetAff: 4,
        actorJeal: 2,
        targetJeal: 2,
      },
      {
        label: "'Sisters, then. Tell each other how you beat your heroes.'",
        outcomeText:
          "Comparing notes takes until dawn. The Gorge and the Velvet Abyss will never be strangers again.",
        actorTrust: 3,
        targetTrust: 3,
        actorJeal: -2,
        targetJeal: -2,
      },
      {
        label: "Ask how one turns a Son of Destiny into a duck.",
        outcomeText:
          "Mei Ying teaches you — the illusion, not the transformation, she clarifies. Chi Lian demands a demonstration.",
        actorAwe: 3,
        targetAff: 1,
        targetAwe: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_professional_courtesy",
    actorId: "yanluo",
    targetId: "huaqian",
    kind: "banter",
    minChapter: 8,
    title: "Professional Courtesy",
    summary:
      "The Abyssal executioner and the Blood-Lotus assassin share a bench in the Shadow Intelligence Hall, sharpening blades in mutually respectful silence.",
    lines: [
      l("yanluo", "You hone against the grain.", "Grave"),
      l("huaqian", "So it catches. Quick is kind.", "Flat"),
      l("yanluo", "Three hundred years I took heads for the Empress. Never one that did not deserve it, by the law of the Abyss.", "Solemn"),
      l("huaqian", "I took them for whoever paid. Until him. *A nod at the Sovereign.* He was the first one not worth killing.", "Dry"),
      l("yanluo", "*Inspects her edge.* High praise, in our trade.", "Approving"),
      l("huaqian", "It wasn't praise. He's more dangerous alive. I wanted to see why.", "Watchful"),
    ],
    choices: [
      {
        label: "'And now that you've seen?'",
        outcomeText:
          "Hua Qian considers. 'Still looking,' she says, and Yan Luo makes a sound that, in a less grim man, might be a laugh.",
        actorTrust: 2,
        targetAff: 4,
        targetTrust: 2,
      },
      {
        label: "Commission them together: one list, two blades.",
        outcomeText:
          "Yan Luo asks only whether the names deserve it. You tell him. He nods. Hua Qian asks only when.",
        actorAwe: 3,
        targetAwe: 3,
        demon: 3,
      },
      {
        label: "'From today, Cloudpeak judges first. Neither of you strikes without a trial.'",
        outcomeText:
          "Yan Luo approves — law is his religion. Hua Qian takes longer, then agrees, as if setting down something heavy.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 3,
      },
    ],
  },
  {
    id: "cs_three_hundred_springs",
    actorId: "xiuyin",
    targetId: "yaoling",
    kind: "crush",
    minChapter: 8,
    title: "Three Hundred Springs",
    summary:
      "Yao Ling is wilting — literally. The lingzhi she was born from has seen three hundred springs, and the season has turned. Xiu Yin has drawn a formation around her bed with shaking hands.",
    lines: [
      l("yaoling", "It's only a winter thing. Herb spirits get sleepy. I'll be green again by spring. Probably.", "Drowsy"),
      l("xiuyin", "Probably isn't a number.", "Trembling"),
      l("yaoling", "You and your numbers. *A weak laugh.* What's the formation?", "Faint"),
      l("xiuyin", "A spring. A small one. Nine nodes. Each node is a day I'll spend beside you, and it repeats.", "Quiet"),
      l("yaoling", "*Her eyes open.* ...That's not a formation. That's a promise.", "Moved"),
      l("xiuyin", "Formations are only promises written in stone. *Not stammering at all.* I'm not letting the season have you.", "Resolute"),
    ],
    choices: [
      {
        label: "Pour your own qi into the ninth node.",
        outcomeText:
          "The formation catches. By morning there is a green shoot on Yao Ling's hairpin, and Xiu Yin is asleep at her bedside, still holding her hand.",
        actorAff: 3,
        targetAff: 4,
        targetTrust: 3,
        righteous: 2,
        deepenInterRomance: true,
      },
      {
        label: "Send to the Alchemy Hall, and to the Sanctuary springs.",
        outcomeText:
          "The Alchemy Hall sends up an elixir nobody will name, with a note that scolds everyone. Before dawn a courier brings a jar of spring water from the Sanctuary and one line in Xuan Ji's hand: 'Hold her other hand too, child.' Xiu Yin does.",
        actorTrust: 3,
        targetTrust: 3,
        targetAff: 2,
      },
      {
        label: "Send for Mu Qingyang's heaven-sent cauldron, wherever it sits now.",
        outcomeText:
          "It comes before dawn with whatever is left of Heaven's favour still humming in the bronze, and for one night it sings a hero's song for an herb spirit instead. Yao Ling wakes laughing; Xiu Yin cries and won't admit it.",
        actorAff: 4,
        targetAff: 3,
        demon: 2,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 9 — Upper Citadel
  // =====================================================================
  {
    id: "cs_lantern_foxfire",
    actorId: "shuyao",
    targetId: "meiying",
    kind: "crush",
    minChapter: 9,
    title: "Lantern-Light, Fox-Fire",
    summary:
      "Shu Yao has hung a second lantern beside her own — a fox-red one. Mei Ying has pretended not to notice for three days running.",
    lines: [
      l("meiying", "That lantern. Wrong colour for a ghost.", "Casual"),
      l("shuyao", "It isn't for a ghost.", "Calm"),
      l("meiying", "Ghost lanterns are for the dead with no one to mourn them.", "Deflecting"),
      l("shuyao", "And for the living who'll be very hard to mourn. Nine hundred years of tricks. Somebody should keep a light on for you.", "Gentle"),
      l("meiying", "*Her tails go very still.* ...No one's kept a light for me since the clan burned.", "Unguarded"),
      l("shuyao", "Then I'm the first. *A small pause.* Don't make me the last.", "Earnest"),
    ],
    choices: [
      {
        label: "Hang a third lantern — a plain one — for the Sovereign who guards them both.",
        outcomeText:
          "Shu Yao smiles, a rare thing. Mei Ying kisses her — not on the cheek — in front of you, then claims it was an illusion. It was not.",
        actorAff: 3,
        actorTrust: 2,
        targetAff: 3,
        deepenInterRomance: true,
      },
      {
        label: "Tease Mei Ying: 'Speechless? The great illusionist?'",
        outcomeText:
          "Mei Ying turns your hair fox-red for a day. Shu Yao says it suits you. Neither of them can stop smiling.",
        actorAff: 2,
        targetAff: 3,
      },
      {
        label: "Ask Mei Ying about the night her clan burned.",
        outcomeText:
          "She tells it — all of it, no illusion. Shu Yao listens without a word and keeps both lanterns lit until dawn.",
        actorAff: 2,
        targetTrust: 4,
        targetAff: 2,
      },
    ],
  },
  {
    id: "cs_concubine_walked_out",
    actorId: "huaqing",
    targetId: "qingcheng",
    kind: "jealousy",
    minChapter: 9,
    title: "The Concubine Who Walked Out",
    summary:
      "Empress Hua Qing has come down from the Upper Heavens for a council. Gu Qingcheng serves the tea. Neither has said a word, and the cups have gone cold twice.",
    lines: [
      l("huaqing", "Concubine-designate Gu. You left the Upper Court without leave, and with my cipher ledgers.", "Glacial"),
      l("qingcheng", "With Patriarch Cang's cipher ledgers, Your Majesty. Yours were never that interesting.", "Polished"),
      l("huaqing", "You were my gift to the Patriarch. Do you know what it cost me to explain your absence?", "Cold"),
      l("qingcheng", "Less than it would have cost me to stay. I read what the ledgers say about you, too. You were marked for Correction three centuries ago, and never knew.", "Quiet"),
      l("huaqing", "*The teacup frosts over in her hand.* ...Show me.", "Shaken"),
    ],
    choices: [
      {
        label: "Nod to Qingcheng: show her.",
        outcomeText:
          "Hua Qing reads her own name in Patriarch Cang's hand. When she looks up, the old enmity is still there — but now it has a common enemy.",
        actorTrust: 5,
        actorAwe: 2,
        targetTrust: 3,
        righteous: 1,
      },
      {
        label: "'The ledgers are Cloudpeak's now. Majesty, what will you trade for that page?'",
        outcomeText:
          "The Empress of the Upper Heavens bargains with a once-ruined sect for her own fate. Qingcheng enjoys it far too much.",
        actorAwe: 4,
        targetAff: 4,
        demon: 2,
      },
      {
        label: "Pour fresh tea yourself: 'Old debts. New table.'",
        outcomeText:
          "They drink. They do not reconcile. But for an hour they talk, as two women Patriarch Cang betrayed.",
        actorTrust: 2,
        targetTrust: 2,
        actorJeal: -3,
        targetJeal: -3,
      },
    ],
  },
  {
    id: "cs_purest_blade_kneels",
    actorId: "shenyi",
    targetId: "huaqing",
    kind: "banter",
    minChapter: 9,
    title: "The Purest Blade Kneels Elsewhere",
    summary:
      "Shen Yi kneels before Empress Hua Qing to report — and realises, halfway through, that she has been listing the Sovereign's virtues rather than his weaknesses.",
    lines: [
      l("shenyi", "—and he releases the luck he takes, Majesty. I have seen it. He gave Fang Yi's fortune back to the Metropolis orphanage—", "Earnest"),
      l("huaqing", "Shen Yi. I sent you to assess him.", "Dry"),
      l("shenyi", "Yes, Majesty. I am assessing.", "Dutiful"),
      l("huaqing", "You are blushing.", "Observant"),
      l("shenyi", "*Her hand finds her sword-hilt, as if it might help.* The Nine-Heavens art requires a warm meridian, Majesty.", "Flustered"),
      l("huaqing", "The Script arranged for Jiang Wuya to be your husband. I never liked him. *A thin, ancient smile.* Do continue your assessment, child.", "Amused"),
    ],
    choices: [
      {
        label: "Kneel beside Shen Yi and report on yourself — weaknesses included.",
        outcomeText:
          "The Empress listens closely to every flaw. Shen Yi is mortified, then very proud of you.",
        actorAff: 3,
        actorTrust: 3,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "'Majesty, your blade is wasted on the Tribunal. Let her stay.'",
        outcomeText:
          "Hua Qing does not answer. Nor does she recall Shen Yi. Shen Yi understands, and bows to you a fraction lower than before.",
        actorAff: 5,
        targetAwe: 2,
      },
      {
        label: "Ask the Empress why she never liked Jiang Wuya.",
        outcomeText:
          "'Because Cang dotes on him,' she says, 'and Cang has never doted on anything he did not mean to eat.' Shen Yi goes pale.",
        actorTrust: 2,
        actorAwe: 2,
        targetTrust: 4,
      },
    ],
  },
  {
    id: "cs_two_empresses_teapot",
    actorId: "yemo",
    targetId: "huaqing",
    kind: "jealousy",
    minChapter: 9,
    title: "Two Empresses, One Teapot",
    summary:
      "The Empress of the Velvet Abyss and the Empress of the Upper Heavens arrived at your tea pavilion at the same hour. There is one seat of honour. Both are sitting in it.",
    lines: [
      l("yemo", "Three thousand years and still wearing the Tribunal's jade, Hua Qing? It must be heavy.", "Silken"),
      l("huaqing", "Twelve hundred years and still wearing that much silk, Ye Mo? It must be drafty.", "Glacial"),
      l("yemo", "Your Cardinal Yin tried to give my throne to a boy.", "Pointed"),
      l("huaqing", "He is Cang's Cardinal, not mine. Cang tries to give everything to boys. It is his only theology.", "Contemptuous"),
      l("yemo", "*A pause. Then, grudgingly, she pours for Hua Qing.* ...We should have spoken centuries ago.", "Grudging"),
      l("huaqing", "We were busy being the Script's obstacles. *She accepts the cup.*", "Weary"),
    ],
    choices: [
      {
        label: "Bring a second seat of honour, exactly the same height.",
        outcomeText:
          "They both notice the measuring. They both approve. An alliance of empresses is born over oolong.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 1,
      },
      {
        label: "Sit in the seat of honour yourself, between them.",
        outcomeText:
          "Two empresses stare at you. Then, slowly, both smile — the smile of women who have finally met someone worth the trouble.",
        actorAff: 2,
        actorAwe: 4,
        targetAff: 2,
        targetAwe: 4,
        demon: 1,
      },
      {
        label: "Let them compete: 'Whoever brings me Cardinal Yin first.'",
        outcomeText:
          "Ye Mo dispatches assassins before her tea cools. Hua Qing issues a decree. Somewhere, Cardinal Yin sneezes.",
        actorAff: 3,
        targetAff: 3,
        actorJeal: 3,
        targetJeal: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_marshal_first_brother",
    actorId: "luchen",
    targetId: "lingxiao",
    kind: "spar",
    minChapter: 9,
    title: "The Marshal and the First Brother",
    summary:
      "Ling Xiao, newly defected from the Tribunal, is sparring with Lu Chen. The young swordsman is losing — and asking a question between every blow.",
    lines: [
      l("luchen", "Did you really command ten thousand in the Upper Citadel? Did you meet the Patriarch? Is the Saint-Son as strong as they say?", "Eager"),
      l("lingxiao", "Yes. Yes. Stronger. Guard your left.", "Measured"),
      l("luchen", "*Guards his left. Is struck on the right.* —Then why did you leave?", "Winded"),
      l("lingxiao", "Jiang Wuya ordered my men to burn a village the Script said would raise a villain. *He lowers his blade.* There was no villain. There were farmers.", "Grim"),
      l("luchen", "...Big Brother would never give that order. Never.", "Fierce"),
      l("lingxiao", "I know. That's why I'm here.", "Resolute"),
    ],
    choices: [
      {
        label: "Join them: 'Then let's make sure Lu Chen never has to choose as you did.'",
        outcomeText:
          "From that day Ling Xiao trains Lu Chen like a future general. Lu Chen starts guarding his right.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 3,
      },
      {
        label: "Ask Ling Xiao for the Saint-Son's weaknesses.",
        outcomeText:
          "He gives them precisely, as a marshal gives an enemy's order of battle. Lu Chen writes them on his sleeve.",
        actorAwe: 2,
        targetAwe: 3,
        targetTrust: 2,
        demon: 1,
      },
      {
        label: "Tell Lu Chen: 'Never say never about me. Say, “I'll stop him if he does.”'",
        outcomeText:
          "Lu Chen takes it more seriously than you expected. So does Ling Xiao, who regards you with fresh, wary respect.",
        actorTrust: 3,
        actorAwe: 3,
        targetAwe: 3,
      },
    ],
  },
  {
    id: "cs_chronicle_constellation",
    actorId: "qingmo",
    targetId: "moqing",
    kind: "banter",
    minChapter: 9,
    title: "Chronicle and Constellation",
    summary:
      "Qing Mo is writing down everything Mo Qing says. Mo Qing, blindfolded, is predicting what she will write before she writes it.",
    lines: [
      l("moqing", "Next you'll write, 'The oracle was insufferable.'", "Serene"),
      l("qingmo", "*Her brush hovers.* I was going to write 'tiresome'.", "Tart"),
      l("moqing", "Then you'll cross it out and write 'insufferable'.", "Serene"),
      l("qingmo", "*Crosses it out. Writes 'insufferable'.* Six hundred years I chronicled the Upper Court, and every page bent toward the Script. My ink binds history, Mo Qing. Whose history?", "Troubled"),
      l("moqing", "Seven hundred years of stars, and the Sovereign is in none of them.", "Wondering"),
      l("qingmo", "*She looks up at the Sovereign, brush trembling.* Then I'll be the first to write him in.", "Determined"),
    ],
    choices: [
      {
        label: "'Write me as I am. Not as Heaven wants it — nor as I would.'",
        outcomeText:
          "Qing Mo begins a new chronicle that night. Its first line is unflattering and accurate, and Mo Qing says it is exactly what the stars would write if they could see you.",
        actorTrust: 4,
        targetTrust: 3,
        righteous: 2,
      },
      {
        label: "'Write me as the hero. Let history do the rest.'",
        outcomeText:
          "Qing Mo hesitates — then her brush moves, and the ink glows faintly gold. Mo Qing turns his blindfolded face toward you, troubled and fascinated.",
        actorAwe: 4,
        targetAwe: 4,
        demon: 2,
      },
      {
        label: "Ask Mo Qing what the stars do show.",
        outcomeText:
          "'A young woman in the Starfall Court,' he says, 'reading the same Script you read. Hating it as you do.' Qing Mo stops writing.",
        actorAwe: 3,
        targetAwe: 2,
        targetTrust: 3,
      },
    ],
  },

  {
    id: "cs_who_guards_his_door",
    actorId: "waner",
    targetId: "shenyi",
    kind: "harem",
    minChapter: 9,
    title: "Who Guards the Sovereign's Door",
    summary:
      "Shen Yi has volunteered for night guard outside the Sovereign's chambers. Ye Wan'er has arrived at the same door in a robe not designed for guarding anything.",
    lines: [
      l("shenyi", "Halt. The Sovereign is meditating. No one passes.", "Dutiful"),
      l("waner", "Meditating. *Delighted.* Oh, you sweet blade. He's reading Patriarch Cang's private letters and deciding which to forge. And afterwards he'll want company.", "Amused"),
      l("shenyi", "He would never forge— *Pause.* Company?", "Confused"),
      l("waner", "Company. Warm. Talkative, or not. *She leans on the doorframe.* You could come in too, Sword Fairy. You'd learn more about him in one night than in a year of guarding his door.", "Purring"),
      l("shenyi", "*Scarlet to the ears, sword half-raised.* The Nine-Heavens art forbids— it does not specifically forbid— Lady Ye, step back!", "Flustered"),
      l("waner", "Ah, she checked the rules. That's how it starts.", "Wicked"),
    ],
    choices: [
      {
        label: "Open the door: 'Both of you, in. Tea. Only tea, Wan'er.'",
        outcomeText:
          "It is, mostly, only tea. Shen Yi sits bolt upright the whole time; Wan'er sits far too close. By dawn the sword fairy has laughed twice, and Wan'er has stopped calling her 'blade'.",
        actorAff: 3,
        targetAff: 4,
        actorJeal: -2,
      },
      {
        label: "'Shen Yi has the door tonight, Wan'er. Try again tomorrow.'",
        outcomeText:
          "Shen Yi stands a little taller, glowing at the trust. Wan'er blows her a kiss, says 'Tomorrow, then,' and is — appallingly — back at the same hour.",
        actorJeal: 3,
        targetAff: 2,
        targetTrust: 4,
        righteous: 1,
      },
      {
        label: "Invite Wan'er in alone, and leave the door ajar.",
        outcomeText:
          "Shen Yi stands guard all night beside a door not quite closed, beside laughter she pretends not to hear. Her shift ends with a very complicated expression.",
        actorAff: 5,
        targetAwe: 2,
        targetJeal: 4,
        demon: 1,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 10 — Starfall Court
  // =====================================================================
  {
    id: "cs_nine_tails_one_bride",
    actorId: "meiying",
    targetId: "shuyao",
    kind: "crush",
    minChapter: 10,
    title: "Nine Tails, One Bride",
    summary:
      "Mei Ying is wearing her true form in your sect for the first time: nine silver tails, very old eyes. She has brought a ghost bride a veil.",
    lines: [
      l("meiying", "Your first wedding ended in a river. Bad omen. I thought you might like a second, with better plumbing.", "Nervous"),
      l("shuyao", "*Stares at the veil.* Fox. Is this a trick?", "Wary"),
      l("meiying", "Nine hundred years, and I've never asked anyone anything without a trick behind it. *Her tails curl around her.* This one hasn't got one. That's the trick.", "Bare"),
      l("shuyao", "I'm dead.", "Soft"),
      l("meiying", "And I'm terribly old. We'll both be very bad at it. *She holds out the veil.* Say yes before I turn it into a duck.", "Pleading"),
      l("shuyao", "*Takes it.* ...Yes. Keep the lantern lit.", "Radiant"),
    ],
    choices: [
      {
        label: "Offer to officiate.",
        outcomeText:
          "Under two lanterns, red and pale, in the Crimson-Jade Pavilion, a fox and a ghost are bound. Empress Ye Mo attends and absolutely does not cry. The wedding night is lit by one lantern and disturbed by no one.",
        actorAff: 4,
        actorTrust: 3,
        targetAff: 4,
        targetTrust: 3,
        deepenInterRomance: true,
      },
      {
        label: "Lift the veil, playfully, to check for illusions.",
        outcomeText:
          "There are none. Mei Ying swats you with three tails; Shu Yao laughs so hard her lantern flickers.",
        actorAff: 3,
        targetAff: 3,
      },
      {
        label: "Bow out — and, with Fate Sight, cut their old threads to Ye Xuan.",
        outcomeText:
          "The red threads that tied them to the Velvet Abyss's hero snap and fall like spent fuses. The thread between them is a colour the Script has no word for.",
        actorTrust: 3,
        targetTrust: 3,
        righteous: 3,
      },
    ],
  },
  {
    id: "cs_ink_against_starlight",
    actorId: "xinglan",
    targetId: "qingmo",
    kind: "tea",
    minChapter: 10,
    title: "Ink Against Starlight",
    summary:
      "Saintess Xing Lan and Qing Mo sit over a single scroll. One reads the Script; the other writes history. They are discovering they have been editing each other for centuries.",
    lines: [
      l("xinglan", "Your chronicle of the Siege of Lan Pass. Page forty. You wrote that the defenders broke. They didn't. The Script wanted them to, so you wrote it.", "Weary"),
      l("qingmo", "My ink binds what is written. If I had written that they held—", "Defensive"),
      l("xinglan", "They would have held. *She taps the page.* You could have saved them. You didn't know. Neither did I, until I was nine and the stars began to talk.", "Bitter"),
      l("qingmo", "...Five hundred years you've been reading what I write before I write it.", "Stricken"),
      l("xinglan", "And hating every word. Not yours. His. *Her eyes go up, past the roof, past the sky.*", "Cold"),
    ],
    choices: [
      {
        label: "'Then write together. The Script's chronicler and its Daughter — against it.'",
        outcomeText:
          "Qing Mo takes up her brush; Xing Lan dictates. Page forty is rewritten, and somewhere in the Nine Provinces an old stone at Lan Pass cracks and now reads: They held.",
        actorTrust: 4,
        actorAwe: 2,
        targetTrust: 4,
        righteous: 3,
      },
      {
        label: "Comfort Qing Mo: 'You didn't know. Now you do.'",
        outcomeText:
          "Qing Mo's hands stop shaking. Xing Lan watches you comfort someone else — and doesn't look away.",
        actorAff: 2,
        targetAff: 4,
        targetTrust: 2,
      },
      {
        label: "Ask Xing Lan who 'he' is.",
        outcomeText:
          "'The Scribe,' she says. 'Of Ten Thousand Fates.' She says it as one names a jailer. Qing Mo's brush slips and leaves a black streak across the page.",
        actorAwe: 3,
        actorTrust: 3,
        targetAwe: 3,
      },
    ],
  },
  {
    id: "cs_blind_man_saw_first",
    actorId: "moqing",
    targetId: "xinglan",
    kind: "banter",
    minChapter: 10,
    title: "The Blind Man Who Saw Her First",
    summary:
      "Mo Qing found Xing Lan as a child beneath the Starfall Court, before she knew what she was. Now he is old, she is not, and they are bickering about it.",
    lines: [
      l("xinglan", "You still wear the blindfold.", "Arch"),
      l("moqing", "You still think I wear it to stop seeing. I wear it so the stars stop looking at me.", "Gentle"),
      l("xinglan", "You told me when I was nine that Heaven loved me best. You didn't tell me what that meant.", "Accusing"),
      l("moqing", "Would you have believed a blind beggar who said Heaven's love is a leash?", "Rueful"),
      l("xinglan", "*Pause.* No. I'd have bitten him.", "Wry"),
      l("moqing", "You did bite him. *He touches his wrist.* Five hundred years. The mark's still there.", "Fond"),
    ],
    choices: [
      {
        label: "'She's off the leash now. So are you.'",
        outcomeText:
          "Xing Lan's eyes turn to you, and something old and tired in them rests, briefly. Mo Qing smiles behind his blindfold.",
        actorTrust: 4,
        targetTrust: 4,
        righteous: 2,
      },
      {
        label: "Ask Mo Qing to take off the blindfold, just once.",
        outcomeText:
          "He does. His eyes are full of stars. He looks at you a long while and says only, 'Ah. So that's what you look like.'",
        actorAwe: 4,
        actorTrust: 2,
        targetAwe: 2,
      },
      {
        label: "Ask Xing Lan what Heaven's Daughter would steal from Heaven, if she could.",
        outcomeText:
          "'The pen,' she says, without hesitation. Mo Qing sighs like a man who has heard this argument for five centuries.",
        actorAwe: 1,
        targetAff: 3,
        targetAwe: 3,
        demon: 2,
      },
    ],
  },
  {
    id: "cs_daughter_and_anchor",
    // Her thread is grey only once Lin Yue's bond story has broken the anchor.
    flag: "linyue_anchor_broken",
    actorId: "xinglan",
    targetId: "linyue",
    kind: "banter",
    minChapter: 10,
    title: "The Daughter of Destiny and the Luck Anchor",
    summary:
      "Xing Lan has stopped Lin Yue in the herb gardens and is reading her — not her face. Her thread.",
    lines: [
      l("xinglan", "Your thread used to be black. Marked for Correction. Heaven needed you to die so your brother could weep his way to greatness.", "Clinical"),
      l("linyue", "*Very still.* I know. The Sect Master told me.", "Calm"),
      l("xinglan", "It's grey now. Ordinary. Do you understand what that costs? How few people in ten thousand years have been made ordinary?", "Intent"),
      l("linyue", "It cost him. He coughed blood for a month.", "Quiet"),
      l("xinglan", "*Pause.* ...You're not afraid of me. Heaven's chosen. Most people kneel.", "Puzzled"),
      l("linyue", "I was Heaven's chosen too. Just for the other part. *She holds out a basket.* Would you like a loquat?", "Gentle"),
    ],
    choices: [
      {
        label: "Watch Xing Lan take the loquat.",
        outcomeText:
          "She does. She eats it slowly, like someone who has forgotten what ordinary things taste like. Lin Yue picks her another.",
        actorTrust: 3,
        targetAff: 3,
        righteous: 2,
      },
      {
        label: "'Saintess, what colour is your own thread?'",
        outcomeText:
          "'Gold,' Xing Lan says. 'The brightest of this era. The heaviest.' Lin Yue takes her hand without asking.",
        actorTrust: 5,
        targetTrust: 2,
      },
      {
        label: "Tell Lin Yue the month of blood was worth it.",
        outcomeText:
          "Lin Yue's eyes fill. Xing Lan looks between the two of you, recalculating something she once read about you.",
        actorAwe: 3,
        targetAff: 5,
      },
    ],
  },

  // =====================================================================
  // CHAPTER 11 — Crimson Eclipse
  // =====================================================================
  {
    id: "cs_three_hundred_years_silence",
    actorId: "chilian",
    targetId: "chiyue",
    kind: "jealousy",
    minChapter: 11,
    title: "Three Hundred Years of Silence",
    summary:
      "Matriarch Chi Yue, who tore the sky thirty thousand years ago, has finally come to see her granddaughter. Chi Lian has made the hot spring boil.",
    lines: [
      l("chiyue", "Little ember. You've grown. Last I saw you, you fit in a teacup.", "Fond"),
      l("chilian", "You walked into the sky before I was born, and you never looked back. Not once in three hundred years.", "Seething"),
      l("chiyue", "Heaven was hunting our line. I tore a hole in its face and drew every eye to it, so nobody would remember a little demoness in a gorge.", "Calm"),
      l("chilian", "*The water hisses.* You could have told me.", "Raw"),
      l("chiyue", "Then it wouldn't have worked, child. *She steps into the boiling spring as if it were bathwater.* I'm telling you now. Late. As grandmothers are.", "Gentle"),
      l("chilian", "...It's too hot for you.", "Wavering"),
    ],
    choices: [
      {
        label: "Step into the spring between them.",
        outcomeText:
          "It is far too hot. You stay anyway. Chi Lian lets the water cool slowly, for your sake — and then, without admitting it, for her grandmother's.",
        actorAff: 4,
        actorTrust: 3,
        targetAwe: 3,
        righteous: 1,
      },
      {
        label: "'Matriarch. Apologise properly.'",
        outcomeText:
          "Chi Yue looks at you — thirty thousand years of looking — and then she does. Chi Lian has never heard her grandmother say sorry. She isn't sure anyone has.",
        actorTrust: 5,
        targetAwe: 2,
        targetTrust: 2,
      },
      {
        label: "'Your tear in the sky is how the Scribe can be reached. Teach us both.'",
        outcomeText:
          "Grandmother and granddaughter share an identical, wicked delight. Their first family lesson in three hundred years is how to wound Heaven.",
        actorAff: 3,
        targetAff: 4,
        demon: 3,
      },
    ],
  },
  {
    id: "cs_matriarch_and_saintess",
    actorId: "chiyue",
    targetId: "qingxue",
    kind: "banter",
    minChapter: 11,
    title: "The Matriarch and the Saintess",
    summary:
      "Matriarch Chi Yue has taken a fancy to Su Qingxue. Su Qingxue would like it noted, for the record, that she has not taken a fancy back.",
    lines: [
      l("chiyue", "Azure Peak. Frost sword. Such posture. Ten thousand years ago your founder was a skinny boy who sold me dumplings.", "Delighted"),
      l("qingxue", "Our founder was Celestial Master Yun of the Pure Frost Lineage.", "Stiff"),
      l("chiyue", "He was a skinny boy who sold me dumplings and cried when it rained. Ask him — oh, he's dead. Pity.", "Wicked"),
      l("qingxue", "*Frost climbs her sleeve.* Senior, with respect—", "Bristling"),
      l("chiyue", "With respect, child, you're the most interesting thing Azure Peak has made in a hundred generations. You walked away from a Son of Destiny. *She pats Qingxue's cheek.* Even I had to tear the sky to do that.", "Amused"),
      l("qingxue", "...Thank you?", "Flustered"),
    ],
    choices: [
      {
        label: "'Matriarch, she's mine to tease. Find your own saintess.'",
        outcomeText:
          "Chi Yue cackles and says she'll take Xing Lan, then. Qingxue looks at you with outrage — and something warmer underneath.",
        actorAff: 3,
        targetAff: 4,
      },
      {
        label: "Ask Chi Yue for the dumpling story. All of it.",
        outcomeText:
          "It is long, shameful for Azure Peak, and very funny. Qingxue tries not to laugh and fails, for the first time in front of the court.",
        actorAff: 3,
        targetAff: 3,
        targetTrust: 2,
      },
      {
        label: "'Teach her, Matriarch. Teach her how to tear something.'",
        outcomeText:
          "Chi Yue's grin widens. Under that ancient tutelage, Qingxue's frost begins to cut things that were never meant to be cut.",
        actorAwe: 3,
        targetAwe: 4,
        demon: 2,
      },
    ],
  },
];
