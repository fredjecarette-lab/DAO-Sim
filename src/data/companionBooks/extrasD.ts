// Book extras D (rift, mending, ties, design): xuanji, qinshuang, yingxue, yanfeiyan, lengshuang, duguxue, yanming.
import type { CompanionBookExtras } from "./types";

export const EXTRAS_D: Record<string, CompanionBookExtras> = {
  // Matron Xuan Ji · Emerald Bamboo Sanctuary
  xuanji: {
    rift: "For a while after that, your tea at the Sunken Spring was still poured, as every guest's was, and left to steep a breath too long, then two, then three. She heard the petitioners first and you last, smiled at you exactly as she smiled at strangers, and called you ‘young man’ in a voice with no joke left in it.",
    mended:
      "The next pot was brewed properly, and the one after it, and she never spoke of the bitter one again. But something in her had loosened: for two centuries she had swallowed every hurt with a smile, and now she knew she could say one aloud, be heard, and still pour you a second cup.",
    ties: {
      shenlian:
        "Shen Lian was the oldest friend she had left: two hundred years of the same jar of wine, drunk to the same dead, and never a word about what else the two of them might drink to. With Shen Lian, Xuan Ji did not have to be the matron of anything; she was only the other old woman at the table, and the one most often caught laughing.",
      xiuyin:
        "Xiu Yin had grown up among the Sanctuary's springs, and Xuan Ji had brushed out her hair since the girl was small enough to sit on a spring step; Xiu Yin called her Grandmother, and she had long ago stopped correcting her. She watched over the quiet formation scholar the way she watched her springs, noticing every change in the water long before anyone told her.",
    },
    design: { accent: "#1f5e46", accentDark: "#7fcfa8", motif: "bamboo", glyph: "泉" },
  },

  // Qin Shuang · Frostveil's thunder-sabre
  qinshuang: {
    rift: "She did not challenge you for days, and that was how you knew. She trained alone at the far end of the arena with her back to the gate, her sabre crackling at nothing; the notebook stayed shut, and whenever you passed she found something urgent to sharpen.",
    mended:
      "It ended, as everything with her did, in a challenge, and she counted the reconciliation as a win and the apology as a loss and would not explain the arithmetic. Afterwards she picked fights with you twice as often as before: she had found out what it was like when she couldn't, and she did not mean to find out again.",
    ties: {
      duguxue:
        "Dugu Xue was the one fighter at Cloudpeak who wanted a duel even more than she did, which Qin Shuang found thrilling and faintly insulting in equal measure. She challenged her before she had learned a single thing about her, which was, as the whole sect pointed out, very Qin Shuang.",
      ruoxi:
        "Bai Ruoxi was her rival, and she would tell anyone so before they asked: fourteen duels, seven wins each, and a fifteenth on a frozen river the two of them had been arguing over for three years. Ruoxi never flattered her, never miscounted a bout and never let a hovering foot pass, and Qin Shuang kept her page of the notebook neater than any other, and would not say why.",
      yingxue:
        "Ying Xue was the Queen's ranger, as quiet as Qin Shuang was loud, and she seemed to find Qin Shuang endlessly funny, which Qin Shuang resented at the top of her voice. The ranger noticed everything, including things Qin Shuang had not yet noticed about herself, and said them in that flat voice at the worst possible moment.",
    },
    design: { accent: "#4a2e8c", accentDark: "#b9a6f0", motif: "cloud", glyph: "雷" },
  },

  // Ying Xue · the Snow Queen's tomb tracker
  yingxue: {
    rift: "The brazier in her lodge stayed lit, as you had promised it would, but the door stayed shut, and the coal you left outside it was still there in the morning. When she had to be near you she kept upwind, the way a hunter keeps from a beast she has not made up her mind about, and nobody heard her call you Big Cat. She did not sulk; she watched, and the pack remembered.",
    mended:
      "After that she gave you half the brazier without being asked; you were pack, and in her book pack could lose the trail once and still be followed. She tracked you more closely than ever, though, the way a ranger watches a trail she has lost before and does not mean to lose again.",
    ties: {
      lengshuang:
        "Leng Shuang was her queen, and more than that: the woman who had found her half-dead at the mouth of a star-tomb and taken her oath when there was nothing left of her to swear with. Ying Xue had sworn to Frostveil's crown, and she did not much care whose roof the crown sat under; she tracked, and her queen's tracks led where they led.",
      qinshuang:
        "Qin Shuang was loud, quick to blush and very easy to tease, which made her, to Ying Xue's mind, the most entertaining creature Frostveil had ever produced. The ranger had a hunter's patience, and a habit of watching what she wanted for a long while before she moved.",
    },
    design: { accent: "#74500f", accentDark: "#e0b45c", motif: "moon", glyph: "狼" },
  },

  // Yan Feiyan · Marshal of the Northern Iron Legion (Brotherhood)
  yanfeiyan: {
    rift: "He was all regulation after that: ‘My Lord’ in every sentence, reports given at attention with his eyes fixed a hand's breadth over your shoulder. He did not argue and he did not complain; he made a mark on his tally, noted who had paid for your choice, and carried it, the way he had carried everything for ten years.",
    mended:
      "He called you Brother again, and said it like a man who had counted the days without it. What changed was smaller and mattered more: he no longer carried the cost of your choices alone in his tally, but brought it to you, so that the two of you could carry it together, like the Gate.",
    ties: {
      baizhan:
        "Bai Zhan was Bai Ke's elder brother, and Bai Ke had died at the bottom of the Iron Gate ration list, under the marshal's own seal. Yan Feiyan knew exactly what he was to the man with the gilded spear, and he never asked to be kept out of its reach; he only stood to attention whenever Bai Zhan came into a room.",
      tieshan:
        "Tie Shan had been his wall at Broken Ford, the winter they both ate half-rations while Yan Feiyan begged the old court for grain thirty-one times. Thirty-two, Tie Shan would say; he had counted. They were old soldiers of the same starving war, and neither ever had to explain hunger to the other.",
    },
    design: { accent: "#53561a", accentDark: "#c4c46c", motif: "blade", glyph: "糧" },
  },

  // Queen Leng Shuang · Frostveil
  lengshuang: {
    rift: "The gauntlets went back on. She received you from the top of her ice throne with the whole silent court between you, said ‘We’ in every sentence and ‘Sect Master’ at the end of each, and dismissed you before the frost on the windows had time to thicken; it was how she had ruled for ten years, and it plainly cost her more now.",
    mended:
      "The gauntlets came off again, one and then the other, and she dropped the ‘We’ in the middle of a sentence and did not go back for it. She had told someone she was hurt and had not had him executed for it, which, she informed you gravely, was a first for the Frost Crown.",
    ties: {
      fengling:
        "War-Queen Feng Ling had been the smoke on Frostveil's border for eleven years, and the author of a correspondence made entirely of insults, every one of which Leng Shuang could quote by season and year. She would not have called it a friendship. She would not have called it anything, and she answered every letter.",
      ruoxi:
        "Bai Ruoxi was a daughter of Frostveil, named a traitor by her own clan elders for refusing to hand her birthright to a destined swordsman, and Leng Shuang knew that story from the inside. Ruoxi spoke as little as the Queen did and trusted no one either, and the Queen found she did not mind the silence when it was Ruoxi's.",
      yingxue:
        "Ying Xue was her ranger, the stubborn thing she had once found half-dead at the mouth of a star-tomb and taken into her service, and one of the very few subjects in Frostveil who had never been afraid of her. The Queen would not have said she was fond of her; she merely noticed when Ying Xue was missing from a room, and sent someone to make sure the brazier was lit.",
    },
    design: { accent: "#1c4c7c", accentDark: "#9cc8f0", motif: "frost", glyph: "霜" },
  },

  // Dugu Xue · last blade of the Dugu Sword Tomb
  duguxue: {
    rift: "She stopped attacking you at breakfast. She met you in the yard with a bare blade and no laugh, sparred in silence when she sparred at all, and for once the Arena's practice posts were left standing; for a woman who had never kept a wound to herself, she was keeping this one very carefully.",
    mended:
      "The breakfast ambushes began again the next morning, harder than before, which was how you knew you were forgiven. She had learned something the Tomb never taught her: that a cut made without steel could heal too, if the one who made it stood there with his guard down.",
    ties: {
      fengling:
        "War-Queen Feng Ling was loud where Xue was flat and gilded where she was torn, a ruler who fought with drums and banners while Xue fought with one sword and no one at her back. Xue did not much like queens, but she knew a fighter when she saw one, and the War-Queen laughed at a good fight exactly the way she did.",
      moqing:
        "Mo Qing was an old blind oracle who sipped his tea and stepped aside from every blow she aimed at him without once turning his head, and to Dugu Xue that made him the most maddening puzzle on the mountain. She did not want to hurt him; she wanted, very badly, to know how he did it, and what was under the blindfold.",
      qinshuang:
        "Qin Shuang was a thunder-sabre who challenged anyone who stood still long enough, and Xue had been waiting for her turn. In the Tomb every duel had ended with one child on the floor, and Xue had never quite learned what to do with an opponent who meant to walk away afterwards, laughing.",
      yanming:
        "Yan Ming had mended every blade Dugu Xue broke since she was fifteen, and taken each one back the way a mother takes a muddy child. She was the nearest thing Xue had to someone who stood beside her without being asked, and Xue, who noticed everything about Yan Ming, had never once said so.",
    },
    design: { accent: "#88193f", accentDark: "#f0a2bf", motif: "plum", glyph: "劍" },
  },

  // Yan Ming · forge-mistress of the Ashen Wastes
  yanming: {
    rift: "The forge went cold, which nobody who knew Yan Ming would have believed. She worked when she had to, without a song and without her big laugh, and when you came to the door the bellows suddenly needed all her attention: steel quenched too fast cracks where no one can see, until one day it shows, and she was showing.",
    mended:
      "The forge was lit again by nightfall, and the laugh came back with it, startled out of her as if she had forgotten where she kept it. She never pretended the crack had not been there; a mended blade that knows where it broke, she said, is worth two that don't, and she trusted you the more for having watched you mend it.",
    ties: {
      duguxue:
        "Dugu Xue had been bringing her broken swords since she was fifteen, and Yan Ming had mended every one without asking why they kept breaking. She was fond of the girl the way a smith is fond of a blade that keeps coming back to the anvil: patiently, warmly, and with a growing suspicion that it was not the steel that needed the work.",
      fengling:
        "Yan Ming had forged War-Queen Feng Ling's war-crown and refused, ever since, to make her a second, which the War-Queen took as a personal insult and the smith as the start of a beautiful friendship. Feng Ling was loud, rude and impossible to embarrass, and Yan Ming had never liked a customer better than one who argued back.",
    },
    design: { accent: "#963210", accentDark: "#f4a37c", motif: "flame", glyph: "鐘" },
  },
};
