// Friend beats: a companion reacts to something that happened to someone close to her (a friend, a rival, a lover,
// a sworn brother), once, in her own voice. Each is gated on the other's story flag (a bond step, a milestone
// `ms_<id>_<n>`, a wedding) or a finished pair arc, so the court talks about itself and the Sovereign hears it.
// They arrive through the reach-outs (data/guidedDialogue.ts › reachOutNotes): first among the speaker's notes, as a
// visit at Cloudpeak, or as a letter when she rules from her own domain. Never sent twice (the reach-outs' own check).
import type { Companion, GameState } from "../../types/game";
import type { ReachOutNote } from "../../types/companionStory";
import { PAIR_ARCS_A } from "./pairArcsA";
import { PAIR_ARCS_B } from "./pairArcsB";
import { installNameVariables } from "../../game/playerName";

export interface FriendBeat {
  id: string;
  /** Who sends it. */
  speaker: string;
  /** Whose story it answers. */
  about: string;
  /** Story flags that must all be set (the other's bond step, milestone `ms_<id>_<n>`, wedding `wed_<id>`). */
  flags?: string[];
  /** Not once any of these is set (the moment it answers has moved on). */
  notFlag?: string[];
  /** A pair arc that must be finished. */
  arc?: string;
  minChapter?: number;
  /** The speaker's own affection. */
  minAffection?: number;
  /** The speaker's own bond scenes done (2: after her first kiss, 4: after her first night). */
  speakerMilestones?: number;
  /** 40-110 words, *actions* and “speech”. */
  text: string;
  /** One sentence, no quotes. */
  thought: string;
}

export const FRIEND_BEATS: FriendBeat[] = [
  // ---------------------------------------------------------------- Lin Yue and Su Tang
  {
    id: "fb_linyue_tang_door",
    speaker: "linyue",
    about: "sutang",
    flags: ["sutang_refused_the_poison"],
    text: "*A note folded very small, in careful healer’s script, the ink blotted where she pressed too hard.* “Senior Brother... Tang slept across my door last night. On the floor, with a kitchen knife and the teapot, like a guard dog that brews. She won’t say why. She says the floorboards are warmer. They aren’t; I checked.” *A line further down:* “Her hands were cold all morning. Did something happen in the kitchen? Sorry. I only want to know who to thank.”",
    thought: "She has never once let me pay for anything, and I think she just paid for something enormous where I wasn’t allowed to see the price.",
  },
  {
    id: "fb_sutang_anchor_ledger",
    speaker: "sutang",
    about: "linyue",
    flags: ["linyue_anchor_broken"],
    text: "*A page torn from her tea ledger. One line, in her round hand: ‘Owed to the Sect Master: one sister. Price: not for sale.’ Under it, the chatter has stopped.* “I heard about the lotus rites. The bolt. Her brother in the crowd with his arms already open to catch her. I won’t repeat it. Not even to you.” *Smaller:* “She’s asleep. Her hands stopped shaking. You did that.”",
    thought: "I price everything in cups of tea, and I tried to price this one and ran out of cups.",
  },
  {
    id: "fb_sutang_clause_three",
    speaker: "sutang",
    about: "qingcheng",
    flags: ["bond_qingcheng_complete"],
    minAffection: 45,
    text: "“They say, between you and me, Lady Qingcheng has a clause, clause three, nobody touches the Sect Master without her written permission, and she showed it to me, which means she wanted me to see it, which means it’s a warning, which honestly I find flattering, she’s never warned me about anything before.” *A scrap of paper slides across your table.* “Anyway. I forged a permission slip. It’s very good. Don’t tell her.” *A pause.* “No. Tell her. I want to see her face.”",
    thought: "She’ll know it’s mine by the third stroke and she’ll be proud of me, and that is the whole trick of it.",
  },

  // ---------------------------------------------------------------- the funeral bell (Hua Qian's tale IV)
  {
    id: "fb_luchen_bell",
    speaker: "luchen",
    about: "huaqian",
    flags: ["bond_huaqian_complete"],
    text: "“Big Brother {surname}! I heard the bell! I was halfway down the hall with my sword out and my boots on the wrong feet before Han Feng sat on me. SAT on me! He said, ‘Kid, if the Sect Master were dead, the mountain would be on fire.’ That is not comforting!” *He breathes.* “Master always said a bell rung once means one death. I stood outside your door till dawn anyway. I don’t care if it was a trick. Don’t do it again.”",
    thought: "For one night I was the boy at Master’s grave again, and I am never telling him how much I hated it.",
  },
  {
    id: "fb_hanfeng_bell",
    speaker: "hanfeng",
    about: "huaqian",
    flags: ["bond_huaqian_complete"],
    text: "*His gourd sits on your doorstep, a good deal lighter than it should be.* “Heard the bell. Poured one out for you on the gate stones before the assassin came back through your window looking pleased with herself. Not getting that wine back. Heh.” *Underneath, in a blocky soldier’s scrawl:* “Buried enough commanders. Didn’t care for the feeling a second time. Next time you die on paper, tell the old man first.”",
    thought: "Twenty years a bell meant nothing to me, and for one night it meant everything.",
  },
  {
    id: "fb_sutang_bell",
    speaker: "sutang",
    about: "huaqian",
    flags: ["bond_huaqian_complete"],
    text: "“They say, between you and me, by breakfast the Nine Provinces had you dead four different ways, one of them involving a duck, and I sold every rumour at full price and then bought them all back at double so nobody would believe any of them, so you owe me, by my count, about nine hundred cups.” *The chatter stops.* “I heard the bell. I dropped a full tray. I never drop a tray.”",
    thought: "For one night the cups didn’t need filling, and I sat on the kitchen floor not knowing what my hands were for.",
  },
  {
    id: "fb_xiewuyou_bell",
    speaker: "xiewuyou",
    about: "huaqian",
    flags: ["bond_huaqian_complete"],
    text: "*A sheet of fine paper: an obituary, in his best calligraphy, for the villain of Cloudpeak.* “Composed in the hour after the bell, my lord, in case the forgery needed a eulogy. The Annals of Ash say a death notice is the cheapest weapon in any war.” *A later line, in a different ink:* “The assassin informs me you are alive. I confess I wrote it badly; my hand would not keep still. I shall keep it, as a curiosity, and as a warning to myself.”",
    thought: "Twenty years I have planned for every death on the board, and his was the one I found I could not plan.",
  },
  {
    id: "fb_huaqian_twin_swords",
    speaker: "huaqian",
    about: "luchen",
    flags: ["bond_luchen_complete"],
    arc: "pa_dead_flies_live_contract",
    text: "*A dead fly on your windowsill. Then, from the rafters:* “Boy forged two swords.” “At his master’s grave.” “Cried.” *A pause.* “Chen Hua wants a third. For her.” “Told her no.” *Longer pause.* “Told him yes.” *A slip of paper drifts down: the forge’s bill, in Lu Chen’s name, paid in full.* “Don’t tell him.”",
    thought: "Two blades for brothers, a third for the girl he gave tea to, and the fee was mine to pay.",
  },

  // ---------------------------------------------------------------- Han Feng, Lu Chen, Xie Wuyou
  {
    id: "fb_xiewuyou_unlocked_door",
    speaker: "xiewuyou",
    about: "hanfeng",
    flags: ["hanfeng_learned_exile_truth"],
    notFlag: ["xiewuyou_faced_hanfeng"],
    text: "*Xie Wuyou sits in the Shadow Hall, fan closed on the table, and the door, for once, unlocked.* “The old captain has read the order, my lord. I saw it in how he walked past my window: a man counting the steps to a fight. He has not come yet.” *A small bow, without the smile.* “I shall not reach for the fan when he does. If you would be so kind as to be nearby. Not to stop him. To witness.”",
    thought: "Twenty years I have never sat with my back to a door, and tonight the danger will come in through the front of it.",
  },
  {
    id: "fb_luchen_gourd_untouched",
    speaker: "luchen",
    about: "hanfeng",
    flags: ["hanfeng_learned_exile_truth"],
    notFlag: ["xiewuyou_faced_hanfeng"],
    text: "“Big Brother! Han Feng hasn’t touched his gourd since yesterday! He just sits in the yard turning an old paper over, and when I asked, he said, ‘Go hit the post, kid.’ So I hit the post. For four hours. I think he wanted me to.” *He lowers his voice, badly.* “He keeps looking at the Shadow Hall like it owes him money. Master always said never step between two old men and a grudge. I’m going to anyway. Just so you know.”",
    thought: "The one time he needs someone, all I know how to give him is a sword, and I hope it’s enough.",
  },
  {
    id: "fb_hanfeng_split_lip",
    speaker: "hanfeng",
    about: "luchen",
    flags: ["luchen_saw_true_face"],
    text: "*Han Feng drops onto the bench beside you, gourd first.* “Kid came back at dawn with a split lip and Lin Feng’s offer torn in two. Said he’d seen your real face and picked you anyway. Then he slept like a felled ox.” *He drinks.* “Taught him that left hook. Never taught him to tear up a hero’s letter; learned that one himself.” *Gruffly:* “Don’t you ever make him sorry he did, Sect Master. Heh.”",
    thought: "I lost my boys at Black Reed, and this one just chose the same man I did, with his eyes open.",
  },
  {
    id: "fb_luchen_black_reed_stone",
    speaker: "luchen",
    about: "hanfeng",
    flags: ["bond_hanfeng_complete"],
    text: "“Big Brother {surname}! Han Feng came back from Black Reed Pass and SALUTED me! Me! Then he said ‘Captain Han, reporting’ to the woodpile, like he was practising! He hasn’t had a drink in three days and he’s cheerful about it, which is terrifying!” *Quieter:* “He said there are thirty-one names on that stone, and if I ever make it thirty-two he’ll climb into the afterlife to box my ears. I think that’s how old soldiers say it.”",
    thought: "He finally counted his dead, and I think that means he has decided to stay alive, and I want to be worth it.",
  },
  {
    id: "fb_ruoxi_sabre_hung",
    speaker: "ruoxi",
    about: "hanfeng",
    arc: "pa_sabre_black_reed",
    text: "*Bai Ruoxi falls into step beside you on the training ground.* “The old guard’s sabre hangs in Lu Chen’s room now.” *Six paces.* “I spar Han Feng daily. Today he gave me a step. Distracted. He was watching the boy oil it.” *Four paces.* “He called him ‘little brother’. Quietly. Thought no one heard.” *She stops.* “I heard. I said nothing. That is my gift to them. Do not tell them who it was from.”",
    thought: "No one ever won my grandmother’s blade back for me; I have someone who would forge me a new one, and I counted, and that is better.",
  },
  {
    id: "fb_linyue_chen_hua",
    speaker: "linyue",
    about: "huaqian",
    arc: "pa_dead_flies_live_contract",
    text: "“Senior Brother... Chen Hua came to the sickroom with three fingers cut on a lock. She held them out like a cat bringing in a bird and said, ‘Hua Qian says you don’t ask questions.’ So I didn’t. I bound them, and she sat on my stool for an hour watching me roll bandages.” *Softer:* “I don’t think anyone has ever patched her up who wasn’t also selling her. I gave her ginger candy. Sorry. I give everyone ginger candy.”",
    thought: "There was a number on her wrist like a price, and I wrapped the bandage over it and she let me.",
  },

  // ---------------------------------------------------------------- Azure Mist: Yun Xi, Su Qingxue, Ye Wan'er
  {
    id: "fb_yunxi_little_yue_home",
    speaker: "yunxi",
    about: "linyue",
    flags: ["bond_linyue_complete"],
    text: "*A letter on Azure Mist paper, the brush as unhurried as falling water.* “Little Yue came home to the valley, Sect Master, and sat with Feng’er for an afternoon and told him what he became. She did not weep. I did, afterwards, in the lotus garden, where no one could see a guardian do anything so undignified.” *Further down:* “She calls herself Lin Yue of Cloudpeak now. I raised her for ten years and could not give her that. You gave it to her in a season. I am trying very hard to resent you for it.”",
    thought: "My ward has a home that is not mine, which was always the point of raising her, and it still aches like frost.",
  },
  {
    id: "fb_qingxue_lotus_rites",
    speaker: "qingxue",
    about: "linyue",
    flags: ["linyue_anchor_broken"],
    text: "*Su Qingxue stops you on the training ground, sword sheathed, posture exact.* “Sect Master {surname}. Three points. One: I saw what you did at the lotus rites. Two: I saw her brother stand in the crowd and wait.” *Her jaw tightens.* “Three: I once admired that man. I would have stood beside him while the bolt fell and called it fate.” *She bows, a fraction lower than courtesy asks.* “Thank you for standing where I would not have known to.”",
    thought: "I have been ashamed of many things, but never before of having been impressed.",
  },
  {
    id: "fb_qingxue_robe_hem",
    speaker: "qingxue",
    about: "waner",
    flags: ["ms_waner_4"],
    minAffection: 45,
    text: "*A page from her inspection notebook, folded precisely in thirds.* “Point one: Ye Wan'er came to the training yard this morning and did not mock my third form. Point two: she was humming. Point three: she was wearing your outer robe, Sect Master {surname}, and made certain I saw the hem.” *The next line is written and struck out twice.* “Point four: I am not troubled by this. Point five: you will spar with me at dawn. Do not be late.”",
    thought: "Five points and none of them the true one: I wanted to be the one wearing it, and I wanted her smiling at me.",
  },
  {
    id: "fb_waner_sword_set_aside",
    speaker: "waner",
    about: "qingxue",
    flags: ["ms_qingxue_4"],
    minAffection: 40,
    speakerMilestones: 4,
    text: "*A red fan on your pillow, folded shut: her rarest gesture.* “So the saintess set her sword aside~ For you, of course, my saint. The whole mountain could tell from how she walked into breakfast: all nine forms out of order.” *Quieter, the lilt gone:* “I’m not jealous. I’m a critic. My review: she has excellent taste, and so, curse you, do you.” *A last line:* “Come to me tonight. I refuse to be outdone by an amateur.”",
    thought: "There are two people I watch leave every room, and now they leave them together, so I shall have to write myself a bigger part.",
  },
  {
    id: "fb_waner_token_on_table",
    speaker: "waner",
    about: "qingxue",
    flags: ["bond_qingxue_complete"],
    text: "*Ye Wan'er reclines along your balcony rail, fan idle.* “She laid her Saintess token on the Grand Elder’s table and walked out without looking back~ I hear it was magnificent. I hear it from everyone, because nobody invited me.” *The fan snaps shut.* “A whole act, my saint, and the villainess not even in the audience.” *Softer:* “She held your hand on the mountain path. Of course she did. Next time she walks out of anything, I want the front row. Next to you.”",
    thought: "She stopped being the Script’s saint and the first hand she reached for wasn’t mine, and I will forgive him, eventually, theatrically.",
  },
  {
    id: "fb_xiewuyou_act_three",
    speaker: "xiewuyou",
    about: "waner",
    flags: ["bond_waner_complete"],
    text: "“My lord.” *Xie Wuyou inclines his head, fan folded.* “Ye Wan'er informs me she no longer wishes to watch the world burn, only you. We have argued about act three for years. She has just rewritten it without consulting me.” *A thin, delighted smile.* “The Annals of Ash say a co-conspirator who falls in love is either ruined or invincible. I have run the board both ways. She is invincible. I shall have to be very careful with her. And with you.”",
    thought: "She was the most beautiful weapon on my board, and now she is a person who has chosen a side, which is far more dangerous.",
  },

  // ---------------------------------------------------------------- Shen Lian, Gu Wen, Yao Ling, Xiu Yin, Xuan Ji
  {
    id: "fb_shenlian_pupil_pulse",
    speaker: "shenlian",
    about: "linyue",
    flags: ["ms_linyue_4"],
    text: "*Shen Lian corners you in the Alchemy Hall corridor, eyes glittering.* “My pupil came to her pulse lesson this morning and took mine for a full minute. Then she blushed and said she’d lost count.” *A slow, wicked smile.* “Flushed, distracted, humming. My diagnosis, little Sovereign, is you.” *The pestle taps your chest.* “Be gentle with her. I know nine poisons that leave no mark. And if you are gentle... come and tell Teacher all about it.”",
    thought: "She used to apologise for taking up room in my hall, and this morning she hummed in it, and I could kiss him for that.",
  },
  {
    id: "fb_guwen_first_pill",
    speaker: "guwen",
    about: "shenlian",
    flags: ["bond_shenlian_complete"],
    text: "“Hm.” *Gu Wen sets a pill bottle on your desk, its seal unmistakably Shen Lian’s.* “From her new cauldron. Flawless. Labelled ‘for the sanctimonious mushroom, so he knows what he testified against’.” *He turns the bottle between two fingers, the way he takes a pulse.* “Diagnosis: she is happy, and wants me to know it. Prognosis: insufferable for a decade.” *Drily:* “I find I don’t mind. Take one. They’re very good. Don’t tell her I said so.”",
    thought: "Twenty years I carried that testimony, and the first thing she made that no tribunal can take from her, she sent to me.",
  },
  {
    id: "fb_shenlian_root_planted",
    speaker: "shenlian",
    about: "yaoling",
    flags: ["bond_yaoling_complete"],
    text: "*Shen Lian leans in your doorway, a pestle tapping her palm.* “My disciple has planted her own root in your mountain, little Sovereign. Permanently. Without consulting her teacher, who is a hundred and sixty years younger than her and therefore, apparently, not consulted.” *The pestle stops.* “She’ll outlive me by centuries. Now she’ll do it here, humming at the terraces where I can hear.” *A dry, unsteady laugh.* “It’s the incense. Sanctuary incense always did make my eyes run.”",
    thought: "I always thought I would be the one to leave her, and now she will tend my grave, and the grave will be on his mountain.",
  },
  {
    id: "fb_yaoling_flute_till_dawn",
    speaker: "yaoling",
    about: "xiuyin",
    flags: ["ms_xiuyin_4"],
    text: "“Sunlight! Xiu Yin played her flute until dawn, and it wasn’t practice! I know her practice, practice has wrong notes. Mm-hm. This had none!” *She plucks a leaf from her own hair and frowns at it.* “And she smiled at the bamboo. She doesn’t smile at the bamboo. I water that bamboo.” *A pause, very unlike her.* “What did you do to her? No, don’t tell me. Yes, tell me. Slowly. My leaves are rustling and I can’t tell which way.”",
    thought: "I’m happy for her and I’m happy for him, so why do I want to stand between them like a hedge and also be invited in?",
  },
  {
    id: "fb_xiuyin_root_stays",
    speaker: "xiuyin",
    about: "yaoling",
    flags: ["bond_yaoling_complete"],
    text: "*A page of array notes folded into a perfect square, with one line that is not about arrays.* “Yao Ling planted her root here. Permanently. I calculated the grove’s ward three times. It holds.” *A gap; the next words are smaller.* “She will be... here. Every dusk. For centuries. That is a great many dusks to practise the flute outside one window. …mm.” *At the bottom, struck out and rewritten:* “Thank you for giving her somewhere safe. Somewhere near, I mean.”",
    thought: "She chose a home instead of a fate, and the home has my window in it, so I will have to learn a much longer piece.",
  },
  {
    id: "fb_xuanji_quarter_hour",
    speaker: "xuanji",
    about: "xiuyin",
    flags: ["bond_xiuyin_complete"],
    text: "*A jar of spring tea arrives by a Sanctuary girl, and a note that took its time.* “Mm. I wept in front of the Alliance envoys, young man. Two centuries of decorum, gone in a quarter of an hour, because a girl who never speaks spoke for a quarter of an hour.” *The ink pauses.* “Song Heng would have pretended not to be proud and failed. I’ve poured two cups. One is yours. The other I’ll drink for him. Come and take yours. We’ll see if you can manage it without fussing.”",
    thought: "She stood where she could see him, and I saw that, because I once stood where I could see a man like that.",
  },

  // ---------------------------------------------------------------- Frostveil: Bai Ruoxi, Qin Shuang, Ying Xue, Leng Shuang, Feng Ling
  {
    id: "fb_ruoxi_forty_two",
    speaker: "ruoxi",
    about: "qinshuang",
    flags: ["bond_qinshuang_complete"],
    text: "*Bai Ruoxi sits down across from you without a greeting.* “Forty-two duels with her cousin. She won the last.” *A cup set down hard.* “She kissed you in front of the whole clan after. I heard. Everyone heard.” *Three beats.* “Good duel. Clean footwork. I would have won faster.” *She stands.* “She still owes me the fifteenth. Tell her. And tell her the kiss does not count as a point.”",
    thought: "She beat him and walked straight to him, and I know that walk, because I have been practising it.",
  },
  {
    id: "fb_qinshuang_page_nine",
    speaker: "qinshuang",
    about: "ruoxi",
    flags: ["bond_ruoxi_complete"],
    text: "“She wrote a whole manual! ‘Unbowed Frost’! And I’m in it, and most of it is about how I drop my left shoulder, which I DON’T!” *She slaps the table.* “And you’re on page nine. She won’t let me read page nine. I tried. She threw a glaive at me. That counts! I’m putting it on the tally!” *Then, red to the ears:* “...What’s on page nine? Is it better than what I’d write about you?”",
    thought: "She wrote him into her art, and I want to write him into my tally, and not in the losses column.",
  },
  {
    id: "fb_yingxue_off_key",
    speaker: "yingxue",
    about: "qinshuang",
    flags: ["ms_qinshuang_4"],
    text: "*A hare on your doorstep, cleanly killed. Ying Xue is crouched on the step beside it.* “Wind’s turned, Big Cat.” *Sniff.* “Shuang came back from your rooms singing. Off-key. Through the whole barracks.” *Deadpan:* “I taught her to swear. Didn’t teach her that.” *She stands and brushes snow off her knees.* “Hare’s for you. Not her. She’s had plenty.” *Half a step away, without turning:* “Don’t make her cry. I track well.”",
    thought: "All winter she talked about him like a fight she couldn’t win, and it sounds like she won.",
  },
  {
    id: "fb_qinshuang_your_soap",
    speaker: "qinshuang",
    about: "yingxue",
    flags: ["ms_yingxue_4"],
    text: "“Ying Xue smells like YOUR soap! I tracked it! She taught me tracking, so it’s her own fault!” *Arms crossed, scarlet.* “She sniffed the air at breakfast and said ‘Wind’s warm’ and SMILED. She doesn’t smile. She brings dead things!” *Then, much smaller:* “...She gave you a pelt, didn’t she. She only does that for the Queen. That’s a big deal. Don’t you dare not know it’s a big deal.”",
    thought: "She’s my friend and I’m happy and I want to fight somebody about it, probably him, later.",
  },
  {
    id: "fb_lengshuang_half_oath",
    speaker: "lengshuang",
    about: "yingxue",
    flags: ["bond_yingxue_complete"],
    text: "*A letter sealed in frost-white wax, very few lines.* “We released half of Ying Xue’s oath at her sister’s grave. She has given the other half to you. We permitted it.” *A blank space, as if the brush rested.* “She has brought Us a hare every morning for years. Now the hares will come to you. Accept them. She does not know another way to say it.” *Then, smaller:* “I am glad. That is all.”",
    thought: "I pulled her from a tomb’s mouth and he gave her a grave she can visit, and between us she may finally live like someone who means to.",
  },
  {
    id: "fb_fengling_warm_hands",
    speaker: "fengling",
    about: "lengshuang",
    flags: ["bond_lengshuang_complete"],
    text: "*A dispatch in a war-camp hand, the seal pressed crooked.* “Heard the Ice Queen took her gauntlets off for you, villain. Her hands work now, do they? Good. Eleven years she’s insulted me with numb fingers; now she’ll have to do it with feeling.” *The next line is pressed so hard it tears.* “We are not jealous. We are reviewing the border. Come to the Wastes and remind me which queen besieges properly. Bring wine. I’ll bring drums.”",
    thought: "She waited ten years to feel her fingers and the first thing she touched was him, so I will have to march faster.",
  },

  // ---------------------------------------------------------------- the Ashen Wastes: Dugu Xue, Yan Ming, Tie Shan, Yan Feiyan, Bai Zhan
  {
    id: "fb_duguxue_bell_clean",
    speaker: "duguxue",
    about: "yanming",
    flags: ["bond_yanming_complete"],
    text: "*Dugu Xue sits on your step, sword across her knees.* “Heard the bell. Clean. No crack.” *She laughs, short.* “Every bell that cracked since her father died, I was there. Held the tongs. Got burned.” *She shows you the old scar on her wrist like a medal.* “She said it wouldn’t take till she had something worth ringing it for.” *A hard look.* “That’s you. She’s guarded my edge since I was fifteen. By the Tomb, you guard hers.”",
    thought: "She forged every blade I broke and now she has forged a bell for him, and I want to know why I don’t mind.",
  },
  {
    id: "fb_yanming_whole_blade",
    speaker: "yanming",
    about: "duguxue",
    flags: ["bond_duguxue_complete"],
    text: "*Yan Ming’s laugh arrives before she does, soot to the elbows.* “Sovereign! She brought me a sword. Not broken. Not for mending. Plain steel, no name on it, and she wanted me to look at the temper!” *She shakes her head, grinning, eyes wet.* “Fifteen years of shards on my bench and that’s the first whole blade she’s carried in. One grave left blank, she says, for much later.” *She punches your arm.* “Much later. You hear me?”",
    thought: "She stopped being anyone’s blade, and I’d have quenched a thousand swords to hear it, and he got her there.",
  },
  {
    id: "fb_qingmo_bell_footnote",
    speaker: "qingmo",
    about: "yanming",
    flags: ["bond_yanming_complete"],
    text: "*A scroll with a faint smear of soot on the seal; for once the soot reads as apology rather than insult.* “Strictly speaking, a chronicler records bells; she does not attend them. I attended. The record will show it rang without a crack.” *A footnote, smaller:* “I once called her ‘conversationally volcanic’. Amend to ‘volcanic’. The conversation was never the remarkable part.” *Then:* “She rang it for you. Footnote that I was jealous of the bell.”",
    thought: "I have written ten thousand entries without once putting myself in them, and that footnote is the first.",
  },
  {
    id: "fb_tieshan_bai_ke_letter",
    speaker: "tieshan",
    about: "baizhan",
    arc: "pa_bai_ke_letter",
    text: "*Tie Shan sets down two bowls of stew and sits. That is the greeting.* “Bai Zhan had his brother’s letter read out. To Yan Feiyan. All of it.” *He eats.* “After, they sat on the wall. Didn’t talk. Ate together.” *A long swallow.* “Rode escort beside Bai Zhan twenty years ago. He talked more then. He’ll talk again.” *He pushes the second bowl at you.* “Eat. Things are mending. Mending takes stew.”",
    thought: "Two men who had every reason to hate each other, sharing a wall and a silence, and that is how the good ones start.",
  },
  {
    id: "fb_yanfeiyan_wall_held",
    speaker: "yanfeiyan",
    about: "tieshan",
    flags: ["bond_tieshan_complete"],
    text: "“Report.” *Hoarse, parade-ground short.* “Tie Shan held the gate all night. Front rank. Alone, near enough. Again.” *He sets a bun on your desk.* “Saved it. He didn’t eat either. Noted.” *A rough breath.* “Grey Ford, ninety days. Iron Gate, nineteen. This, one night, and he laughed after. Never heard him laugh at a wall.” *Pause.* “You came. He says that’s the whole of it. Carry on.”",
    thought: "Twenty years I fed men so they could die on walls, and tonight a wall held and nobody died, and I must learn what to do with that.",
  },
  {
    id: "fb_baizhan_debt_collected",
    speaker: "baizhan",
    about: "zhaolinyu",
    flags: ["bond_zhaolinyu_complete"],
    text: "*Bai Zhan nods first, as always. Words come second.* “She struck her father’s name. Wrote ‘Debt collected’ under it.” *He turns his spear in his hands.* “Ten years I’ve walked behind her. Never saw her cry at the grave. Cried at the desk, after. Once.” *Road-quiet.* “Road’s long. Hers just got shorter by one debt.” *A rare almost-smile.* “She asked you for a commission. Pay it. She’ll pretend it’s about the money.”",
    thought: "I swore to her father to keep her alive, and he has done the harder thing and kept her glad.",
  },

  // ---------------------------------------------------------------- Jade Metropolis: Zhao Linyu, Feng Zhi, Liu Qing, Ming Yue, Gu Qingcheng
  {
    id: "fb_zhaolinyu_her_seal",
    speaker: "zhaolinyu",
    about: "fengzhi",
    flags: ["bond_fengzhi_complete"],
    text: "*Click.* “Noted: the Princess now holds an oath of alliance with Cloudpeak, a treaty with my vault, and your hand in the middle of both.” *Click, click.* “Let’s call it a three-way partnership with two very jealous partners.” *She sets the abacus down, which she does not do.* “She gave you her seal. Her own. I watched.” *Short now:* “I’d have charged you for mine. I’m reconsidering my pricing.”",
    thought: "Two queens, one city, and now one man between us, and I have never been outbid and don’t intend to start.",
  },
  {
    id: "fb_fengzhi_crooked_pins",
    speaker: "fengzhi",
    about: "zhaolinyu",
    flags: ["ms_zhaolinyu_4"],
    speakerMilestones: 2,
    text: "*A letter sealed in jade-green wax.* “It is decreed that the heiress of the Golden Vault came to Our audience this morning with her hair pinned crooked, and hummed through the tariff schedules.” *The royal We slips.* “I know what that means. I grew up with her. I’ve seen her pin it crooked once before, at fourteen, the day she beat me at weiqi.” *A last line:* “Come to the observatory tonight. We shall discuss tariffs. I shall discuss other things.”",
    thought: "She has won a round, and I have never once let her win two in a row.",
  },
  {
    id: "fb_liuqing_box_of_songs",
    speaker: "liuqing",
    about: "mingyue",
    flags: ["bond_mingyue_complete"],
    text: "*A slip of lantern paper under your door, in a hand that usually does not shake.* “Shall we say... a lacquered box found its way to me, my dear? Four years of songs. I read one, then a second, then none at all, because I couldn’t see the page.” *A soft smudge.* “I know who paid the courier. Patrons are never thanked, so I shan’t. I’ll only tell you this: she didn’t write ‘sister’ anywhere. Not once. Not in four years.”",
    thought: "I bought her freedom with a lie, and she has paid me back in four years of truth, and he paid the courier.",
  },
  {
    id: "fb_mingyue_low_c",
    speaker: "mingyue",
    about: "liuqing",
    flags: ["bond_mingyue_complete", "ms_liuqing_4"],
    speakerMilestones: 4,
    text: "“Mm, darling. Liu Qing came home humming this morning: a low C, held far too long. She only hums like that when she’s been paid in something better than silver.” *A lazy pluck of one string.* “Don’t look so guilty. I’m not cross; I’m composing. You’re the bass line, she’s the melody, and I get to hear the whole song.” *Softer, plain:* “She sleeps easier when you’ve been there. So do I. Come up to the roof tonight. Bring her.”",
    thought: "Eighteen years I wanted her to rest, and it took a third voice before either of us stopped guarding the door.",
  },
  {
    id: "fb_qingcheng_page_closed",
    speaker: "qingcheng",
    about: "huaqing",
    flags: ["huaqing_apologized_publicly"],
    text: "*A single sheet in her finest calligraphy, ruled like a ledger.* “Entry, this date: the Empress of the Upper Heavens apologised to Gu Qingcheng before her whole court. Value: nine years. Interest: incalculable.” *Beneath, the ruled lines end and the hand loosens.* “I kept a very long page for her, my lord. I have closed it. I find I don’t know what to do with my evening.” *Last line:* “Come and help me spend it. One account is still open, and it is yours.”",
    thought: "Nine years I kept her debt like a knife in my sleeve, and the first thing I did with an empty sleeve was reach for him.",
  },

  // ---------------------------------------------------------------- the Velvet Abyss: Mei Ying, Shu Yao, Ye Mo, Yan Luo
  {
    id: "fb_meiying_letter_aloud",
    speaker: "meiying",
    about: "shuyao",
    flags: ["bond_shuyao_complete"],
    text: "*No flourish this time. Mei Ying sits on the edge of your desk and, for once, does not drape.* “She read you a letter, darling liar. In front of the whole hall. Out loud.” *She looks at her hands.* “Four hundred years I lit a lantern at her door and she never said one word about it. She said a whole letter to you.” *A breath, and the purr comes back, thinner.* “I’m not jealous. Foxes are never jealous. We only keep count.”",
    thought: "She has stopped waiting, which is good, and now I must find out whether any of it was ever for me.",
  },
  {
    id: "fb_shuyao_lantern_back",
    speaker: "shuyao",
    about: "meiying",
    flags: ["bond_meiying_complete"],
    text: "*A silver lantern at your door, lit, a slip of paper under it in a hand four centuries old.* “If it please you: the fox showed you her true face. One tail. A scar along the jaw.” *A line; then:* “This one has known since the first century. She never showed it to me. She showed it to you first.” *The strokes steady.* “This one is glad. She needed someone to see her. Thank you.” *Last:* “Tell her the lantern at her door tonight is not from you.”",
    thought: "Four hundred years of her lanterns in a locked room, and tonight I light one back.",
  },
  {
    id: "fb_yemo_one_lantern",
    speaker: "yemo",
    about: "meiying",
    arc: "b_lantern_and_foxfire",
    text: "*A note under an obsidian seal, in a hand that never hurries.* “We are informed that our worst thief and our quietest ghost now share one lantern, and that the ghost’s hands are warm at breakfast.” *The imperial we drops.* “I gave Shu Yao a hall when she had nowhere to haunt. I gave Mei Ying four centuries of my earrings to steal. Neither was happy under my roof. They are happy under yours.” *Last:* “I dislike owing anyone. I owe you. Come and collect, slowly.”",
    thought: "The only kindness I admit to has borne fruit in someone else’s house, and I find I am not even annoyed.",
  },
  {
    id: "fb_yanluo_resigned",
    speaker: "yanluo",
    about: "shenyi",
    flags: ["bond_shenyi_complete"],
    text: "*A page torn from his ledger, entered in a precise hand.* “Entry: Shen Yi, formerly of the Tribunal. Resigned. Laid the Correction Ledger at the Empress’s feet. Asked for nothing but witnesses.” *Below:* “She carried a warrant for me in her sleeve and never once read it to me. Verdict: she has become dangerous to the people who wrote it. Approved.” *In the column he keeps for rare things:* “You were her witness. Procedure was observed, Sect Master.”",
    thought: "Two hundred years I have watched pure blades rust in the Tribunal’s service, and this one turned in her own hand.",
  },

  // ---------------------------------------------------------------- the Upper Citadel: Hua Qing, Shen Yi, Ling Xiao
  {
    id: "fb_huaqing_proud",
    speaker: "huaqing",
    about: "shenyi",
    flags: ["bond_shenyi_complete"],
    text: "*A message under the Empress’s private seal: three lines, no ornament.* “Shen Yi laid her ledger at Our feet and resigned. We returned her sword unsealed. She walked out beside you.” *Then:* “I took that child’s sword-oath when she was twelve. I have never once told her I am proud of her, because an empress does not. You will have to do it for me. Daily. I will check.”",
    thought: "The only thing I ever raised walked out of my hall with a straight back, and I would raise her again tomorrow.",
  },
  {
    id: "fb_shenyi_crown_warm",
    speaker: "shenyi",
    about: "huaqing",
    flags: ["bond_huaqing_complete"],
    text: "*Shen Yi stands at attention in your doorway, holding a crown in both hands as if it might bite.* “This one reports: Her Majesty left her crown with me ‘to keep it warm’ and walked through the Sky Gate on your arm.” *Her composure cracks.* “It is very heavy. It is warm. By the Pavilion’s rites I should... there are no rites for this.” *Blurted:* “She looked happy. I have never seen her look happy. Thank you.”",
    thought: "I swore my sword to her at twelve, and tonight I would swear it again, to her and to him, and I am mortified by how easily.",
  },
  {
    id: "fb_lingxiao_the_look",
    speaker: "lingxiao",
    about: "huaqing",
    flags: ["bond_huaqing_complete"],
    text: "“Report.” *Ling Xiao stands at ease, which from him is a confession.* “The Empress opened the Sky Gate. Sealed three thousand years. She walked through without her crown.” *A pause he does not hurry.* “When I defected she gave me a look I spent years decoding. Today she gave you the same look, brother, and I understood it at last.” *Dry:* “It means ‘Do not disappoint me.’ It is not a threat. It is worse.”",
    thought: "I asked her blessing to leave, and she has just given him hers to stay, and I find I am glad.",
  },

  // ---------------------------------------------------------------- Starfall and the Eclipse: Mo Qing, Xing Lan, Chi Lian, Chi Yue
  {
    id: "fb_moqing_page_turned",
    speaker: "moqing",
    about: "xinglan",
    flags: ["bond_xinglan_complete"],
    minChapter: 10,
    text: "*Mo Qing sits on your step with two cups, blindfold pushed up on his brow.* “Young master. Xing Lan wrote herself out of the Script, and she is ageing again. She came to tell me herself, after a century of telling me nothing.” *A gentle laugh.* “I taught her the stars, then spent a hundred years apologising. Today she said, ‘You were right about one thing. The page could be turned.’” *He hands you a cup.* “It was written I would never hear that. Was.”",
    thought: "My pupil will grow old, and I never thought I would weep for joy at anyone growing old.",
  },
  {
    id: "fb_xinglan_name_returned",
    speaker: "xinglan",
    about: "moqing",
    flags: ["bond_moqing_complete"],
    minChapter: 10,
    text: "*A note in her crisp hand, broken off exactly where she would have cut you off.* “Mo Qing gave you your name back, in the old dialect, under the nameless star. Don’t make that face; I read it before you did.” *Then, unplanned, the hand loosening:* “He tied the blindfold on again, smiling. I haven’t seen him smile since I was a girl. I didn’t see it coming. I find I...” *The sentence stops. A later line:* “Never mind. Come and finish that one for me.”",
    thought: "I always know how a sentence ends, and that one I didn’t, and I let it stay unfinished.",
  },
  {
    id: "fb_chilian_coat_held",
    speaker: "chilian",
    about: "chiyue",
    flags: ["bond_chiyue_complete"],
    minChapter: 11,
    text: "*A sending-talisman cracks open in a puff of hot steam, and her voice comes out of it, lazy as a bath.* “Grandmother says she’ll hold your coat while you refuse Heaven, boy.” *A long exhale.* “Three hundred years she didn’t write. Now she won’t stop sending me stars through her little hole in the sky.” *The voice drops.* “If you let her die up there, I’ll never forgive either of you. Bring her back and I’ll let you win one staring contest. One.”",
    thought: "I counted the days she was gone, and now I count the days she’s here, and I hate how much better the second number feels.",
  },
  {
    id: "fb_chiyue_seal_in_palm",
    speaker: "chiyue",
    about: "chilian",
    flags: ["bond_chilian_complete"],
    minChapter: 11,
    text: "*Chi Yue lounges on your floor, refusing the chair as always.* “My granddaughter burned her seal into your palm, boy. A flame only she can put out.” *She turns your hand over and reads it like an old map.* “I tore a hole in the sky so nobody could own me. She burned a flower into your hand to say she chose who does.” *Bone-dry, fond:* “She’s braver than I was. Don’t tell her. I mean to not say it for another century or two.”",
    thought: "Thirty thousand years, and the one thing I made that I am proud of has chosen the man I would have chosen, which is insufferable.",
  },
  {
    id: "fb_chilian_mist_married",
    speaker: "chilian",
    about: "yunxi",
    flags: ["wed_yunxi"],
    speakerMilestones: 2,
    text: "*A sending-talisman opens in a curl of perfumed steam.* “So the mist finally married someone, boy. I sent a gift. A jar of my steam, in a shape she’ll hate. She’ll understand.” *The voice stretches, lazy, then sharpens.* “A century of her calling steam vulgar, and she marries the one man who sat in my spring and didn’t look away first.” *A low laugh.* “Fine. I’ll attend the next one. Mine. Don’t make me wait as long as she did.”",
    thought: "I am not jealous of the mist; I am jealous of the waiting she got to stop doing.",
  },
];
installNameVariables(FRIEND_BEATS);

const ARC_STEPS = new Map([...PAIR_ARCS_A, ...PAIR_ARCS_B].map((a) => [a.id, a.steps.length]));
const NOTES = new Map<string, ReachOutNote>();
const FRIEND = new WeakSet<ReachOutNote>();

/** The beat as a reach-out note (one object per beat and kind, so it can be recognised later). */
function asNote(b: FriendBeat, letter: boolean): ReachOutNote {
  const key = `${b.id}:${letter ? "letter" : "visit"}`;
  let n = NOTES.get(key);
  if (!n) {
    n = {
      minAffection: b.minAffection ?? 0,
      get text() {
        return b.text;
      },
      get thought() {
        return b.thought;
      },
      // A sovereign in her own domain writes: her note goes to Messages as a letter (see generateProactiveReachOut).
      ...(letter ? { priority: true, residence: "domain" as const } : {}),
    };
    NOTES.set(key, n);
    FRIEND.add(n);
  }
  return n;
}

/** What this companion could say now about someone close to her (not yet filtered for what she has already sent). */
export function friendBeatNotes(c: Companion, state: Pick<GameState, "storyFlags" | "storyChapterIndex" | "pairArcs">): ReachOutNote[] {
  if (!c.recruited || c.strained) return [];
  const flags = new Set(state.storyFlags);
  const chapter = state.storyChapterIndex + 1;
  const ms = c.completedMilestones?.length ?? 0;
  return FRIEND_BEATS.filter(
    (b) =>
      b.speaker === c.id &&
      (!b.minChapter || chapter >= b.minChapter) &&
      (b.flags ?? []).every((f) => flags.has(f)) &&
      !(b.notFlag ?? []).some((f) => flags.has(f)) &&
      (!b.arc || (state.pairArcs?.[b.arc]?.step ?? 0) >= (ARC_STEPS.get(b.arc) ?? Infinity)) &&
      c.affection >= (b.minAffection ?? 0) &&
      ms >= (b.speakerMilestones ?? 0)
  ).map((b) => asNote(b, Boolean(c.staysInDomain)));
}

/** Is this reach-out one of the friend beats? */
export const isFriendBeat = (n: ReachOutNote): boolean => FRIEND.has(n);
