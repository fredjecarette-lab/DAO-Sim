// Authored reach-out notes per companion (see ReachOutNote in src/types/companionStory.ts).
// Each companion has 7–8 notes across affection bands (0 → 90). Early notes are polite or
// guarded; late ones are intimate in her (or, for the men, brotherly) own voice. Plot mentions
// are gated with `minChapter` so they never arrive before the story reaches them.
import type { ReachOutNote } from "../../types/companionStory";

export const REACH_OUTS: Record<string, ReachOutNote[]> = {
  // ===================================================================
  // CHAPTERS 1–2 — Cloudpeak & Azure Mist
  // ===================================================================
  linyue: [
    {
      minAffection: 0,
      text: "*A folded note under your teacup, smelling of dried lotus.* “Senior Brother, I left a fever tonic by your door... you didn't eat today. Su Tang counted. Sorry. I mean… please eat.”",
      thought: "Is it strange to worry about a man who looks like nothing could ever hurt him?",
    },
    {
      minAffection: 15,
      text: "*A paper twist of ginger candy, and careful healer's script.* “Teacher Shen Lian says I hover. I said I was only taking your pulse from a distance. She laughed so hard she dropped a pestle...”",
      thought: "I wasn't joking. I can almost feel it from across the courtyard.",
      minChapter: 3,
    },
    {
      minAffection: 30,
      minChapter: 2, maxChapter: 2, notFlag: "conquered_first_realm", text: "“Brother's letters don't sound like him any more. They sound like an old man using his hand. Senior Brother... if you see Feng'er at the tournament, please don't let him turn into someone I have to grieve.”",
      thought: "I keep binding the wound and it keeps opening. Maybe it was never mine to bind.",
    },
    {
      minAffection: 45,
      text: "“Lady Ye Wan'er stopped me in the corridor and said I'd look lovely in red. I sniffed my tea for bitter almond before I drank it. Then I wondered if she meant... your colour.”",
      thought: "She watches me like a cat watches a songbird. Lately the cat looks almost fond.",
    },
    {
      minAffection: 60,
      notFlag: "linyue_anchor_broken",
      text: "“I know there's a black knot in my thread. I know which night it was tied for. Until then... will you let me count your heartbeat tonight? Only to be sure it's steady.”",
      arrive: "*She is sitting on the edge of her bed with two fingers already on her own wrist, as if to compare.* “Sit. Give me your hand.” *She counts under her breath, loses count, starts again, and gives up laughing with her cheek against your palm.* “It’s steady. Mine isn’t. That’s the whole diagnosis.”",
      thought: "It never is steady when I'm the one counting. Neither is mine.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      flag: "linyue_anchor_broken",
      text: "“The knot's gone. I keep touching my wrist where it was, the way you touch a tooth that's stopped aching. There's still a night on the Script's calendar with my name on it. I'd like to spend it somewhere it can't find me. Your room has a very good lock.”",
      arrive: "*She is already in your room when you come in, sitting very straight on the edge of your bed with her medicine satchel on her knees, as if she were here on a house call.* “I checked the lock. Twice.” *She sets the satchel on the floor and does not pick it up again.*",
      thought: "Diagnosis: alive. Prognosis: very much so. Treatment: him.",
    },
    {
      minAffection: 75,
      flag: "ms_linyue_2",
      text: "“{name}.” *The name is underlined twice, crossed out, and written again, firmer.* “I've warmed the healing oils. Your shoulders are a terrible knot of meridians and I refuse to let anyone else untie them.”",
      arrive: "*Her room smells of warm sesame and camphor, and she has a towel folded on the mat and both sleeves tied back.* “Lie down, {name}. Face down. No arguing with your healer.” *Her thumbs find the worst knot on the first try, and she laughs softly when you groan.* “There it is. A whole sect’s worth of other people’s battles, in one shoulder.”",
      thought: "Yun Xi would faint. Su Tang would cheer. I'm not asking either of them.",
    },
    {
      minAffection: 90,
      flag: "ms_linyue_4",
      text: "“I'm wearing the thin lotus robe Su Tang dared me to buy, and nothing under it. My pulse is very fast. Come and diagnose it... I'm not going to apologise this time.”",
      arrive: "*The lotus robe is exactly as thin as Su Tang promised, and she is standing in the lamplight refusing to cover herself with her hands.* “I said I wouldn’t apologise.” *Her voice shakes anyway; her hands, when they find your collar, do not.* “Diagnose me, Senior Brother. Slowly. I want to remember every symptom.”",
      thought: "The girl who was written to die wants, very much, to be alive tonight.",
    },
  ],

  sutang: [
    {
      minAffection: 0,
      text: "*Your cup is refilled before you notice it was empty.* “They say, between you and me, the new Sect Master drinks his tea too hot and his enemies too cold. Three sects are watching your gate. Two of them badly. You didn't hear it from me.”",
      thought: "Nobody notices the girl refilling the cups. He noticed. That's worrying. And nice.",
    },
    {
      minAffection: 15,
      text: "“Han Feng tipped me a whole string of coppers and didn't pinch once, which is why he's my favourite, and Lu Chen tried to tip me with a sword manual, which is why I'm keeping it, it's worth more than his allowance, anyway, the east stair creaks on purpose now, I made it do that.”",
      thought: "If anyone sneaks up on him, the stair tells me first.",
      minChapter: 2,
    },
    {
      minAffection: 30,
      text: "“Xie Wuyou paid a porter double what I pay for the same rumour. Double! I told the porter his mother is disappointed in him. Anyway, between you and me, the fan-man smiles at you like a dog at a butcher's door.”",
      thought: "He pays better. I listen better. We'll see who the Sect Master keeps.",
      minChapter: 3,
    },
    {
      minAffection: 45,
      needs: ["linyue"], text: "“Little Mushroom kissed your sleeve when she thought nobody saw. Somebody saw. Me. I always see. ...I'm not jealous. I'm counting. It's different. Probably.”",
      thought: "I'd burn the Nine Provinces for her. I just wish he'd look at me like she does at him.",
    },
    {
      minAffection: 60,
      text: "“Lady Gu Qingcheng says I price my secrets too cheap. So here's an expensive one: I listen for your footsteps more than I listen for gossip now. That one's free. Don't get used to free.”",
      thought: "Worst trade I ever made. I'd make it again.",
      minChapter: 4,
    },
    {
      minAffection: 75,
      flag: "ms_sutang_4",
      text: "“The kettle's on in my room, not the terrace. Nobody's getting poured for tonight except you. Bring your cup. Or don't; I've a better idea of what to do with my hands, and it isn't pouring.”",
      arrive: "*Her room smells of jasmine and the kettle is, in fact, cold.* “I lied about the tea.” *She takes your cup out of your hand, sets it down without looking, and pulls you in by the sash.* “Between you and me, Sect Master, I’ve been planning this conversation for weeks. It hasn’t got many words in it.”",
      thought: "The Script didn't even give me a name. Tonight I'm writing my own scene.",
    },
    {
      minAffection: 90,
      flag: "ms_sutang_4",
      text: "“No gossip tonight.” *The next lines are short, flat, and underlined.* “None. I want you. Door's open. Come.”",
      arrive: "*The door is open, as promised. She is not gossiping, as promised.* *She is standing in the middle of the room in nothing but her apron, which she unties the moment you step in, and for once Su Tang has nothing at all to say.*",
      thought: "When I stop talking, it's because it matters. He knows that. He's the only one who does.",
    },
  ],

  waner: [
    {
      minAffection: 0,
      text: "“My saint~ you bowed to the Alliance envoy so prettily today I nearly applauded. Do tell me which act he dies in. I'd hate to be fetching wine when it happens.”",
      thought: "Everyone else sees a gentle young master. I see a curtain about to rise.",
    },
    {
      minAffection: 15,
      minChapter: 3, minTale: 2, text: "“Lin Feng's grandpa-in-a-ring whispered him three answers at the tournament. I counted. I could have poisoned the boy, my saint, but how vulgar, when watching you take him apart was so much better theatre. The audience adores a smile before the fall~”",
      thought: "The Script wrote me to drug that boy and die for it. I'd rather watch him trip over his own luck.",
    },
    {
      minAffection: 30,
      needs: ["qingxue"], text: "“The frost saintess practised her seventh form at dawn. I was not watching. I simply happened to be awake, on her roof, with a very good view. Tell her nothing~”",
      thought: "Nine forms. I know all nine. I will deny this under torture.",
    },
    {
      minAffection: 45,
      needs: ["linyue"], text: "“Xie Wuyou insists act three needs a fire. I say it needs a confession. We're both waiting on our director~ And bring the little healer some red silk from me. Don't tell her who sent it.”",
      arrive: "*You find her on the stage of her little theatre with Xie Wuyou’s script in one hand and a candle in the other, threatening both.* “My director! Settle it. Fire, or confession?” *She drops the script and leans on your shoulder.* “You’re right. Both. Act three it is~”",
      thought: "Lin Yue's goodness is genuinely baffling. I keep wanting to see what it does next.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      needs: ["qingcheng"], text: "“Qingcheng and I drank to every man who ever underestimated us. It took all night. Your name came up exactly once, my saint, and we both went quiet. Dreadful. Come and fix it~”",
      arrive: "*She is still at the table with two empty jars and Qingcheng’s cup turned upside down beside her.* “You were the only name that made us go quiet, my saint. Dreadful for my reputation.” *She pats the seat beside her.* “Sit. Make some noise for me~”",
      thought: "My elder sister in villainy looked at me like she knew. She does know. Everyone knows but him.",
      minChapter: 4,
    },
    {
      minAffection: 75,
      minTale: 2, flag: "ms_waner_4", text: "“I'm on your desk. I've moved your ledgers. I'm wearing your outer robe and very little else, and I've written you a scene. Come and learn your lines, my saint~”",
      arrive: "*She is, in fact, on your desk, in your outer robe and very little else, with a page of terrible poetry in her hand.* “Line one.” *She hooks a finger in your collar.* “You come closer. Line two is you not stopping. I wrote the rest in the margins, my saint. Read them with your hands~”",
      thought: "I rewrote that page eleven times. If he laughs at the poetry, I shall make him eat it, slowly.",
    },
    {
      minAffection: 90,
      flag: "ms_waner_4",
      text: "“{name}.” *No tilde. That's how you know.* “Every other man I've played was an audience. Come be my co-author. All night. And don't you dare be gentle with the script.”",
      arrive: "*No tilde, no theatre. She is sitting on the edge of the bed with her hair down and her stage paint washed off.* “Here I am. No mask.” *She draws you down by both hands.* “Co-author me, {name}. And don’t you dare be gentle with the script.”",
      thought: "I climbed his wall the first night. I'd climb every wall in the Nine Provinces to stay.",
    },
  ],

  qingxue: [
    {
      minAffection: 0,
      text: "“Sect Master {surname}. The Alliance requires a report on your conduct. One: you were courteous. Two: you were suspicious for being courteous. Three: I will be watching. That is all.”",
      thought: "He answered every question. No one answers every question. What is he hiding in plain sight?",
    },
    {
      minAffection: 15,
      text: "“The ring on Lin Feng's hand spoke during the tournament. I heard it. You did not look surprised. I would like an explanation, at your earliest convenience, in writing.”",
      thought: "The elders write that his fortune is the Alliance’s concern, and mine. At the tournament I felt nothing for him but cold.",
      minChapter: 3,
    },
    {
      minAffection: 30,
      text: "“Bai Ruoxi and I sparred until dusk. She did not flatter me once. Neither, I note, do you. I find I have come to expect it from both of you.”",
      thought: "Two people on this mountain who never lie to me. One of them is the most dangerous man I have ever met.",
      minChapter: 3,
    },
    {
      minAffection: 45,
      text: "“Ye Wan'er sat on my railing again. She said you would be pleased if I wore my hair down. I have not. I am merely informing you that I considered it, and rejected it. Twice.”",
      thought: "Why did she say it as if she would also be pleased? Why do I care?",
    },
    {
      minAffection: 60,
      minChapter: 4, minTale: 3, text: "“The elders knew. They arrange the Sons of Destiny's glory on purpose. Do not come to comfort me. ...Come anyway. I will be on the east wall.”",
      arrive: "*She is on the east wall, as promised, sword across her knees, watching the Azure Peak road she will never walk again.* “I said do not come.” *She moves over to make room on the stone.* “One: thank you. Two: sit. Three: do not let go of my hand until the wind changes.”",
      thought: "If my faith was in the Alliance, it is gone. If it was in what is right, it has only moved.",
    },
    {
      minAffection: 75,
      text: "“You corrected my stance by touch today. I require you to do it again tonight, in private, so that I may memorise the angle. This is purely a matter of technique.”",
      arrive: "*Her room is cleared like a practice floor, mats rolled back, a single lamp lit.* “The stance.” *She sets her feet and waits for your hands on her waist.* “Correct it.” *You do. She does not move away. Neither, after a while, do you.* “The angle is memorised. Do it again anyway.”",
      thought: "My ears are burning just writing it. He will notice. He always notices.",
    },
    {
      minAffection: 90,
      minTale: 3, text: "“{name}. My sword is on the rack. My hair is down. One: I am not cold. Two: I do not wish to be alone. Three: come and hear the third point in person.”",
      arrive: "*Her sword is on the rack and her hair is down, as written.* “The third point.” *She steps into your arms and says it against your mouth, and you are fairly sure it is not a point about swordsmanship at all.*",
      thought: "I cut my red thread myself. I am choosing where to tie the next one.",
    },
  ],

  luchen: [
    {
      minAffection: 0,
      text: "“Big Brother {surname}! I swept the whole east stair before dawn! Master always said a hero starts with the steps nobody else wants to climb!”",
      thought: "He rebuilt a ruined mountain and sheltered a hunted girl. That's a hero. I don't care what anyone says.",
    },
    {
      minAffection: 15,
      text: "“Senior Han Feng made me carry two boulders up the ridge and called it 'gentle'! My arms are gone, Big Brother! I've never been happier!”",
      thought: "Master would have liked the old drunk. Master would have liked all of this.",
    },
    {
      minAffection: 30,
      text: "“Hua Qian left dead flies in my boots AGAIN. That's eleven times! I think she's warming up to me! Should I leave her flowers? Master always said kindness wears down any blade!”",
      thought: "She's never once actually stabbed me. That's practically friendship.",
      minChapter: 3,
    },
    {
      minAffection: 45,
      text: "“I don't trust that Xie Wuyou, Big Brother. He smiles at all the wrong moments. I'm only saying it because Master always said a brother speaks up even when it's awkward!”",
      thought: "If I'm wrong, I'll apologise. I'm not wrong.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      minChapter: 3, minTale: 3, text: "“Lin Feng's people sent me a letter. They offered me a place at his side and a 'righteous cause'. I burned it. I'm telling you because I don't ever want there to be a secret between us, Big Brother.”",
      thought: "Why did it feel like the letter already knew my name before I read it?",
    },
    {
      minAffection: 75,
      text: "“Little Lin Yue's brother is out there with Heaven at his back. If he ever comes for her, I'm standing in the gate. You don't even have to ask! Brothers don't ask!”",
      thought: "Protect those who can't protect themselves. That oath was never Master's alone.",
    },
    {
      minAffection: 90,
      minTale: 2, text: "“Big Brother. I know you're more than you say. Whatever you are, my sword's yours. Master would've liked you. ...He'd have been terrified of you too. But he'd have liked you!”",
      thought: "The Script wrote me to betray him. I'm going to be the worst-written brother in history.",
    },
  ],

  hanfeng: [
    {
      minAffection: 0,
      text: "*Two taps on a wine gourd outside your door.* “Kid. You walk like a man who's commanded before. Don't tell me where. I'm drinking.”",
      thought: "Seen a lot of young masters. Never seen one carry his shoulders like a general.",
    },
    {
      minAffection: 15,
      text: "“Lu Chen tried to carry two boulders and a speech at the same time. Dropped the speech. Progress. Heh.”",
      thought: "Good boy. Too good. Somebody's going to try to use that.",
    },
    {
      minAffection: 30,
      minChapter: 2, maxChapter: 2, flag: "conquered_first_realm", text: "“Lin Feng at the tournament. Seen that kind of luck before, at Black Reed Pass. Thirty-one good men paid for it. Keep that boy away from our people, Sect Master.”",
      thought: "The smell's the same. Gold on top, blood underneath.",
    },
    {
      minAffection: 45,
      text: "“Bai Ruoxi pushed me back a full step today. Don't tell her I'm proud. She'll start enjoying herself, and then where will we be. Heh.”",
      thought: "Fights like she's got something to prove to a family that threw her out. Know the feeling.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      text: "“Shen Lian says my liver's a war crime. I say it's a veteran. We're settling it on the terrace tonight. Come be the judge, Sect Master. Bring cups.”",
      arrive: "*On the terrace Shen Lian has a cup in one hand and Han Feng’s liver diagram in the other, and he is losing the argument loudly.* “Judge!” *They both turn to you.* “Tell her a veteran liver deserves a pension, not a funeral.” *You rule for the liver. Shen Lian pours you the deciding cup and calls you a coward.*",
      thought: "First time in twenty years I've had friends instead of drinking partners.",
      minChapter: 3,
    },
    {
      minAffection: 75,
      minChapter: 3, minTale: 3, text: "“Passed Xie Wuyou on the stair today. Neither of us said a word. Used to be because I hated him. Now I'm not sure what the silence is for. You know anything about that, Sect Master?”",
      thought: "Some silences you keep because the words would cost too much. Can't tell yet whether that one's his or mine.",
    },
    {
      minAffection: 90,
      text: "*The gourd sloshes outside your door.* “Commander. Thirty-one cups at Black Reed Pass. Tonight I'm pouring a thirty-second, for the man who gave this old dog something worth guarding again. Drink it with me.”",
      arrive: "*He is sitting on your step with the gourd and thirty-two cups lined up on the stone, thirty-one of them upside down.* “For the lads at Black Reed.” *He fills the last one and hands it to you.* “And this one’s for you, Commander. Drink it slow. I waited twenty years to pour it.”",
      thought: "A full belly holds the line. A full heart holds it longer.",
    },
  ],

  yunxi: [
    {
      minAffection: 0,
      text: "“Young Master {surname}, the mist over Azure Mist has been restless since you rebuilt that gate of yours; I thought you ought to know that the valley has noticed you, and so, regrettably, have I.”",
      thought: "He speaks as though he were older than me. He cannot be. And yet.",
    },
    {
      minAffection: 15,
      needs: ["linyue"], text: "“Little Yue writes that you feed her and scold her when she forgets to sleep. I spent ten years failing at both. Thank you, Sect Master, and please do not let it go to your head; it is already a very composed head.”",
      thought: "I raised her as well as a solitary saintess could. It seems someone else is finishing the work.",
    },
    {
      minAffection: 30,
      minChapter: 2, maxChapter: 2, text: "“Feng'er came to my spring again with that ring whispering on his hand, and he looked at me the way the old soul told him to look. I sent him away. I should like, very much, to stop being written as anything to a boy I once bandaged.”",
      thought: "A romance I never consented to. The horror of it is how patiently Heaven waits.",
    },
    {
      minAffection: 45,
      text: "“Chi Lian sent me steam-pearls with a note implying my mist is 'damp and middle-aged'. I have composed a reply of perfect courtesy. Would you read it before I send it? I should like it to sting.”",
      thought: "A century of politeness with that demoness. I had forgotten how much I enjoy it.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      text: "“I let the mist drift to Cloudpeak last night. It found you on the balcony and would not leave. Forgive it; it has been a century since it wanted to touch anyone, and it no longer remembers how to be polite.”",
      thought: "I buried a hundred years of wanting with my friends. Something is digging.",
    },
    {
      minAffection: 75,
      text: "“You speak to me like someone older than I am. Tonight I would rather you did not speak at all. My spring is warm, Sect Master, and I have sent the attendants home.”",
      arrive: "*The Azure Mist spring is warm and silent; even the attendants’ lanterns are gone.* *Yun Xi sits on the far rock with the mist curled around her shoulders like a shawl she is thinking of taking off.* “I asked you not to speak.” *She holds out her hand.* “So come here, and don’t.”",
      thought: "My anger is a drop in temperature. I did not know my desire would be the opposite.",
    },
    {
      minAffection: 90,
      text: "“A hundred years I kept the mist and kept myself. I have decided to stop. Come to the spring; I am wearing nothing but the mist, and the mist has been told it may leave when you arrive.”",
      arrive: "*The mist has been told it may leave when you arrive, and it does, slowly, curl by curl, like a curtain being drawn the wrong way.* *Yun Xi waits in the water and does not look away.* “A hundred years, Sect Master. I am done keeping myself.”",
      thought: "Slow, and certain. I have never been anything else. He will learn what that means.",
    },
  ],

  // ===================================================================
  // CHAPTER 3 — Crimson Gorge & the early sect
  // ===================================================================
  shenlian: [
    {
      minAffection: 0,
      text: "“Child, your meridians run like an ancient's wearing a body ten days new. Medically fascinating. Come to the Alchemy Hall and let me be appalled properly.”",
      arrive: "*She has you on the examination couch before you are through the door, one cold hand on your sternum, one on your wrist.* “A grandfather’s meridians in a boy’s body.” *She frowns, then laughs.* “I said I’d be appalled properly, child. I am. I’ll need to see you again. Often.”",
      thought: "Either he's a prodigy or a corpse that forgot to lie down. I want to find out which, personally.",
    },
    {
      minAffection: 15,
      text: "“Lin Yue took her first pulse without blushing today. I'm so proud I could scream. Don't let her take yours, little Sovereign; she'll lose count again and blame my teaching.”",
      thought: "That girl has hands made to heal. Somebody has to teach her to use them on herself, too.",
    },
    {
      minAffection: 30,
      text: "“Han Feng's liver and I are no longer on speaking terms. I am, however, still on drinking terms with Han Feng. Medicine is complicated. Come help me treat him tonight.”",
      arrive: "*Han Feng is propped against the furnace with a cup in his hand and a look of betrayal on his face.* “He hid the gourd under my mortar,” *Shen Lian says*. “Hold him down, little Sovereign. I’m pouring my tonic in his wine, and then I’m drinking the rest of the wine with you.”",
      thought: "Old soldiers and exiled alchemists. We collect at his mountain like flotsam on a good shore.",
    },
    {
      minAffection: 45,
      text: "“Yao Ling ate a reagent again. She is older than me and she ate a reagent. Little Sovereign, if I go grey, I am sending you the bill, itemised.”",
      thought: "Eighty years with that mushroom and I still wouldn't trade her for the Nine-Phoenix Cauldron.",
      minChapter: 5,
    },
    {
      minAffection: 60,
      text: "“Gu Wen writes that a boy named Mu Qingyang is boasting of a cauldron that fell from heaven, and that it hums like an old friend. Come and sit with me tonight, child. I'd rather not think about which friend. Clinically.”",
      arrive: "*She has two cups poured and her notes on Mu Qingyang’s cauldron weighted down with a pestle, face down.* “Sit, child. Don’t ask.” *She leans her shoulder against yours and leaves it there.* “Tell me something boring. Clinically boring. I want to hear your voice, not think.”",
      thought: "Ling Su's cauldron was lost in a landslide. Lost. Cauldrons don't fall from heaven. I keep telling myself so.",
      minChapter: 5,
      maxChapter: 5,
    },
    {
      minAffection: 75,
      text: "“I have a dual-qi elixir that needs two cultivators and one very warm furnace. The furnace is lit. My door is unlocked. Bring your meridians, little Sovereign. All of them.”",
      arrive: "*The furnace is lit and the door is, as promised, unlocked.* *The elixir steams in a cup between two cushions, and Shen Lian is lying on one of them with her collar already loose.* “Two cultivators, child, one furnace. Sit down. I’ll guide your meridians.” *Her hand slides inside your robe.* “All of them.”",
      thought: "The elders called it indecent. They never tried it with the right partner.",
    },
    {
      minAffection: 90,
      text: "“My fingers at your collar, yours at mine. No lesson, no ledger, no excuse about research. Come to bed, {name}. I'll call it medicine in the morning.”",
      arrive: "*No lesson on the table, no ledger, no excuse. Only Shen Lian, her fingers already at your collar.* “Come to bed, {name}.” *She draws the curtain herself.* “I’ll call it medicine in the morning.”",
      thought: "Twenty years of being called shameful. One night with him and I've never felt less ashamed in my life.",
    },
  ],

  ruoxi: [
    {
      minAffection: 0,
      text: "“Arena. Dawn. Bring a sword.”",
      arrive: "*Dawn on the arena. She is already there, sword drawn, breath smoking.* “You came.” *She salutes.* “Good. Now I find out what you are.” *Afterwards, flat on her back on the cold stone, she finds out, and lies there counting the dawn clouds aloud until she has the breath to say “Again.”*",
      thought: "He did not lose. I did not lose. I have not decided what happened.",
    },
    {
      minAffection: 15,
      text: "“Three exchanges yesterday. I lost three. Again tonight. Do not hold back. If you hold back, I will know.”",
      arrive: "*She is waiting at the arena edge with her sleeves tied back.* “Three exchanges. Do not hold back.” *You don’t. She loses all three, and the third is so close that she stands too near you afterwards, breathing hard.* “Again tomorrow.”",
      thought: "He holds back anyway. I can feel the edge he isn't using. Infuriating.",
    },
    {
      minAffection: 30,
      text: "“Qin Shuang's letter came. Fourteen insults. I counted. I am writing fifteen back. You may correct my grammar. Not my insults.”",
      thought: "Three years of letters. I have kept every one. Irrelevant.",
    },
    {
      minAffection: 45,
      text: "“Han Feng. One full step. Last month. Su Qingxue. Silent spar, two hours. Neither flattered me. Neither do you. That makes three. I am keeping count.”",
      thought: "Three people I trust. Forty-seven people I have beaten. The numbers are getting better.",
    },
    {
      minAffection: 60,
      minChapter: 6, maxChapter: 6, minTale: 2, text: "“Qin Haoran is in Frostveil. With my clan's art. I will not go alone. If I go, I go with you. That is all.”",
      thought: "They gave my inheritance to a stranger in the snow and called it his luck. I will take it back. Not alone.",
    },
    {
      minAffection: 75,
      text: "“You wiped the sweat from my throat yesterday. I allowed it. Do not mention it. Spar tonight. No armour. If I win, you stay. If you win, you stay. Those are the terms.”",
      arrive: "*No armour, as written. A thin practice shirt and a scowl.* “Terms stand.” *She attacks like a winter storm and ends the bout in your arms, sweat-dark hair against your throat.* “I lost.” *She does not let go.* “So. You stay.”",
      thought: "Martial principle: when you cannot win the exchange, change the exchange.",
    },
    {
      minAffection: 90,
      text: "“One compliment. Only one. You are the strongest thing I have ever wanted. Now come here before I take it back.”",
      arrive: "*She is at the window when you come in, and she does not turn round.* “I said one compliment. I meant it.” *Then she turns and crosses the room in three strides and takes your face in both hands.* “That’s all the talking. Done.”",
      thought: "There. It hit like a blow. Good.",
    },
  ],

  mingyue: [
    {
      minAffection: 0,
      text: "“You're a low C, darling. Deep, steady... and something underneath I can't find the bottom of. Come to the pavilion and let me tune you.”",
      arrive: "*The pavilion is lit and her pipa is already in her lap.* “Sit there. No, there, where I can hear you breathe.” *She plays a scale, watching your face, and stops on one note with a slow smile.* “Found it. Low C. I knew it.”",
      thought: "Every man I've met sounds like a string. He sounds like the whole instrument.",
    },
    {
      minAffection: 15,
      text: "“Chu Tianming serenaded me in the Gorge today. His charm sounds like a cracked string in a wet room. I've never wanted so badly to be deaf, darling.”",
      thought: "The Script wants me grateful to that sour chord. I'd sooner swallow my plectrum.",
    },
    {
      minAffection: 30,
      text: "“Bai Ruoxi's glaive clanged through my entire afternoon practice. I played a dirge at her. She didn't notice. Tragic, really. Come console me with your ears.”",
      arrive: "*She is draped across the pavilion bench with the back of her wrist on her brow.* “Darling. Finally. I have suffered a whole afternoon of glaive practice.” *She puts her head in your lap.* “Console me. Ears first, then the rest of you, at your leisure.”",
      thought: "She counts her strikes in perfect rhythm. I'll never tell her it's almost a song.",
    },
    {
      minAffection: 45,
      text: "“Su Tang asked about the songs I never send. I lied to her. She heard it anyway; she always does. Darling... don't ask. Unless you want the truth in a minor key.”",
      thought: "Eighteen years of 'sister'. One word I never dared to sing.",
    },
    {
      minAffection: 60,
      minChapter: 4, notFlag: "bond_mingyue_complete", text: "“Liu Qing is in the Jade Metropolis. Four years of silence, and I still tune my pipa to her voice. You've met her. Tell me: did she sound like she missed anyone?”",
      thought: "If he says yes, I'll weep. If he says no, I'll know he's lying. He doesn't lie. Oh no.",
    },
    {
      minAffection: 75,
      text: "“I'll sit across your lap between verses tonight and tell you which note your heart skips to. I already know the answer, darling. I just like hearing it played.”",
      arrive: "*She has kept her promise: between the third verse and the fourth she is in your lap, the pipa set aside, her ear against your chest.* “There. That skip.” *She smiles without lifting her head.* “That’s the one I wanted to hear, darling.”",
      thought: "Chi Lian calls me her nightingale. Tonight I'd like to be somebody's something else.",
    },
    {
      minAffection: 90,
      text: "“No pipa tonight. Just a silk robe slipping off one shoulder and the only song I know by heart. Come and hear it played on you, {name}.”",
      arrive: "*No pipa. Silk sliding from one shoulder, and her voice, low, singing the only song she knows by heart.* *She sings the last line against your mouth and doesn’t finish it.*",
      thought: "Perfectly in tune. Bottomless. I've stopped trying to find the floor.",
    },
  ],

  huaqian: [
    {
      minAffection: 0,
      text: "“Attempt three. Tea was cold.”",
      thought: "He caught the blade between two fingers. Then offered tea. Insane. Interesting.",
    },
    {
      minAffection: 15,
      text: "“Attempt seven. You moved. Rude.”",
      thought: "He wasn't asleep. He's never asleep. Wants me to know it.",
    },
    {
      minAffection: 30,
      minTale: 2, maxTale: 3, text: "“Shen Lian slowed the poison. Brought her ghost-orchid. Said nothing. ...Thank you.”",
      thought: "Three moons. Then the poison finishes the contract. Or someone finishes the poison.",
    },
    {
      minAffection: 45,
      text: "“Seal is gold-threaded. Upper Realm. Someone above wants you dead. Annoying. You're mine to kill.”",
      thought: "Xie Wuyou read the cipher and went pale. He doesn't go pale.",
    },
    {
      minAffection: 60,
      needs: ["waner"], text: "“Lu Chen's boots. Fly twelve. He thanked me. Concerning. Wan'er says I'm romantic. Gagged her. Lovingly.”",
      thought: "Too many people here like me. Bad for business. Good for... something.",
    },
    {
      minAffection: 75,
      text: "“Attempt forty. No blade. Roof. Now. Bring wine.”",
      thought: "Cold blade or warm hip. He never knows which. Tonight it is a roof, his shoulder and his wine. Enough. For now.",
    },
    {
      minAffection: 90,
      minTale: 4, text: "“Contract void. Still coming. Every night. Leave the window open. Wear less.”",
      thought: "Bought at six. Numbered. Tonight I have a name. He says it.",
    },
  ],

  xiewuyou: [
    {
      minAffection: 0,
      text: "“My lord. The Annals of Ash say a wise man counts his enemies before his blessings. I have counted yours. It is a most encouraging number.”",
      thought: "He said 'you were right'. Three words. I have been his ever since, as a blade is a hand's.",
    },
    {
      minAffection: 15,
      needs: ["waner"], text: "“Lady Wan'er insists act three needs a confession. I insist it needs a fire. We await your casting vote, my lord. I suspect you will choose both.”",
      thought: "She makes my traps beautiful. He makes them inevitable. I merely draw the lines.",
    },
    {
      minAffection: 30,
      text: "“I have reviewed the records of Lin Feng's luck, my lord, and of what became of it. Remarkable: rain on a single field, for years. The Annals of Ash say let the leek grow tall, then harvest at dawn. I note, with professional envy, that you seem to have read them.”",
      thought: "The Annals of Ash do not exist. He knows. He quotes them back to me anyway.",
    },
    {
      minAffection: 45,
      text: "“Han Feng glared at me across the courtyard again. He does not yet know I am the reason he has a neck to glare with. I prefer it that way, my lord. Please do not tell him.”",
      thought: "One altered order, twenty years ago. The only kindness in my Ledger. I will not spend it on gratitude.",
      notFlag: ["hanfeng_learned_exile_truth", "xiewuyou_faced_hanfeng"],
    },
    {
      minAffection: 60,
      text: "“Lady Gu Qingcheng's ledgers and my burned archive are two halves of one proof. I have not been so happy since my house burned. ...Forgive me, my lord. That was a joke. Mostly.”",
      thought: "Proof is a small revenge. A Sovereign who uses it is a large one.",
      minChapter: 4,
    },
    {
      minAffection: 75,
      minChapter: 5, maxChapter: 5, text: "“The Correction at your Golden Core. Lightning from a cloudless sky. I know that lightning, my lord; it took my wife and my son. Permit me to stand at your door when it comes.”",
      thought: "I could not stop it then. I will watch it fail now.",
    },
    {
      minAffection: 90,
      text: "“I sat with my back to the door tonight, my lord, because you were in the room. I have not done so in twelve years. I wished you to know.”",
      thought: "The Annals of Ash say nothing on this. I shall have to write the line myself.",
    },
  ],

  chilian: [
    {
      minAffection: 0,
      text: "“Boy. You walked into my steam without flinching. Do it again; I wasn't watching closely enough the first time.”",
      thought: "Endless men who sweat and stammer. This one looked at me like I was the one being appraised.",
    },
    {
      minAffection: 15,
      text: "“Chu Tianming sent me a poem. Peach blossoms, destiny, my 'untamed heart'. I fed it to the spring. Come and watch it boil, boy.”",
      arrive: "*The poem is already in the spring, bubbling, the ink rising off it in red ribbons.* “Look at it, boy. ‘Untamed heart.’” *She cackles and pulls you down to sit on the warm rocks beside her.* “Stay and watch it dissolve. Then stay a while longer.”",
      thought: "The Script thinks I need a leash. It has clearly never met me.",
    },
    {
      minAffection: 30,
      text: "“My nightingale sings sweeter since she went to your mountain. If anyone so much as brushes Ming Yue's sleeve without her leave, tell me, boy. I have hot water and a very long memory.”",
      thought: "Six years of songs in my steam. I pay her in pearls. I'd pay in heads, if asked.",
    },
    {
      minAffection: 45,
      needs: ["waner"], text: "“Yun Xi's mist drifted toward my springs again. I sent back steam with a curtsey in it. A century and she still can't tell when I'm flirting. Wan'er says it's tragic. Wan'er is right.”",
      thought: "Mist and steam. Same water, different temper. Mine is better.",
    },
    {
      minAffection: 60,
      notFlag: "chilian_answered_chiyue", needs: ["chiyue"], text: "“I heard her voice in the steam again. The old woman's. I didn't answer. Don't make me talk about it, boy. Come and make me forget it.”",
      arrive: "*She is in the spring up to her chin, eyes closed, jaw tight.* “Don’t ask.” *You don’t. You sit on the edge with your feet in the water, and after a long breath her hand comes up out of the steam and closes on your ankle and holds on.*",
      thought: "She tore the sky. She couldn't spare a word for my mother. I won't spare one for her.",
    },
    {
      minAffection: 75,
      text: "“One leg over the rim. Water's hot. I've been beckoning you for a very long time, boy, and I'm still deciding whether you've earned the reason why.”",
      thought: "Who looks away first, who kneels, who asks. I never used to lose. I am losing.",
    },
    {
      minAffection: 90,
      text: "“Fine. You win. I asked first. Get in the water before I change my mind and make you kneel for it instead. ...Or kneel. I'm generous tonight.”",
      arrive: "*She is standing in the spring with her arms folded and the water steaming round her waist.* “I asked first. Remember that, boy.” *Then, impatient, she grabs your sash and pulls you in, clothes and all.*",
      thought: "I picked my own opponent. The Script can watch from the rim.",
    },
  ],
  // ===================================================================
  // CHAPTER 4 — Jade Metropolis
  // ===================================================================
  qingcheng: [
    {
      minAffection: 0,
      text: "“Sect Master. A sample of my wares, free of charge: three sects have priced your head. None of them correctly. Shall we discuss terms?”",
      thought: "Everything has a price. I have not yet worked out his. That is either a bargain or a disaster.",
    },
    {
      minAffection: 15,
      text: "“The Upper Tribunal has opened a file on Cloudpeak. I know because I taught their clerk to write. The interest on this information is one dinner, Sect Master. Payable tonight.”",
      arrive: "*Dinner is set in her private room: three dishes, one candle, and a thin file tied in black ribbon beside your plate.* “The interest, my lord.” *She pours your wine.* “And the principal is that I wanted an evening with you. That part isn’t for sale.”",
      thought: "Patriarch Cang's ink, Patriarch Cang's clerks. I can still read his handwriting in my sleep.",
    },
    {
      minAffection: 30,
      text: "“Su Tang priced a secret correctly today. Her first. I bought her silk and myself wine. You may have the receipt, Sect Master; I keep two copies of everything.”",
      thought: "A maid nobody sees. I was a concubine nobody touched. We understand each other.",
    },
    {
      minAffection: 45,
      minTale: 1, maxTale: 1, text: "“There is an entry in the Tribunal's oldest ledger, copied forward for ten thousand years: 'Cloudpeak: Corrected'. My lord, I don't like debts I can't read. Do you know who wrote it?”",
      thought: "He went very still. Only for a breath. I have built a career on breaths like that.",
    },
    {
      minAffection: 60,
      needs: ["waner"], text: "“Wan'er and I drank to every man who ever underestimated us. You were not on the list. We were disappointed; we'd poured you a cup. Xie Wuyou's cipher for tonight is 'plum'. Burn this.”",
      thought: "My younger sister in villainy has fallen for him. So, I suspect, have I. Bad business. Excellent wine.",
    },
    {
      minAffection: 75,
      needs: ["huaqing"], text: "“The Empress who gave me away at sixteen is within reach now. I find I want your hand on my wrist when I see her. Collateral, my lord. In case I forget myself.”",
      thought: "Nine years copying a Patriarch's ledgers because she traded me for a decade of peace. I kept a page for her. It is very long.",
      minChapter: 9,
    },
    {
      minAffection: 90,
      text: "“I've drafted terms for tonight. Clause one: you are mine. Clause two: you may rewrite clause one, with your mouth, at length. I am waiting in the Phoenix Room to countersign.”",
      arrive: "*The Phoenix Room is lamplit and the terms are laid out on the table in her best hand.* “Clause one.” *She is wearing nothing but her seal ring.* “Rewrite it, my lord. At length. I’ll countersign wherever you like.”",
      thought: "I have never let anyone own me. I never said anything about the other way round.",
    },
  ],

  zhaolinyu: [
    {
      minAffection: 0,
      text: "*An abacus bead clicks before the first line.* “Noted: Cloudpeak's Sect Master did not haggle. Suspicious. I've opened a ledger page on you. It's very empty. Let's fix that.”",
      thought: "A man who doesn't haggle either has nothing or knows the price already. He doesn't have nothing.",
    },
    {
      minAffection: 15,
      text: "“Fang Yi appraised a cracked teapot at my auction and it turned out to be a dragon vessel. Again. Ninth time this year. Into the Ledger of Impossible Luck it goes.”",
      thought: "My father hanged himself under debts like that. I'm going to find out who's collecting.",
      maxChapter: 4,
    },
    {
      minAffection: 30,
      text: "“Bai Zhan refuses to let me pay for his drinks. Ten years of refusing. I've started billing him for the refusals. He pays those. Let's call it a family arrangement.”",
      thought: "He swore over my father's body. Every coin I owe him, I can't pay.",
    },
    {
      minAffection: 45,
      text: "“Princess Feng Zhi raised the harbour tax again. Let's call it a declaration of war. I'll be in a mood tonight, Sect Master. Bring something worth the price of my patience.”",
      arrive: "*She is pacing her counting room, abacus clacking under her fingers like hail.* “Feng Zhi. Again. The harbour tax.” *You set a jar of plum wine on her ledger.* *She stops, looks at it, looks at you.* “Let’s call it worth the price. Sit. Let me be angry at you instead. It’s nicer.”",
      thought: "She owns the city; I own its gold. If he chooses her, I'll raise the price of everything she eats.",
    },
    {
      minAffection: 60,
      text: "“You read my father's ledger back to me today. Columns I never showed anyone. I don't know the price of that. ...I stopped counting for a whole hour.”",
      thought: "Someone finally offered me the other side of the trade. I don't know how to sign it.",
    },
    {
      minAffection: 75,
      text: "“Interest on my affection is now due. Payment in kisses, itemised aloud. I'll be in the Vault after closing, abacus in hand and very little else. Come settle your balance.”",
      arrive: "*The Vault after closing: rows of locked drawers, one lamp, and Zhao Linyu in a silk shift with the abacus in her lap.* “Itemised, Sect Master. Aloud.” *She slides one bead across.* “One. Go on. I’ll count every one you owe.”",
      thought: "Liu Qing says I'm finally pricing myself. She's wrong. I'm finally spending.",
    },
    {
      minAffection: 90,
      text: "“No abacus tonight. No terms. I want you. That's all. ...Short sentence. You know what that means.”",
      arrive: "*No abacus. No ledger. She is waiting at her door and pulls you through it before you can speak.* “Short sentences.” *She kisses you.* “That one too.”",
      thought: "I stopped counting. Let him count instead. Every one.",
    },
  ],

  liuqing: [
    {
      minAffection: 0,
      text: "“Patron. I sold your plans to Fang Yi before dawn, and he walked into every trap they held. Shall we say... I'm curious what you'd like me to sell next? Mm.”",
      thought: "He let me. Who lets a courtesan sell him? Someone who's already bought the buyer.",
      maxChapter: 4,
    },
    {
      minAffection: 15,
      text: "“Fang Yi thinks I'm his lucky little bird. His tips, his treasures, his 'chance' meetings: all through me. Shall we say I've begun charging him for the song?”",
      thought: "Every secret I gather runs downhill to that boy. As if I were a pipe. I am nobody's pipe.",
      maxChapter: 4,
    },
    {
      minAffection: 30,
      needs: ["qingcheng", "zhaolinyu"], text: "“Qingcheng and I traded ciphers over tea; Linyu paid for the tea; and someone I won't name paid for the rumours. Do you know what's rarer than a secret, patron? A man who doesn't need mine.”",
      thought: "Three friends, two spymistresses and one heiress. And him, who listens better than all of us.",
    },
    {
      minAffection: 45,
      text: "“Ming Yue played on your roof tonight. I recognised the song; I taught it to her when she was nine. Patron... why does it still sound like it's meant for me? Mm?”",
      thought: "I paid for her freedom and let her think we paid together. Eighteen years. One unspoken thing.",
    },
    {
      minAffection: 60,
      needs: ["lengshuang"], text: "“The Snow Queen called me a flatterer by trade. So I shan't flatter her, on principle, and I shall wear my most indecent silk to her next audience, also on principle. Escort me, my dear?”",
      thought: "Leng Shuang looks at warmth like an accusation. Someone should hand her some.",
      minChapter: 6,
    },
    {
      minAffection: 75,
      text: "“A note in your sleeve tonight, my dear. Half intelligence, half... well. Read it aloud at the banquet if you dare. Shall we say the Inner Pavilion, after? Bring your appetite, your discretion and your hands.”",
      arrive: "*The Inner Pavilion, after the banquet: one lantern and Liu Qing on the cushions with your note open in her hand.* “You didn’t read it aloud, patron.” *She folds it and tucks it in her collar.* “Mm. Then you’ll have to come and get it.”",
      thought: "He always reads the wrong half aloud. I've stopped believing that's an accident.",
    },
    {
      minAffection: 90,
      text: "“Three things undone tonight: my door, my sash, my promises. Shall we say now, my dear? Mm. Now.”",
      arrive: "*Her door, undone. Her sash, undoing.* “Shall we say now?” *She does not wait for terms.*",
      thought: "The most expensive conversation in the Metropolis, and I'm giving it away. To him. Only him.",
    },
  ],

  baizhan: [
    {
      minAffection: 0,
      text: "*A nod first, words second.* “Captain. Gate's quiet. Road's long. Thought you should know.”",
      thought: "Doesn't talk much. Doesn't need to. My kind of captain.",
    },
    {
      minAffection: 15,
      needs: ["zhaolinyu"], text: "“Miss Zhao tried to pay my wages twice this month. Made her stop. Thirty-eight nicks on the spear now. Want one story? Only one. Rules.”",
      thought: "Old merchant Zhao took in a lame cavalryman. I owe that house more than a spear.",
    },
    {
      minAffection: 30,
      text: "“Fang Yi looked at my spear today like he already knew it'd break. It won't. Don't care what's written, Captain.”",
      thought: "Felt the cold on the back of my neck. Like a tide pulling. Held my ground anyway.",
      maxChapter: 4,
    },
    {
      minAffection: 45,
      text: "“Han Feng and I shared the gourd last night. Didn't say much. Didn't need to. Thanks for the mountain, Captain.”",
      thought: "Two old soldiers and a silence. Best company I've had in years.",
    },
    {
      minAffection: 60,
      text: "“My brother's letter. Bai Ke's. Ten years and I can't read past the first line. ...Would you sit with me while I try?”",
      arrive: "*He has the letter open on his knee and his thumb over the first line.* “Captain.” *He reads it aloud, the only line he has: ‘Big brother, the food's late again.’ Then his thumb stops, and stays stopped.* *After a while he folds the letter along its old creases and puts it back over his heart.* “Not tonight. When I'm ready, you read me the rest. Deal?”",
      thought: "Ten years and I still stop at the food. Captain didn't push. Next time.",
    },
    {
      minAffection: 75,
      text: "“The marshal. Yan Feiyan. My brother marched under him to the Iron Gate. I've questions, and a spear. Stand beside me when I ask them, Captain.”",
      thought: "Wanted a bigger word than Captain. Not mine to use yet. Road rules: you swear it first.",
      minChapter: 6,
    },
    {
      minAffection: 90,
      minChapter: 7, minTale: 3, flag: "ms_baizhan_4", text: "“Tie Shan's here. Twenty years and he still knocks twice on everything. Road's long, Brother. Glad I'm walking it with you.”",
      thought: "Black thread, he said. Marked to die guarding a convoy nobody remembers. I'm still here. So's he.",
    },
  ],

  fengzhi: [
    {
      minAffection: 0,
      text: "“We observed you at the Lantern banquet. You were the only guest who did not look surprised when the knife came. We should like to know why.”",
      thought: "I hired the assassins myself. He looked at me as though he knew. Perhaps he did.",
    },
    {
      minAffection: 15,
      text: "“Fang Yi saved Our life by tripping. It is decreed that he never trip near Us again. You may enforce this personally, Sect Master.”",
      thought: "The Script wanted my heart for a boy who stumbles into miracles. My heart has taste.",
    },
    {
      minAffection: 30,
      needs: ["zhaolinyu"], text: "“The heiress Zhao has paid her harbour tax in copper coins. Forty thousand of them. In barrels. We are... impressed. Do not tell her.”",
      thought: "Two queens of one city. If she ever stopped fighting me I'd be bored to death.",
    },
    {
      minAffection: 45,
      needs: ["qingcheng"], text: "“Qingcheng and I toasted to walking out of palaces. She asked whom I would walk back into one for. I said nothing. I tapped my seal against my lips. She laughed at me.”",
      thought: "Liu Qing will have sold that to him by morning. Good. Saves me saying it.",
    },
    {
      minAffection: 60,
      needs: ["huaqing"], text: "“The Empress of the Upper Heavens. I mean to study her, then surpass her. Come to the observatory and help me read the stars above her throne.”",
      arrive: "*The observatory dome is open and the star maps are pinned flat with jade weights.* “There. The Cloud Throne’s stars.” *She stands very close to point.* “We mean to surpass her, Sect Master. Tonight We only mean to stand here, with you, and look.”",
      thought: "Exiled for being cleverer than two princes. He is cleverer than me. I have never enjoyed anything more.",
      minChapter: 9,
    },
    {
      minAffection: 75,
      text: "“My golden hairpin has come loose, and every attendant is dismissed. I will not decree what happens next. I would rather you decided.”",
      arrive: "*The golden hairpin lies on the table. Her hair is down. The attendants are gone.* “I said I would not decree.” *She takes your hand and puts it at her waist and leaves it there.* “I am waiting for your decision.”",
      thought: "'I'. Not 'We'. He will notice. He always notices.",
    },
    {
      minAffection: 90,
      text: "“It is decreed… no. I. I want you here tonight. Not as a subject, not as an ally. Come up the spire, {name}. The star maps can wait until dawn.”",
      arrive: "*The spire is cold and starlit and the maps are rolled away.* “No decree.” *She takes off her crown herself and sets it on the star table.* “Only me, {name}. Stay until dawn.”",
      thought: "A predator with excellent manners, just like me. Tonight neither of us needs the manners.",
    },
  ],

  // ===================================================================
  // CHAPTER 5 — Bamboo Sanctuary
  // ===================================================================
  yaoling: [
    {
      minAffection: 0,
      text: "“Sunlight! You walked past the herb terrace and three of my seedlings leaned toward you. Mm-hm! I'm reporting it. Officially. To you.”",
      thought: "Plants don't lie. They lean toward what keeps them alive.",
    },
    {
      minAffection: 15,
      text: "“Teacher Shen Lian says I can't eat reagents. I'm three hundred! When I was a sprout this valley was a swamp! ...Okay, I'll stop eating them. Mostly.”",
      thought: "She's a hundred and sixty years younger and she bosses me around. I love it. Don't tell her.",
    },
    {
      minAffection: 30,
      text: "“Gu Wen nagged me about shoes again. He's very sweet. I'm older than his great-grandmother! I wore one shoe as a compromise. Lin Yue says that's not how compromises work.”",
      thought: "Humans worry so much about feet. Roots are much more sensible.",
    },
    {
      minAffection: 45,
      text: "“I watered the bamboo outside Xiu Yin's window twice today. Bamboo needs lots of water. Mm-hm. ...Does bamboo need that much water, Sunlight? Be honest. Actually don't.”",
      thought: "Her flute makes my leaves rustle. I should look that up. In a book. Later.",
    },
    {
      minAffection: 60,
      minChapter: 5, maxChapter: 5, text: "“That cauldron in the Sanctuary hums at me like a hungry man looks at a meal. I've been too polite to say anything. I'm saying it to you. I don't want to be a pill, Sunlight.”",
      thought: "‘The most beautiful sacrifice of the era.’ I'd rather be the most annoying survivor.",
    },
    {
      minAffection: 75,
      text: "“The salve's warm. Lie down. I'll do your shoulders. And your back. And... I'll just keep going until you tell me I'm finished. Don't tell me I'm finished.”",
      thought: "Three centuries old and my ears go pink. Ridiculous. Wonderful.",
    },
    {
      minAffection: 90,
      text: "“Sunlight, I've grown toward the light for three hundred years. Tonight I want to bloom. Come to the terrace. I'm not wearing any leaves.”",
      arrive: "*The terrace is in moonlight and every bud on it has opened at once.* *Yao Ling stands among them wearing no leaves at all, laughing, a little frightened.* “I bloomed, Sunlight.” *She holds her arms out.* “Come closer. Mm-hm. Closer.”",
      thought: "When I was a mushroom nobody picked me for myself. He did. All of me.",
    },
  ],

  xiuyin: [
    {
      minAffection: 0,
      text: "“Your thread is the blank line in every array I draw. I find it… mm. Interesting. Precise term: anomalous.”",
      thought: "Heaven writes everything. It did not write him. I have to know why.",
    },
    {
      minAffection: 15,
      needs: ["xuanji"], text: "“Grandmother sends soup to my tower every evening. Tonight she sent two bowls, and a note that said 'for the anomaly'. I believe that is an instruction.”",
      arrive: "*Two bowls of soup steam on the low table in her tower; the second has a slip of paper tucked under it.* “For the anomaly.” *Xiu Yin turns red to the ears.* “Mm. Grandmother… is a strategist. Please sit. The soup is… good. I am not… good at this.”",
      thought: "She hasn't meddled since Grandfather died. She is meddling. It's… mm. Nice.",
    },
    {
      minAffection: 30,
      text: "“Gu Wen spoke for my teacher at the tribunal when nobody else would. I have still not thanked him. Could you… mm. Teach me the shape of the words?”",
      thought: "Arrays are easy. People have no grammar.",
    },
    {
      minAffection: 45,
      text: "“Yao Ling waters the bamboo outside my window. Constantly. The bamboo is drowning. I have not told her. It is… lovely… efficient. Efficient, I mean.”",
      thought: "I write her name in the margins and burn the pages. I am running out of margins.",
    },
    {
      minAffection: 60,
      text: "“My teacher's notes describe the array I am written to die holding, for Mu Qingyang, in a siege that makes him weep handsomely. I would rather draw a different line. With you.”",
      thought: "Grandfather found Heaven's grammar in the old formations. They killed him for reading it aloud.",
      minChapter: 5,
      maxChapter: 5,
    },
    {
      minAffection: 75,
      text: "“I composed a new piece. For one listener. The room is warded; no one else can hear. I will not miss a note this time. Probably. …Mm. Possibly.”",
      thought: "I will miss a note. He will murmur something. I will reach for his sleeve. I have calculated it.",
    },
    {
      minAffection: 90,
      text: "“I have drawn you into every array tonight. In the margins. In the… mm. Come to the tower. I have stopped pretending it is about formations.”",
      arrive: "*The tower floor is covered in arrays, and every array has you in its margins.* “I stopped pretending.” *She steps out of the centre circle and into your arms.* “Mm. This formation has two nodes. That is all it needs.”",
      thought: "The one blank line. I want to be the ink.",
    },
  ],

  guwen: [
    {
      minAffection: 0,
      text: "“Hm. Patient, your qi circulation is excellent and your sleep schedule is a crime. Prescription enclosed: sleep.”",
      thought: "Pulse of a man who has died once and found it unconvincing.",
    },
    {
      minAffection: 15,
      text: "“Shen Lian sent me a pill and a letter calling me a 'spineless crab-apple'. The pill is flawless. The insult is also flawless. I have framed both.”",
      thought: "She's never forgiven me. I've never forgiven me. At least we agree on something.",
    },
    {
      minAffection: 30,
      text: "“Yao Ling is walking barefoot on frost again. She is two hundred and sixty years older than me. I bought her socks anyway. Hm. She is wearing them on her hands.”",
      thought: "Some patients cannot be treated. Only accompanied.",
    },
    {
      minAffection: 45,
      minChapter: 5, maxChapter: 5, text: "“Qingyang hasn't written in a month. The cauldron speaks to him more than I do now. Brother, how does one save a student who no longer thinks he needs saving?”",
      thought: "I taught him to read a pulse. Something else is teaching him to read people as ingredients.",
    },
    {
      minAffection: 60,
      minChapter: 5, minTale: 2, text: "“Someone has forged entries in the Sanctuary ledger in my hand. Very good forgery. Hm. Heaven has steady penmanship.”",
      thought: "The jealous old master who steals the cauldron. I've read my own obituary. It's badly written.",
    },
    {
      minAffection: 75,
      text: "“I told the truth at Shen Lian's trial, and they expelled her for it. I've never decided if honesty was the right medicine. Sit with me, Brother. Bring the bad wine.”",
      arrive: "*He has two cups and the bad wine, and he’s sitting on the hospice steps looking at nothing.* “Hm. Sit, Brother.” *He pours.* “I don’t need an answer. I just didn’t want to drink to it alone.”",
      thought: "He doesn't tell me I was right. He doesn't tell me I was wrong. He pours. Good doctor.",
    },
    {
      minAffection: 90,
      minChapter: 6, text: "“Brother. Your pulse is steady. Mine isn't, because I'm finally saying it: thank you. For keeping my boy alive when Heaven wanted him burned green. Hm. Don't make it a thing.”",
      thought: "Folio, page one: some cures are people.",
    },
  ],

  xuanji: [
    {
      minAffection: 0,
      text: "“Young man. I've poured two cups. One is yours, if you'll tell me how old you really are. Mm. We'll see.”",
      thought: "He wears his face the way I wear mine. Over something very old.",
    },
    {
      minAffection: 15,
      text: "“Xiu Yin left her tower for a whole hour today. To argue with you about array grammar. I've never been so grateful to an argument.”",
      thought: "Three years of silence in that tower. One young man, and she's talking. Suspicious. Lovely.",
    },
    {
      minAffection: 30,
      text: "“Yao Ling sat still for a full minute today. I timed it. Two hundred years of effort. I credit your influence, young man, and I'm deeply suspicious of it.”",
      thought: "Everyone on this mountain leans toward him like bamboo toward light. Including, it seems, the old bamboo.",
    },
    {
      minAffection: 45,
      text: "“Shen Lian and I drank last night. We didn't discuss what we were drinking to. You were mentioned. That was discussed at length, and in some detail.”",
      thought: "She described his pulse. I described his hands. We both pretended it was medical.",
    },
    {
      minAffection: 60,
      text: "“My husband's letter. Three years sealed. I held it over the steam today and couldn't. Would you hold my hand next time? Mm. Only the hand.”",
      thought: "Song Heng would have liked him. Song Heng would have been jealous of him. Both, probably.",
      minChapter: 5,
    },
    {
      minAffection: 75,
      text: "“Spirit peach is in season. I've peeled one for you, and I'm wearing the emerald robes. They're very loose. For the heat, you understand. Purely for your meridians.”",
      thought: "I've always been the one who gives things away. Tonight I'd like to take something.",
    },
    {
      minAffection: 90,
      text: "“I've buried enough. I'd like to want something again, and I do. Come to my springs tonight, {name}. Don't make me pour the tea first.”",
      arrive: "*The springs are steaming and the tea service sits untouched on the rock.* “I said don’t make me pour.” *Xuan Ji lets her outer robe fall onto the tea tray and steps down into the water.* “Mm. Come in, {name}. I’ve waited long enough to want something.”",
      thought: "Mm. We'll see. No, I've seen. That's the point.",
    },
  ],

  // ===================================================================
  // CHAPTER 6 — Frostveil
  // ===================================================================
  qinshuang: [
    {
      minAffection: 0,
      text: "“YOU. Arena. I'm not losing to you twice. ...That doesn't count, it was icy. AGAIN.”",
      thought: "Forty-one losses to Haoran. Now this one. That's forty-two. It doesn't count.",
    },
    {
      minAffection: 15,
      needs: ["ruoxi"], text: "“Ruoxi wrote me fifteen insults. I'm writing sixteen. Help me think of one. A good one. Stop laughing!”",
      thought: "Fourteen duels, seven wins each. Best rivalry I've ever had. Don't tell her.",
    },
    {
      minAffection: 30,
      text: "“Ying Xue says I look at you like a sabre looks at a whetstone. I don't know what that means! Stop smiling at the letter, I can tell you're smiling!”",
      thought: "I know exactly what it means. I'm going to kill her.",
    },
    {
      minAffection: 45,
      text: "“Haoran's luck. Forty-one slips on the ice, forty-one cracked blades. You were right. It wasn't me. ...Don't thank me for listening. Fight me instead.”",
      thought: "Whetstone. They called me the whetstone that sharpens their hero. I'm a sabre.",
      minChapter: 6,
    },
    {
      minAffection: 60,
      needs: ["lengshuang"], text: "“The Queen told me not to die for anyone. I said fine, I'll live for someone. ...That wasn't about you. Shut up.”",
      thought: "It was about him. Everybody knows. Ying Xue made a song about it.",
    },
    {
      minAffection: 75,
      text: "“Spar tonight. Then don't leave. Don't ask why. My face is red from the cold. SHUT UP.”",
      arrive: "*The bout is short and loud and she loses on purpose, which she will deny until death.* *Then she sits on the arena floor, red to the ears, and grabs your sleeve when you move.* “Don’t leave. Don’t ASK. Shut up.”",
      thought: "It's the only way I know how to stand that close to him. Fine. I'll learn another.",
    },
    {
      minAffection: 90,
      text: "“{name}.” *His name, quietly, for once.* “No sabre tonight. I'm scared. I want to anyway. Come here.”",
      arrive: "*No sabre. She stands in the middle of her room in her sleeping robe, fists clenched.* “I’m scared.” *She takes one step, then all the rest at once, and buries her face in your chest.* “Do it anyway. With me.”",
      thought: "Forty-two losses. This one I'm counting as a win.",
    },
  ],

  yingxue: [
    {
      minAffection: 0,
      text: "“Big Cat. Smelled you from the bottom of the mountain. Wind's turned. Left you a hare on the step.”",
      thought: "Gentle manners. Predator underneath. Best smell I've found all winter.",
    },
    {
      minAffection: 15,
      text: "“Taught Qin Shuang to track. She taught me eleven new curses. Fair trade.”",
      thought: "Loudest girl in Frostveil. Couldn't sneak up on a snowdrift. Love her.",
    },
    {
      minAffection: 30,
      needs: ["zhaolinyu"], text: "“The Zhao heiress offered to buy my tomb maps again. Sent her a map to a bear den. The bear says thanks.”",
      thought: "Some things aren't for sale. Mostly the things that kill you.",
    },
    {
      minAffection: 45,
      text: "“Shared a brazier with Hua Qian. Six words between us all night. Best evening this month.”",
      thought: "Two killers know each other across a room. No need to say it.",
      minChapter: 3,
    },
    {
      minAffection: 60,
      text: "“Still thinking about that sealed chamber. Qin Haoran's name on the door. I buried it for seven years and you smelled it in one breath. Next door you open, I'm coming.”",
      thought: "Something in that tomb said the boy would get me killed. Something in me says Big Cat won't.",
      minChapter: 6,
      maxChapter: 6,
    },
    {
      minAffection: 75,
      text: "“Cold tonight. Fur's off. You're the warmest thing on the mountain. Practical.”",
      arrive: "*Her fur cloak is on the peg and she is sitting by a dead fire.* “Cold. Practical.” *She lifts the blanket.* “Get in, Big Cat. Warmest thing on the mountain.”",
      thought: "If anyone stares, I'll tell them. Practical woman. Warm man. Simple.",
    },
    {
      minAffection: 90,
      text: "“I sealed a door on my brother once. I don't care what's right. I care who keeps faith. You do. Come keep me warm till dawn, Big Cat. Bring nothing.”",
      arrive: "*She has let the fire burn low on purpose.* “Brought nothing?” *She checks your hands.* “Good.” *She pulls you down into the furs.* “Keep faith till dawn.”",
      thought: "Brought him something I killed every week. Tonight I'm bringing myself.",
    },
  ],

  yanfeiyan: [
    {
      minAffection: 0,
      text: "“My Lord. Eight hundred men on the Frostveil border. How many can you feed? I'll take any answer but none.”",
      thought: "Every lord asks how many swords. He asked how many mouths.",
    },
    {
      minAffection: 15,
      text: "“Noted, carry on. The men ate twice today. Twice. Some of them cried. I didn't. Hunger's a joke I've told too long to stop now.”",
      thought: "Pocketed a bun for the line. There's no line. Can't stop.",
    },
    {
      minAffection: 30,
      text: "“Han Feng and I drank to the old court's collapse. It hasn't collapsed yet. We'll keep drinking until it does. Might be a while. Bring cups.”",
      arrive: "*Han Feng and Yan Feiyan are on the barracks roof with a jar between them and the old court’s map spread out, every province crossed through in wine.* “My Lord!” *Yan Feiyan shifts over.* “Bring cups? Noted. Carry on. Next toast is the Ministry of Rites.”",
      thought: "Same rotten court burned us both. At least the wine here is honest.",
    },
    {
      minAffection: 45,
      minChapter: 7, needs: ["lengshuang"], text: "“The Snow Queen never said why she let us camp on her border. I think I know now. She was waiting for someone to ask the right question. You asked it.”",
      thought: "Ice that keeps eight hundred men alive isn't cold. It's patient.",
    },
    {
      minAffection: 60,
      text: "“Tie Shan's still arguing about who ate more at Grey Ford. Twenty years. He did. I gave him mine. Don't tell him, My Lord.”",
      thought: "He'd give it back. With interest. And stew.",
      minChapter: 7,
    },
    {
      minAffection: 75,
      minTale: 3, text: "“Bai Ke. Bai Zhan's brother. Bottom of my ration list at the Iron Gate. I signed it. Every time I see a gilded spear I remember the signature. My Lord... how does a man carry a name like that?”",
      thought: "Put the sick at the bottom. Every morning for nineteen days. I remember every name.",
    },
    {
      minAffection: 90,
      flag: "ms_yanfeiyan_4",
      text: "“Brother. Eight hundred men, all fed, all home. I've still got a bun in my pocket. For the line. It's yours. Eat.”",
      thought: "How many? All of them. Finally, all of them.",
    },
  ],

  lengshuang: [
    {
      minAffection: 0,
      text: "“We acknowledge your envoy. We do not acknowledge your smile. That is all.”",
      thought: "A man who smiles at a Queen who executed three uncles in a night. Either a fool or worse.",
    },
    {
      minAffection: 15,
      needs: ["fengling"], text: "“The War-Queen of the Wastes has written Us another insult. Eleven years of them. We have kept every letter. Do not ask why.”",
      thought: "Feng Ling's spelling is atrocious. Her insults are excellent.",
      minChapter: 7,
    },
    {
      minAffection: 30,
      text: "“Ying Xue says you are warm. She says it to irritate Us. It is succeeding.”",
      thought: "She is the only subject who teases me. I would not trade her for a province.",
    },
    {
      minAffection: 45,
      minChapter: 6, minTale: 2, text: "“Our uncles' letters bore an Upper Tribunal seal. You knew. Why should We trust a man who knows too much? ...Answer in person.”",
      thought: "I keep asking. He keeps answering. I am running out of reasons to ask.",
    },
    {
      minAffection: 60,
      text: "“Qin Shuang asked to die for Us. We forbade it. She said she would live for 'someone' instead. Her face was scarlet. We suspect you, and also Bai Ruoxi. Report.”",
      thought: "Ruoxi was betrayed by her elders, as I was. I am gentler with her. I am gentler with him. Alarming.",
    },
    {
      minAffection: 75,
      minTale: 1, text: "“The Frost Heart is cold tonight. I have removed a gauntlet. I am... waiting. Kneel… no. Come.”",
      arrive: "*The Frost Heart chamber is blue and still, and one gauntlet lies on the ice beside her throne.* “We…” *She stops.* “I am waiting.” *Her bare hand rests on the arm of the throne, an inch from where yours will be when you sit.* “Not yet. Sit there. Close enough that it could.”",
      thought: "Kneel. I always begin it. With him the word dies in my mouth and something warmer replaces it.",
    },
    {
      minAffection: 90,
      text: "“In Frostveil a bare hand offered is very nearly a proposal. I am offering both. And the rest. Melt it, {name}. That is all.”",
      thought: "Not a destined swordsman. Not a prophecy. A choice. Mine.",
    },
  ],

  // ===================================================================
  // CHAPTER 7 — Ashen Wastes
  // ===================================================================
  duguxue: [
    {
      minAffection: 0,
      minTale: 3, text: "“You told me Duan Lie's words before he said them. Teach me the trick. Or fight me. Either. Both.”",
      thought: "First fight in nineteen years that felt like mine.",
    },
    {
      minAffection: 15,
      text: "“Yan Ming scolded me for breaking another blade. Only she gets to. Remember that.”",
      thought: "She mends every one. Never asks where the nicks came from. Good woman.",
    },
    {
      minAffection: 30,
      text: "“Tie Shan's shield. Attempt forty-one. Failed. He made stew. Good stew. By the Tomb, I'll break it eventually.”",
      thought: "If I ever do break it, I'll make him the stew. Then break it again.",
    },
    {
      minAffection: 45,
      text: "“Qin Shuang wants to fight before breakfast. Finally. Someone with manners.”",
      thought: "Loud. Fast. Fun. Wants him. Fine. So do I. Fight for it later.",
    },
    {
      minAffection: 60,
      minChapter: 7, minTale: 2, text: "“Ashfall Pass. I'm written to kneel there. I don't kneel. Whenever Heaven stages that page, now or again, I want you at my back.”",
      thought: "A hundred children for one blade-bride. Whetted for a war-god. I'll cut the page in half.",
    },
    {
      minAffection: 75,
      flag: "ms_duguxue_2",
      text: "“Sloppy guard last night. Your kiss. Again. Arena wall. Tonight. Don't be late; I'm already warm.”",
      arrive: "*The arena wall, as written. She is leaning against it in a sweat-damp shirt.* “Guard up.” *You don’t raise it. She grabs your collar and kisses you hard enough to bruise.* “Sloppy. Again.”",
      thought: "Graded it a six. It was a nine. Never tell him.",
    },
    {
      minAffection: 90,
      flag: "ms_duguxue_4",
      text: "“My brother's sword. Carried it out of the Tomb. Never let anyone touch it. Come hold it while I sleep. Then wake me. Not gently.”",
      arrive: "*Her brother’s sword lies across her pillow.* “Hold it.” *You do, and she lies down beside it with her eyes on you until she sleeps. Toward dawn she wakes, and keeps her word about how.*",
      thought: "Asked for company. Didn't flinch. By the Tomb, that's a first.",
    },
  ],

  yanming: [
    {
      minAffection: 0,
      text: "“Sovereign! Your hands are a disgrace. Calluses in all the wrong places. Come to the forge and I'll show you where they ought to be. Ha!”",
      arrive: "*The forge roars and she has your hand turned over under the lamp before you can say good evening.* “Look at this. A disgrace.” *She presses her thumb into your palm where the callus should be.* “Ha! Hammer. Now. I’ll stand behind you and show you. Closely.”",
      thought: "Good bones. Good temper under the polish. I'd forge something for those hands.",
    },
    {
      minAffection: 15,
      text: "“Dugu Xue broke another blade. Third this month. I yelled. She smiled. Worst part of my day and the best part too.”",
      thought: "I've mended her since she was fifteen. Steel and girl both.",
    },
    {
      minAffection: 30,
      text: "“Tie Shan tried to pay me again. I melted his coins into a ladle and gave it back. He's using it. Ha! Stubborn old wall.”",
      thought: "Held a breach for three days so we could run. Still thinks he owes me.",
    },
    {
      minAffection: 45,
      text: "“Feng Ling sulked at me again about the war-crown. ‘Win the first one properly,’ I told her. She threw a goblet. Missed on purpose. That's love, in the Wastes.”",
      thought: "Forged her crown. Won't forge her a second. She needs to earn the first.",
    },
    {
      minAffection: 60,
      text: "“The bell came out cracked again. Father's last commission. ...Sit with me while it cools? Don't say anything. Just sit, Sovereign.”",
      arrive: "*The cracked bell sits on the anvil, ticking as it cools.* *She doesn’t speak; neither do you. You sit together on the forge step until the ticking stops, and then her hand finds yours on the stone and stays.*",
      thought: "Every flaw in it is mine. He sits like it doesn't matter. It matters. He knows that too.",
    },
    {
      minAffection: 75,
      minChapter: 7, minTale: 3, text: "“The halberd dream again. Every fold perfect, every fold my death, even now it's out of the fire. {name}... I'm scared.” *She has never used your name before.* “Come quench it out of me.”",
      arrive: "*She is sitting by the quench tank with her knees drawn up, still in her apron.* “Every fold perfect.” *She doesn’t look up.* “Sit by me. Talk about anything but halberds.” *You do. After a while her head comes to rest on your shoulder and her breathing slows.*",
      thought: "'Then let's give it a flaw.' Five words, and I slept through the night. I'd give him anything for that sentence.",
    },
    {
      minAffection: 90,
      flag: "ms_yanming_4",
      text: "“Forge is banked, apron's off, and I'm sweating for reasons that aren't the furnace. Your blade needs tempering, Sovereign. All night. Ha! Don't you dare blush.”",
      thought: "Fold, heat, quench, again. I know how to make things that last.",
    },
  ],

  tieshan: [
    {
      minAffection: 0,
      text: "*Two knocks on your door.* “Sect Master. Made rice. Eat.”",
      thought: "Knocked twice. Door held. Good door.",
    },
    {
      minAffection: 15,
      text: "“Dugu Xue hit my shield forty-one times. Made her stew forty-one times. Getting good at stew.”",
      thought: "She'll break it someday. Stew'll be ready.",
    },
    {
      minAffection: 30,
      text: "“Yan Ming won't take my coin. Fixing her roof instead. She won't know till it stops leaking.”",
      thought: "Owe her a shield. Owe her a town. Roof's a start.",
    },
    {
      minAffection: 45,
      text: "“Duan Lie calls me Uncle Shan. Still a boy, to me. Whatever he's turning into. Don't let me forget that.”",
      thought: "Thread tied to his. Like a rope to an anchor. I know which one sinks.",
      minChapter: 7,
      maxChapter: 7,
    },
    {
      minAffection: 60,
      needs: ["yanfeiyan"], text: "“Feiyan says he ate less at Grey Ford. Lying. He gave me his. Twenty years. Still lying.”",
      thought: "I'll keep letting him. That's what brothers are for.",
    },
    {
      minAffection: 75,
      text: "“The butcher. Yan Luo. Stands where I can see him. I stand where he can see me. Good arrangement.”",
      thought: "Axe and shield. Don't like him. Trust him at my back. Strange.",
      minChapter: 8,
    },
    {
      minAffection: 90,
      minTale: 2, flag: "ms_tieshan_4", text: "*Two knocks on your shoulder.* “Little brother. Heaven wrote me dead at Ashfall. You wrote me a kitchen. I picked cooking.”",
      thought: "Then who holds the wall? We do. Both of us.",
    },
  ],

  fengling: [
    {
      minAffection: 0,
      text: "“You came to my tent to sell me a war, not a surrender. First man ever. Sit. Drink. I'm deciding whether to keep you.”",
      thought: "Saw through the pretty manners in one breath. Liked what was underneath. Dangerous combination.",
    },
    {
      minAffection: 15,
      needs: ["lengshuang"], text: "“The Ice Queen of Frostveil wrote back. Eleven years and her insults still sting. Ha! Come read it to me in her voice.”",
      arrive: "*The letter is spread on the war table under her gauntlet.* “Read it.” *You do, in your best impression of the Ice Queen.* *Feng Ling laughs until she has to hold the table, and then she reads it again over your shoulder, her chin on it.* “Again. Slower.”",
      thought: "Leng Shuang's letters are the only ones I keep in my war chest. Don't tell the captains.",
    },
    {
      minAffection: 30,
      text: "“Dugu Xue cut my banner pole in half. I hung both halves over my bed. Best rejection I ever got.”",
      thought: "If she ever says yes I'll give her the whole army. She won't. That's why I'd give it.",
    },
    {
      minAffection: 45,
      text: "“Every time that war-god's name comes up, my captains go soft and my dice roll wrong. Tell me straight, Sovereign. Is Heaven cheating?”",
      thought: "Kneel at Ashfall, give him my legions. Over my dead body. Over his, preferably.",
      minChapter: 7,
    },
    {
      minAffection: 60,
      text: "“Copied three more names into my ledger of the dead tonight. Letter by letter. My hand's slow. Sit with me while I finish? Then we'll drink to them.”",
      arrive: "*She is at her ledger of the dead, brush in her fist, copying a name one stroke at a time.* “Sit.” *You do. She writes three more names. Then she hands you the jar.* “To them. And to you, pretty one, for sitting.”",
      thought: "Can't write well. Write them anyway. Every widow gets silver. Every name gets ink.",
    },
    {
      minAffection: 75,
      text: "“Arm-wrestle for the wine tonight. I'll cheat. You'll let me. Then I collect my war tribute. Some of it. The rest when the siege is over.”",
      arrive: "*The arm-wrestling table is set, the wine between you, and she cheats immediately.* *You let her.* “War tribute,” *she says, dragging you over the table by the collar.* “The first instalment.”",
      thought: "Patience is just a siege with better manners. I've been besieging him for weeks.",
    },
    {
      minAffection: 90,
      flag: "ms_fengling_4",
      text: "“Pauldrons off. Tiger pelt's warm. We are not asking, Sovereign. We are laying siege. Surrender or don't. Either way, get in here.”",
      thought: "Thirteenth banner. Only one I ever wanted to fly over my own bed.",
    },
  ],
  // ===================================================================
  // CHAPTER 8 — Velvet Abyss
  // ===================================================================
  meiying: [
    {
      minAffection: 0,
      text: "“Darling liar. I cast nine illusions at your door this morning and you walked straight through all of them to fetch tea. Rude. Do it again.”",
      thought: "Nine hundred years of being looked at. He looked through. Unbearable. Delicious.",
    },
    {
      minAffection: 15,
      text: "“Ye Mo wants her earrings back. I've worn them to three banquets. Little villain, should I return them, or will you help me steal the matching pair?”",
      thought: "She'd forgive me. That's the worst part of stealing from her. She always forgives me.",
    },
    {
      minAffection: 30,
      text: "“I did not light a lantern at Shu Yao's door last night. I lit three. Don't you dare say anything, darling. I'll know.”",
      thought: "Four centuries of a ghost pretending not to notice. Four centuries of me pretending not to care.",
    },
    {
      minAffection: 45,
      text: "“Dugu Xue cut through my best illusion with a straight sword and no manners. I am personally offended. Avenge me, darling. Gently. I like her.”",
      thought: "Straight lines. No masks. She frightens me more than hunters ever did.",
    },
    {
      minAffection: 60,
      minTale: 2, text: "“The hunters who burned my warren... their threads lead to Cardinal Yin, don't they? Don't answer. Hold my tail. The real one.”",
      thought: "Eight borrowed tails. One true. He's the only one who ever knew which.",
      minChapter: 8,
    },
    {
      minAffection: 75,
      text: "“Twelve of me are waiting in your room, each a little less dressed than the last. Pick the real one, darling. You always do. I hate it. Come do it again.”",
      arrive: "*Twelve foxes on the bed, twelve smiles, twelve robes at twelve stages of slipping.* *You walk past eleven of them and put your hand on the twelfth’s cheek.* “Damn you,” *says Mei Ying, and the other eleven go out like candles.*",
      thought: "The real one is wearing the least. He'll know. He always knows. That's the point.",
    },
    {
      minAffection: 90,
      minTale: 4, text: "“No illusions tonight. No tails I didn't grow. Just one old fox who's never once been seen, asking you to look. Slowly, little villain.”",
      arrive: "*No illusions. No borrowed tails. One woman in the lamplight with her robe at her feet, very still, looking at you.* “Look, little villain.” *Her voice cracks.* “Slowly.”",
      thought: "I went quiet and plain. It's terrifying. I'd do it every night for him.",
    },
    {
      minAffection: 60,
      needs: ["waner"], text: "“Wan'er and I traded gossip until dawn. She says you never lie to her. I said you never lie to me, either. Then we both sulked, because we couldn't decide whether that was romantic or insulting.”",
      thought: "Two mask-wearers comparing the man who sees through masks. It's a support group, really.",
    },
  ],

  shuyao: [
    {
      minAffection: 0,
      text: "“If it please you, this one has lit a lantern for the dead you have not yet made. It seemed courteous.”",
      thought: "He did not touch the vow-thread on my veil. Everyone reaches for it. He did not.",
    },
    {
      minAffection: 15,
      needs: ["yemo"], text: "“The Empress asked if this one was lonely. This one said the dead are excellent company. They do not leave on their wedding night.”",
      thought: "Ye Mo laughed. Then she sent a second blanket. She thinks this one does not notice her kindness.",
    },
    {
      minAffection: 30,
      text: "“There was a fox-fire lantern at this one's door again. Three of them. This one did not notice. This one has put them in the locked room with the others. Unrelated.”",
      thought: "Four hundred years of lanterns. Every one kept. Mei Ying must never know. Mei Ying certainly knows.",
    },
    {
      minAffection: 45,
      minTale: 2, text: "“Ye Xuan offered to finish this one's wedding rite. He said 'freed and reborn' as though it were a gift. This one put out every lantern in the hall.”",
      thought: "Another hero. Another rite. Another hand reaching for my veil as if it were a door handle.",
      minChapter: 8,
    },
    {
      minAffection: 60,
      text: "“Qing Mo traded a page of history for the names of three forgotten dead. This one gave her four. The fourth was this one's own. It seemed time someone wrote it down.”",
      thought: "Wei Chenzhou forgot me. The Annals will not.",
      minChapter: 9,
    },
    {
      minAffection: 75,
      text: "“This one finished your sentence through the wall again. Forgive this one. This one wishes to finish... other things, if it please you. Tonight. Leave the lamp low.”",
      arrive: "*The lamp is low, as asked. She is sitting on the edge of your bed, translucent at the edges, solid where it matters.* “If it please you.” *Her cold hand finds your chest and grows warm there.* “This one would like to finish what she started saying.”",
      thought: "Cool fingers on his wrist, as evidence. He is so warm. This one would like more evidence.",
    },
    {
      minAffection: 90,
      notFlag: "bond_shuyao_complete", text: "“The veil. Four hundred years. This one would like you to lift it, not to tie a vow. Only to see. And then, if it please you... not to stop.”",
      thought: "Who do I want to be when I stop waiting? Someone who is not waiting. Tonight.",
    },
  ],

  yanluo: [
    {
      minAffection: 0,
      text: "“Sect Master. My ledger has a page for you. It is blank. That is either a verdict or an invitation. I have not yet decided which.”",
      thought: "A man whose neck the Script has failed to find. Professionally intriguing.",
    },
    {
      minAffection: 15,
      text: "“Tie Shan called me 'the butcher' again. Accurate. Unkind. I have recorded it in the ledger under 'fair comment'.”",
      thought: "The shield never turns his back on me. Highest compliment I have had in a century.",
    },
    {
      minAffection: 30,
      text: "“Dugu Xue has asked me for a sparring match a second time. Three centuries. No one asks twice. I may be developing a sentiment. Disgusting.”",
      thought: "She laughs when I swing. Most people scream. Refreshing.",
    },
    {
      minAffection: 45,
      needs: ["yemo"], text: "“Cardinal Yin's gold arrived. A generous sum, for standing aside on a certain night. The Empress forgave me once for being tempted. I do not intend to require a second pardon.”",
      thought: "Gold weighs less than a ledger. I have carried the ledger for two hundred years.",
      minChapter: 8,
      maxChapter: 8,
    },
    {
      minAffection: 60,
      text: "“Xie Wuyou and I drank to the men who disgraced us. It took all night. The list was long and the wine was short. Join us next time, Sect Master. Bring the wine.”",
      thought: "A minister and a headsman, toasting ruin. Better company than any court I served.",
    },
    {
      minAffection: 75,
      maxTale: 2,
      text: "“In the Script, Ye Xuan takes my head on the palace steps as his first flourish. I have read the sentence. It lacks due process. Let us appeal it, Sect Master.”",
      thought: "Never an innocent neck. I'd like to keep that rule. Mine included.",
      minChapter: 8,
      maxChapter: 8,
    },
    {
      minAffection: 90,
      text: "“Two hundred years of judging every sentence myself. Tonight I judged one more: you are the only man to whom I would hand my blade. Verdict final. Do not make me laugh about it.”",
      thought: "I laughed anyway. The Abyss heard it twice now. Both times, his fault.",
    },
  ],

  yemo: [
    {
      minAffection: 0,
      text: "“We are bored. You bowed beautifully. Come and be interesting before We change Our mind.”",
      arrive: "*The Empress receives you in a hall with a hundred empty seats and one occupied throne.* “You came. How obedient.” *She looks you over and sounds faintly disappointed.* “Now be interesting. Sit at Our feet and tell Us something We don’t already know.”",
      thought: "The courtesy is perfect. The predator wearing it is better. At last.",
    },
    {
      minAffection: 15,
      text: "“Mei Ying wore my earrings to three banquets. I want them back. I also want her to be happy. The second is far more irritating.”",
      thought: "Nine hundred years of her thieving and I've never once had her flogged. I must be getting sentimental. Or old.",
    },
    {
      minAffection: 30,
      text: "“Shu Yao put out every lantern in her hall last night. Someone said something foolish about weddings. I would like their name. You understand, darling.”",
      thought: "The only kindness I admit to. I will defend it with every cruelty I own.",
    },
    {
      minAffection: 45,
      text: "“Cardinal Yin's little hero claims my throne by blood. I've read his genealogy. Fiction. Shall we write him a better ending? A short one.”",
      thought: "I had a succession plan. I thought I was tired. I am not tired. I was bored.",
      minChapter: 8,
      maxChapter: 8,
    },
    {
      minAffection: 60,
      text: "“Hua Qing sent a treaty in poison ink. I signed in poison ink. We have never been so civil. Envy us.”",
      thought: "One empress above the clouds, one beneath the earth, both watching the same man. How very undignified of us.",
      minChapter: 9,
    },
    {
      minAffection: 75,
      text: "“I've scored another mark on the ivory tablet. It is nearly full. I shall not tell you what happens then. Come and find out.”",
      arrive: "*The ivory tablet lies on her bed, every mark but one filled.* “Find out,” *she said.* *She hands you the stylus.* “Make the last one yourself, villain.”",
      thought: "Every surprise, a notch. I have never needed a second tablet. I have ordered one.",
    },
    {
      minAffection: 90,
      text: "“Even an empress enjoys kneeling in private. I have dismissed the court and taken off the crown. Come here, {name}. I am being interesting.”",
      arrive: "*No court. No crown. The Empress kneels on her own bed in her own silk with her hands folded in her lap.* “We are being interesting,” *she says*, and then, much more softly, “I am.”",
      thought: "I. Not We. He has made me singular.",
    },
    {
      minAffection: 60,
      text: "“Chi Yue once told me thrones are only chairs. I hated her for a thousand years. Tonight I sat on mine and thought of you, and it was only a chair.”",
      thought: "The old witch was right. I shall never tell her.",
      minChapter: 11,
    },
  ],

  // ===================================================================
  // CHAPTER 9 — The Upper Citadel
  // ===================================================================
  shenyi: [
    {
      minAffection: 0,
      text: "“By the Pavilion's rites, this one is to judge whether you are a demon. This one requests that you stop being so courteous. It is making the judgement difficult.”",
      thought: "He answers like a saint and smiles like something older. The rites do not cover this.",
    },
    {
      minAffection: 15,
      needs: ["huaqing"], text: "“This one carries a Tribunal warrant for Yan Luo in her sleeve. This one has stopped reading it. This one requests you not inform the Empress.”",
      thought: "Never an innocent neck, the headsman says. The Tribunal has no such rule.",
    },
    {
      minAffection: 30,
      text: "“Su Qingxue and this one compared notes on being someone's 'fated'. The notes were not kind to Heaven. This one laughed. It was undignified. It was... pleasant.”",
      thought: "Two saintesses who were promised to heroes. Neither of us was asked.",
    },
    {
      minAffection: 45,
      text: "“Marshal Ling Xiao corrected this one's halberd form. This one pretended not to know the form. He pretended to believe this one. We are both very bad liars.”",
      thought: "He is proud of me. He does not say so. He corrects my grip a little too gently.",
    },
    {
      minAffection: 60,
      text: "“The farmer. You showed this one the record. His only crime was the Script. This one has not slept. This one requests... company. Only company.”",
      thought: "I swore my sword to justice. It was never justice. Then whose was it?",
      minChapter: 9,
    },
    {
      minAffection: 75,
      maxTale: 2,
      text: "“Jiang Wuya's coronation trial is in three days. This one is written to fall into his arms before the whole Citadel. This one would rather fall elsewhere. Earlier. Tonight.”",
      arrive: "*She meets you on the training ground, sword drawn, and does not raise it.* “This one wishes to fall elsewhere.” *She steps forward, deliberately, and falls into your arms instead.* “There. Earlier. By the rites, that is the end of the matter.”",
      thought: "Blunt. Mortifying. True. By the Pavilion's rites, I have no rite for this.",
      minChapter: 9,
      maxChapter: 9,
    },
    {
      minAffection: 90,
      text: "“This one formally apologises in advance for what this one is about to…” *The ink trails off into a blot.* “Come. This one will not finish the apology this time either.”",
      arrive: "*She begins the apology again, formally, kneeling.* *She gets as far as ‘this one formally’ before you lift her chin, and the rest of the apology is lost somewhere in your collar.*",
      thought: "A duel salute before every kiss. I have never once finished it. I do not intend to start.",
    },
  ],

  qingmo: [
    {
      minAffection: 0,
      text: "“Strictly speaking, you should not exist. My Annals refuse to record you as the Tribunal dictates. I have questions. They are footnoted.”",
      thought: "The ink slides off him like rain off oiled silk. Six hundred years and I have never seen that.",
    },
    {
      minAffection: 15,
      text: "“Someone has been sending soot onto my scrolls. Anonymously. The soot bears a forge signature from the Ashen Wastes. I have cited Yan Ming in a footnote. She will be furious. Good.”",
      thought: "Conversationally volcanic. I stand by the citation.",
    },
    {
      minAffection: 30,
      text: "“I watched Gu Qingcheng walk out of my archive with the cipher ledgers nine years ago. I looked away. The record suggests I would do it again. Strictly between us.”",
      thought: "The only unrecorded act of my career. I think about it more than all the recorded ones.",
    },
    {
      minAffection: 45,
      text: "“Xing Lan's letter arrived. Three hundred years of correspondence, and this one was entirely about you. I replied in a footnote. A long footnote. With diagrams.”",
      thought: "She reads fate and hates it. I write fate and obey it. He makes both of us want to stop.",
    },
    {
      minAffection: 60,
      minTale: 2, text: "“My sister's name is on one locked page. Qing Yan. No one else alive remembers her. Would you read it aloud, once? So it has been said by someone other than me.”",
      thought: "I wrote her out of history on the Patriarch's order. He could write her back in. With his voice alone.",
    },
    {
      minAffection: 75,
      text: "“The oldest Annals record Cloudpeak, and a founder whose name is a perfect ink-blot. You are the ink-blot, aren't you. I want to annotate you. Thoroughly.”",
      thought: "Horrified, fascinated, intoxicated. In that order, then all at once.",
      minChapter: 9,
    },
    {
      minAffection: 90,
      text: "“The lotuses on your wrist have reached your collarbone. I intend to continue the annotation tonight. Kindly remove anything that obstructs the text.”",
      arrive: "*Her brush is wet and her eyes are on your collarbone.* “Remove anything that obstructs the text.” *You do.* “Strictly speaking, this annotation will run to several volumes.” *The first stroke is cold and the second is her mouth.*",
      thought: "The record suggests I lost my composure. The record is correct. I have ink on my mouth.",
    },
  ],

  lingxiao: [
    {
      minAffection: 0,
      text: "“Sect Master. Report: your gate is well held. Your sentries are not. I have taken the liberty of correcting them.”",
      thought: "Old habit. I have corrected sentries on every wall the Tribunal ever gave me. Never once corrected an order.",
    },
    {
      minAffection: 15,
      text: "“The Go board is set. Forty losses to you. Again.”",
      thought: "He does not cheat. I have checked forty times.",
    },
    {
      minAffection: 30,
      minChapter: 10, text: "“Shen Yi walked away from the coronation. I have never been so proud of a disobedience. Report ends.”",
      thought: "I taught her the halberd. Someone else taught her to choose. I am grateful to him.",
    },
    {
      minAffection: 45,
      text: "“The sealed order you gave me. My own heroic death, written by Patriarch Cang. I have read it twice. I ask again: was Riverbend the same?”",
      thought: "I burned a town on his word. If it was the Script's word, I was the Script's torch.",
      minChapter: 9,
    },
    {
      minAffection: 60,
      text: "“Yan Feiyan and I compared thrones that abandoned us. His was hungrier. Mine was cleaner. Both rotted. We are in agreement.”",
      thought: "Two marshals and no throne. We seem to have found a better banner.",
    },
    {
      minAffection: 75,
      text: "“Mo Qing told me the day I would defect, forty years early. I laughed. I am not laughing now. I am, however, glad it was to you, Sect Master.”",
      thought: "The oracle said a nameless star. I took it for poetry. It was a report.",
    },
    {
      minAffection: 90,
      needs: ["huaqing"], text: "“Sect Master. I have served an Empress and a Patriarch. I have never chosen. I choose now. The Cloud Legions are yours, and so is the rest of my life.”",
      thought: "Honour is not obedience. It took me two hundred years and one Sovereign to learn it.",
    },
  ],

  moqing: [
    {
      minAffection: 0,
      text: "“Young master. A star with no name rose over Cloudpeak. I followed it. You may guess the rest; I suspect you already have.”",
      thought: "He bowed to an old blind man as if the old man were his elder. Kind. And very, very funny.",
    },
    {
      minAffection: 15,
      text: "“Dugu Xue tried to cut my blindfold off at breakfast. I stepped aside. She took my rice instead. A fair exchange, I think.”",
      thought: "She'll try again tomorrow. I've already seen it. I'll leave extra rice.",
    },
    {
      minAffection: 30,
      text: "“Xie Wuyou and I played blind Go until the second watch. We both cheated. Neither of us could prove it. I have rarely enjoyed a game more, young master.”",
      thought: "The minister counts the stones by sound. I count them by starlight. Neither of us needs eyes.",
    },
    {
      minAffection: 45,
      text: "“Qing Mo records what happened. I record what was meant to. Tonight our two records disagreed about you again. I celebrated with plum wine. Join me.”",
      arrive: "*He has two cups and the plum wine and the night sky turned over his blindfold like a page.* “Young master. Our records disagreed again.” *He pours by sound, perfectly.* “I celebrate every disagreement. Drink with an old fool who is happy to be wrong.”",
      thought: "Every disagreement is a crack in the Script. I have begun collecting them.",
    },
    {
      minAffection: 60,
      text: "“Xing Lan forgave me the blindfold, but not the century of silence. Fair. I should value your counsel, young master, on apologising to a woman who knows the end of every sentence.”",
      thought: "I taught her to read the sky. I never taught her it could be rewritten. I didn't know.",
      minChapter: 10,
    },
    {
      minAffection: 75,
      minChapter: 10, minTale: 1, text: "“The surname Mo is not my family's. It was kept, in silence, by the last disciples who fled Cloudpeak's fire, master to pupil, for ten thousand years, in honour of a founder no one remembered. ...Welcome home, young master.”",
      thought: "I lifted the blindfold once in two hundred years. To see him. It was worth the light.",
    },
    {
      minAffection: 90,
      minChapter: 11, minTale: 3, text: "“For two centuries I said 'it is written'. Tonight I say 'it was written'. Past tense. Thank you, young master.”",
      thought: "The last page of every era is a Correction. Not this era. I have checked the stars twice.",
    },
  ],

  huaqing: [
    {
      minAffection: 0,
      text: "“You bowed in my hall like a man who has bowed to emperors before, and buried them after. I should like to know which ones.”",
      thought: "Three thousand years of supplicants. This one bows like an equal being polite.",
    },
    {
      minAffection: 15,
      text: "“None of my rings are poisoned. I'm telling you so that you'll spend the evening wondering whether that's the lie.”",
      thought: "He'll come anyway. That's what I want to know about him.",
    },
    {
      minAffection: 30,
      text: "“Shen Yi straightened her back when my name was spoken. Then she laughed at something you said. I have never once heard her laugh. I'll have the joke recorded.”",
      thought: "I took a twelve-year-old's sword-oath. I have watched her ever since. I'll be watching him now, too.",
    },
    {
      minAffection: 45,
      text: "“Patriarch Cang offered me a longer life today. I asked what it cost. He smiled. I've decided to remove that smile, and I'd like your help doing it.”",
      thought: "A thousand years I smelled his bargain. Now I have a hound who can follow the scent.",
      minChapter: 9,
      maxChapter: 9,
    },
    {
      minAffection: 60,
      text: "“Ye Mo's latest treaty arrived in poison ink. I signed with my own. We are both very old and very bored. You have made us both less so. It's irritating.”",
      thought: "The Abyss and the Clouds agree on one thing. I'd rather we didn't.",
    },
    {
      minAffection: 75,
      minChapter: 9, minTale: 2, text: "“Gu Qingcheng sent me a bottle of wine this morning. One, she writes, for each year I called her a traitor, with eight to follow. I have never been forgiven in instalments. Come and explain it to me. Privately. Tonight.”",
      arrive: "*The bottle stands on her private table with one cup missing from the set.* “Eight to follow, she writes.” *Hua Qing pours your cup with her own hand.* “Explain it to me, villain. I have been forgiven by a woman I wronged, and I do not know what to do with my face.”",
      thought: "I gave her away at sixteen like a jade ornament. I called it statecraft. It was cowardice with a seal on it.",
    },
    {
      minAffection: 90,
      text: "“Three thousand years on the Cloud Throne and I have never said what I want. I'd rather do something about it. The guards are dismissed and the crown is off. Come and do something about it with me.”",
      arrive: "*The guards are dismissed. The crown sits on the floor where she dropped it.* “Three thousand years.” *She takes your hands and places them at her waist, and her voice is a widow’s, a queen’s, a woman’s.* “Do something about it.”",
      thought: "Slow to warm. Devastating when I do. He was warned.",
    },
  ],

  // ===================================================================
  // CHAPTERS 10–12 — Starfall & the Crimson Eclipse
  // ===================================================================
  xinglan: [
    {
      minAffection: 0,
      text: "“You'll say 'Saintess' next. Don't. I've read that line five hundred times. Say something unwritten.”",
      thought: "He quoted my reply before I made it. Five hundred years. First surprise.",
    },
    {
      minAffection: 15,
      text: "“Qing Mo's letter: three pages about you, nine footnotes. She's smitten. She'd cite that sentence as slander. Tell her I said so.”",
      thought: "Three hundred years of her letters. This is the first one I read twice.",
    },
    {
      minAffection: 30,
      text: "“Mo Qing apologised again. Badly. I forgave the blindfold, not the century. Tell him I'm almost there. Don't tell him 'almost'.”",
      thought: "He taught me to read the sky. I read past where he stopped. Neither of us has forgiven the sky.",
    },
    {
      minAffection: 45,
      text: "“Hua Qing asked my opinion before her prophecy once. Now she asks yours first. I'm not jealous. I've drafted that sentence nine times.”",
      thought: "The only ruler who ever asked. Of course she'd ask him too. She has taste.",
    },
    {
      minAffection: 60,
      minChapter: 10, minTale: 2, text: "“‘And the villain refused.’ One line in the margin of a burned page. I read it every night for five hundred years. Then you walked into my court. I hadn't prepared for the footnote to be handsome.”",
      thought: "I stopped saving people. Three friends Corrected. He makes me want to try again. Dangerous.",
    },
    {
      minAffection: 75,
      text: "“Chi Yue sent me a mountain once. Not a kind one. Now she sends you wine and calls you 'boy'. Come and make me forget the old witch exists. I've left you an opening.”",
      arrive: "*She is lying on the observatory floor in a nest of star charts, one of them conspicuously unrolled across her lap.* “I left you an opening.” *She lifts the chart.* “Make me forget the old witch. Take your time. I’m not reading ahead.”",
      thought: "He kissed me before I could recite his line. The one move I never see. I keep leaving gaps for it.",
      minChapter: 11,
    },
    {
      minAffection: 90,
      text: "“Five hundred years frozen at twenty-two for some hero's wedding night. Tonight I choose my own page. Come and write on it. I won't read ahead.”",
      arrive: "*The page is blank, as she promised, and so is her expression.* “Write on it.” *She takes your hand and puts the brush in it, then puts the brush aside and your hand on her instead.* “I won’t read ahead. Surprise me.”",
      thought: "Blank page. No draft. Terrifying. I've never wanted anything more.",
    },
  ],

  chiyue: [
    {
      minAffection: 0,
      text: "“Boy. Ten thousand years and you still bow like a righteous fool. Lovely. Come and let me ruin it.”",
      arrive: "*The Matriarch looks down from the scarlet throne and makes you bow three times before she is satisfied it is ruined.* “Better. Worse. Better.” *She laughs like a landslide.* “Sit, boy. You’re the first thing in a thousand years that’s amused me twice.”",
      thought: "He refused my alliance once, very politely. I've thought about that refusal for ten thousand years.",
    },
    {
      minAffection: 15,
      minChapter: 11, maxChapter: 11, text: "“Heaven sent another Echo to my door this morning. Third this week. I used him to reheat my tea. You'd have liked it, boy.”",
      thought: "Rewritten heroes wearing borrowed light. The Script is running out of ink. Good.",
    },
    {
      minAffection: 30,
      text: "“Xing Lan glared at me across your court. I once sent her a mountain. I'm thinking of sending a smaller one this time, with a bow on it. Growth, boy.”",
      thought: "Heaven's favourite daughter. Heaven's oldest enemy. We'd make wonderful friends, if either of us could stand it.",
    },
    {
      minAffection: 45,
      text: "“Ye Mo still can't sit comfortably on a throne. Twelve centuries since I told her it's only a chair. I'm very proud of her. Don't tell her, boy.”",
      thought: "Best pupil I ever had. Hated me for it. That's how you know it worked.",
    },
    {
      minAffection: 60,
      needs: ["chilian"], text: "“My granddaughter sat at your table today and didn't leave when I did. Three hundred years, counted to the day. That's a start. Don't comment.”",
      thought: "The backlash took her mother. She has every right. I have thirty thousand years of patience. I'll spend it all on this.",
    },
    {
      minAffection: 75,
      text: "“You refused my alliance ten thousand years ago. Very politely. I've waited a long time for a man worth refusing me twice. Come to the throne and refuse me again. I dare you.”",
      arrive: "*She is on the throne with one leg over the arm.* “Refuse me.” *You do, politely, as before.* *Chi Yue grins like the sky tearing open.* “There it is. Thirty thousand years and you’re the only one who does it properly. Come up here and do it closer.”",
      thought: "He won't refuse this time. That's what makes the dare delicious.",
    },
    {
      minAffection: 90,
      text: "“The scarlet throne is wide enough for two, boy, and I'm wearing nothing but the crown. Thirty thousand years of patience ends tonight.”",
      arrive: "*Nothing but the crown, as promised, and thirty thousand years of patience on the scarlet throne.* “It ends tonight, boy.” *She crooks one finger.* “Come and end it.”",
      thought: "The only one who remembers his name, and the only one he'll let say it like that.",
    },
  ],
};
