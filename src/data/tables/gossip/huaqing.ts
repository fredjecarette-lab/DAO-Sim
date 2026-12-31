// Empress Hua Qing's gossip: she calls it intelligence. Exact, dry, in full sentences; Grand Chancellor Lü objects from the
// margins. What she tells of Matron Xuan Ji agrees with xuanji.ts (the receipts, the leaf count, the perfect cup, the province).
import type { TableGossip } from "./types";

export const GOSSIP_HUAQING: TableGossip = {
  id: "huaqing",
  talks: [
    // ---- Matron Xuan Ji: hints first, the rest behind the Concord ----
    {
      id: "huaqing_g_lozenge",
      about: ["xuanji"],
      line: "I read every bill that reaches the Cloud Throne. The Bamboo Sanctuary’s used to be faultless. Some years ago errors began to appear, always one, always near the foot of the page. I do not believe Matron Xuan Ji makes errors.",
      replies: [
        {
          say: "So why would she?",
          back: "I have considered fraud, haste and failing eyesight. The remaining explanation is that she is curious who is reading. I return each one corrected, in my own ink. It seemed discourteous to leave a question lying there.",
          later: "The Sanctuary has spelled “lozenge” with two z’s. I kept it for four days before I sent it back. I cannot account for the four days.",
        },
        {
          say: "You could ignore a comma.",
          back: "I could. I have ignored famines of flattery and one entire prince. I find that I do not ignore that particular comma. You will oblige me by moving a piece now, villain.",
        },
        {
          say: "She’s teasing you.",
          back: "Nobody has teased me through the accounts department before. I should have to look up the procedure. In the meantime I have instructed the clerks to bring me her bills first, unopened. For efficiency.",
        },
      ],
    },
    {
      id: "huaqing_g_charming",
      about: ["xuanji"],
      when: { concord: "couple_xuanji_huaqing_1" },
      line: "I warned Xuan Ji in writing that the fourth picking would be bitter. She replied that she had found it charming. I grew up on that hillside, villain. My mother used the fourth picking to clean the pans.",
      replies: [
        {
          say: "She drank it anyway?",
          back: "The whole pot. She let slip the quantity. She did it so that she could contradict me truthfully, and so she has a stomach ache in the service of accuracy. I was obliged to walk about the terrace for some time.",
          later: "I told the Matron she is a poor liar and that I hoped she had peaches after. She has sent me the stones. Washed.",
        },
        {
          say: "Will you let it pass?",
          back: "I have never let anything pass. I sent her one line on it, and then I read hers again, to check the grammar. I have now checked the grammar eleven times. It is sound.",
        },
        {
          say: "You like being contradicted.",
          back: "I have had six hundred years of objections from my Chancellor and enjoyed none of them. It appears to depend upon who is holding the teapot. You need not look so pleased with yourself.",
        },
      ],
    },
    {
      id: "huaqing_g_count",
      about: ["xuanji"],
      when: { concord: "couple_xuanji_huaqing_2" },
      line: "The mulberry on your herb terrace has five new leaves. Xuan Ji reports four. She has been one leaf short every week since we planted it. I have governed through eleven censuses, and I know a deliberate undercount when I am sent one.",
      replies: [
        {
          say: "How do you know it is five?",
          back: "I have an informant among your gardeners. He is paid in plums. He believes himself undetected, although his hands are purple to the wrist and he salutes the tree.",
          later: "Six leaves. She wrote five. My reply went within the hour. I confess it was already sealed. I had only left a space for the figure.",
        },
        {
          say: "Then why correct her?",
          back: "Because she waits for it. I am told that she reads my half-page aloud to the kettle. In three thousand years I have issued a great many corrections, and I had not known that one could be looked forward to.",
        },
        {
          say: "I could count them for you.",
          back: "You will do nothing so helpful. If the figures ever agreed, we should have no reason to write until the autumn. You gave us leave to plant that tree, villain. Kindly do not audit it.",
        },
      ],
    },
    {
      id: "huaqing_g_inspected_table",
      about: ["xuanji"],
      when: { lovers: true },
      line: "I poured a perfect cup for Xuan Ji. Not one drop astray. At that moment the table leapt a full inch into the air. I had it examined. The carpenter’s report gives the cause as “damp”.",
      replies: [
        {
          say: "It was her knee.",
          back: "Naturally it was her knee. I felt it go past. She had seen my face, I suppose. I had worked towards that cup for a year, and when it came I could only think that I should have no excuse to try again tomorrow.",
          later: "I spilled again this morning, a good third of it. Xuan Ji said I was hopeless and held out the other sleeve. I am greatly relieved.",
        },
        {
          say: "Did you accuse her?",
          back: "She remarked how clumsy she was. I said yes, she was. We mopped together. It is a curious thing to be known as well as that, and to be let off.",
        },
        {
          say: "File it under “damp”, then.",
          back: "It has been. Volume nine, structural matters. I expect scholars will puzzle over it. I have added in the margin that the damp had warm hands and was laughing.",
        },
      ],
    },
    {
      id: "huaqing_g_peppermint",
      about: ["xuanji"],
      when: { concord: "kiss_xuanji_huaqing" },
      line: "Grand Chancellor Lü no longer objects to me. He objects to Xuan Ji, directly, by the morning crane, and she sends him peppermint. Six hundred years he has served me, and I learned yesterday, from her, that he has a stomach.",
      replies: [
        {
          say: "You never knew?",
          back: "I never asked. She saw it in the slope of his handwriting. I went down to his office and enquired after his health, and he thought he was being dismissed. We were both very much embarrassed.",
          later: "Lü now takes his peppermint at my desk at the fourth bell. We do not converse. He objected today to the biscuits, and I found I had missed him.",
        },
        {
          say: "Are you jealous of the peppermint?",
          back: "I was here first by a considerable margin. I have written to the Matron pointing out that I also have a stomach. She has replied that mine is made of iron, and enclosed a peach.",
        },
        {
          say: "Has he stopped objecting?",
          back: "To the chaise, yes. To its position, no. He now holds that she sits in the draught, and wishes it moved to the south wall. I believe that is the warmest thing the man has ever said of anyone.",
        },
      ],
    },
    {
      id: "huaqing_g_washerwomen",
      about: ["xuanji"],
      when: { lovers: true },
      line: "I have been examined. Xuan Ji took me down to her third runnel, in a plain robe, and introduced me to nine washerwomen as “a friend who works in an office”. They looked me over as one looks at a goose.",
      replies: [
        {
          say: "And did you pass?",
          back: "Good posture, too thin, wrings like a clerk. The eldest asked my intentions. I said that they were honourable and set down in writing, and she told Xuan Ji to hold on to me, as I could at least read.",
          later: "The washerwomen have sent me a jar of goose fat for my hands, addressed to “Her in the Office”. I have never been given a title I liked so well.",
        },
        {
          say: "They knew who you were.",
          back: "Certainly they knew. One of them had my profile on the coin in her apron. Nobody said a word, and I was handed the other end of a sheet. I have seldom been treated with so much tact.",
        },
        {
          say: "I went through that too.",
          back: "I have seen your result. “Pretty, stubborn, eats well, ask again in a year.” You were assessed over a pillowcase. I was given a double sheet, villain. I draw no conclusion.",
        },
      ],
    },
    // ---- The other maidens ----
    {
      id: "huaqing_g_condolences",
      about: ["yemo"],
      line: "Ye Mo sends me her condolences every year on my birthday. A black-edged card. She has never missed one. I reply with a pamphlet on the benefits of daylight. We have been at it for nine hundred years.",
      replies: [
        {
          say: "Do you hate each other?",
          back: "One year the card was late. I had two fleets readied and a physician. It arrived on the third day, and she had only had a cold. I sent the pamphlet at once. I was so angry that I had to sit down.",
          later: "This year’s card came early. It said, “Still?” I have placed it where I can see it from the bath.",
        },
        {
          say: "What does the card say?",
          back: "“With sympathy on your continued good health.” She has it lettered by a very fine hand. I am the only person alive to whom she has ever sent anything without a price on it, and she would drown sooner than hear me say so.",
        },
        {
          say: "Send her a real present.",
          back: "I did, once. A lemon tree. She wrote that it had died of the view. My envoys inform me that it stands in her inner court, that it fruits, and that two men were flogged for climbing it.",
        },
      ],
    },
    {
      id: "huaqing_g_earlier",
      about: ["yemo"],
      when: { arc: "b_poison_ink_treaty" },
      line: "Since that treaty was signed at your table, Ye Mo and I arrive early to council in order to be rude to each other in private. She came a quarter-hour before. I came a half. We are now meeting in the dark.",
      replies: [
        {
          say: "What do you even say?",
          back: "Last time she remarked that my hem was a cry for help. I observed that hers had answered it. Then it was too dark to see hems, so she told me about her cavern’s first garden, and I forgot to be offensive.",
          later: "Ye Mo brought a lamp this time, and two boiled eggs. She said that both were for her. She then ate one, extremely slowly, and looked at the wall.",
        },
        {
          say: "I heard laughter in there.",
          back: "You heard a disagreement in a high register. If you put that word in the minutes, I shall deny it, she will deny it, and the two of us will be united for the first time against a common enemy. You would not enjoy it.",
        },
        {
          say: "You could just have breakfast.",
          back: "With notice? With chairs? We should both have to dress for it and bring a secretary. No. It is only possible because neither of us has ever admitted to being there.",
        },
      ],
    },
    {
      id: "huaqing_g_triplicate",
      about: ["chiyue"],
      when: { concord: "duo_huaqing_chiyue" },
      line: "After I had been to see her eclipse, Chancellor Lü sent Chi Yue his objection in triplicate. It has come back. She has used the first copy as a pan-holder, the second to teach some child its letters, and approved the third.",
      replies: [
        {
          say: "Approved it?",
          back: "“Quite right, she should not have come alone. Send her with a warmer cloak. C.Y.” Lü has read it to the whole Secretariat. He has been objecting for six centuries, and it is the first time that anybody has agreed.",
          later: "Lü has written to the Matriarch again, asking her view on my sleeping hours. I have intercepted it. I am ashamed to say that I then sent it on.",
        },
        {
          say: "Did it still smell of soup?",
          back: "Of something that had once hoped to be soup. I have been given a bowl of hers. One does not finish it, one survives it, and she watches your face the entire time like a girl at an examination.",
        },
        {
          say: "What did the child write?",
          back: "“Whereas”, forty times, with the last few very handsome. She tells me the boy wishes to be a Chancellor now. I have asked Lü to put a chair aside. He objected to the height of it, so I think he is pleased.",
        },
      ],
    },
    {
      id: "huaqing_g_little",
      about: ["chiyue"],
      line: "Chi Yue calls me “little”. I am three thousand years old. I have mountains that are younger. She said it in front of two dukes and my entire guard, and patted my cheek, and I am sorry to report that I stood there and let her.",
      replies: [
        {
          say: "What did the dukes do?",
          back: "They looked at the ceiling. I have since found that they are both a little less afraid of me and work rather harder. It is most irregular. I have considered having her pat me quarterly.",
          later: "The Matriarch did it again. I heard myself say, “Yes, Auntie.” I have sworn an entire corridor to silence.",
        },
        {
          say: "Did you mind it?",
          back: "I looked for the offence that evening, and could not find where I had put it. There is nobody else left who remembers a world without me in it. You cannot think how restful that is.",
        },
        {
          say: "Little Hua. It suits you.",
          back: "It is licensed to one person, who tore the sky. When you have done the same, you may apply. Until then you will address me properly, and take your elbow off my flank.",
        },
      ],
    },
    {
      id: "huaqing_g_white_stone",
      about: ["fengzhi", "chiyue"],
      when: { concord: "trio_fengzhi_huaqing_chiyue" },
      line: "You will remember the game the three of us played at the Spire, and the stone I moved. Feng Zhi has now drafted rules against cheating. There are sixty. Chi Yue has returned them with the word “no” written across all sixty.",
      replies: [
        {
          say: "And your position?",
          back: "I have proposed a compromise. Each player may cheat once an evening, provided that it is for somebody else’s benefit. Feng Zhi is taking advice. Chi Yue said it was the first sensible law she had heard since the seas went down.",
          later: "The one-cheat rule is in force. We played last night, and all three of us used it at the same moment, for each other. The board is unusable.",
        },
        {
          say: "You cheated. In three thousand years.",
          back: "Once. My hand was on the stone before I had consulted it. I looked at that girl’s face, losing politely, as she has been taught to, and I thought, not tonight. I would defend it before any tribunal in the realm.",
        },
        {
          say: "Who actually won?",
          back: "The white stone still lies where I left it. Feng Zhi forbids the maids to touch it. When I asked her for the final score, she told me that it had not been that kind of evening.",
        },
      ],
    },
    {
      id: "huaqing_g_eighteen_hundred",
      about: ["fengzhi"],
      when: { concord: "duo_fengzhi_huaqing" },
      line: "Feng Zhi writes to me every new moon to report an inconsistency in my trade decrees. She has read them all, you will recall, for pleasure. This month it was number twelve hundred and six. I taxed the same salt twice.",
      replies: [
        {
          say: "Did you admit it?",
          back: "At once, and refunded the province with nine centuries’ interest. It came to one very bewildered salt merchant and a cart. Her next letter had a small drawing of the cart. I did not know that she drew.",
          later: "Another drawing from Feng Zhi, of a duck wearing a crown of office. No explanation was attached. I have hung it in the Long Gallery, between two emperors.",
        },
        {
          say: "She likes you.",
          back: "She writes “I think” to me, where she writes “We find” to the world. I noticed it in the second letter. I replied in the same form, and spoiled three sheets getting the pronoun to stand up straight.",
        },
        {
          say: "Somebody had to notice.",
          back: "Nineteen hundred decrees, villain, and in all that time not one minister ever told me he had read to the end. I used to put a line about otters in the middle to see. She asked after the otters.",
        },
      ],
    },
    {
      id: "huaqing_g_nose",
      about: ["xinglan"],
      when: { concord: "bath_huaqing_xinglan" },
      line: "Xing Lan learned her bearing from watching me through a glass, as she told us in the bath. It has consequences. I scratched my nose in council yesterday. I looked across, and she was doing it too, half a breath behind.",
      replies: [
        {
          say: "She doesn’t know she does it?",
          back: "She had not the least idea. I tried it again with my left ear. Your Saintess of all fate, villain, reached up and pulled her ear in front of eleven ambassadors, looking perfectly serene. I am not proud of myself.",
          later: "I yawned at dinner, and Xing Lan yawned. Then she turned and looked at me, very slowly. I believe that I have been found out.",
        },
        {
          say: "You’re a dreadful example.",
          back: "I had supposed for five hundred years that nobody saw me when I was alone. It was only a girl with a lamp, learning how one holds one’s chin when one is lonely. I should like to teach her something better.",
        },
        {
          say: "Teach her to slouch.",
          back: "We have begun. An hour, on the seventh day, upon cushions. Neither of us is any good at it. She brought notes. I sat on them, and she informed me that this was progress.",
        },
      ],
    },
    {
      id: "huaqing_g_forecasts",
      about: ["xinglan"],
      line: "The Starfall Court has furnished us with a weather forecast every month for centuries. Dry stuff. But Xing Lan compiles it herself, and there is always a last line that has nothing to do with weather. My clerks strike it out. I have them bring me the drafts.",
      replies: [
        {
          say: "What does the line say?",
          back: "“Wind from the north. A wagtail has nested somewhere unsuitable.” That was in the spring. In the autumn it was, “Clear. Somebody on the Verdict Stair dropped a pear today, and went back for it.” It was I who dropped the pear.",
          later: "This month’s last line from Xing Lan says, “Fog. The pear trees are early.” I have sent her one. I did not know what else one does.",
        },
        {
          say: "She’s lonely up there.",
          back: "Yes. I know the style. One writes the figures, and then one leaves a small gate open at the bottom of the page in case anybody should be passing. I ought to have gone through it two hundred years ago.",
        },
        {
          say: "Sack those clerks.",
          back: "They have been moved to buoys and lighthouses, where they may strike out whatever they please. The line now goes at the top. It has caused some confusion among the farmers, and a run on pears.",
        },
      ],
    },
    {
      id: "huaqing_g_tax_mist",
      about: ["yunxi"],
      line: "I once attempted to tax Yun Xi’s mist. It drifts over eleven of my counties, and it was a lean year. She replied with a most courteous letter. The next morning you could not see your hand in the Ministry of Revenue.",
      replies: [
        {
          say: "She did that on purpose.",
          back: "She has always maintained that she did not, and apologised twice. The fog lasted nine days. It came up through the floor. My Minister filed the same petition eleven times because he could not find the tray.",
          later: "I asked Yun Xi again about the fog in my Ministry. She said, “I have wondered whether it might have been a little on purpose.” I was honoured to be told.",
        },
        {
          say: "Did you repeal it?",
          back: "By touch. The seal went on upside down, and it is upside down in the archive to this day. I hold that law up to young officials as an example of what happens when one bills the weather.",
        },
        {
          say: "Best tax revolt I’ve heard.",
          back: "It was the only one in my reign conducted entirely with good manners. I have faced armies that inconvenienced me less. I thought then that I should like to meet her. It took me far too long to say so.",
        },
      ],
    },
    {
      id: "huaqing_g_seating",
      about: ["yunxi", "chilian"],
      when: { concord: "banquet" },
      line: "You sat through our banquet and suspected nothing. My seating plan had taken a month. An hour before the doors opened, Yun Xi and Chi Lian changed two of the cards and swore to each other they would never tell me.",
      replies: [
        {
          say: "Which two cards?",
          back: "Mine and the Matron’s. I had put myself at the head, by precedence, with an empty place on either side. They had moved me to where the soup was. Yun Xi blushes when asked about furniture.",
          later: "I have thanked them both. Yun Xi apologised for an hour. Chi Lian yawned and said she had only done it to improve her own view.",
        },
        {
          say: "You must have been furious.",
          back: "I had the correct plan in my sleeve the entire evening. I meant to raise it after the fish. By the time the hawthorns came round I had used it to wipe up some wine, and I could not have told you who outranked whom.",
        },
        {
          say: "How did they sneak past you?",
          back: "Chi Lian draped herself across a doorway and asked me to explain precedence to her. I spoke for forty minutes. Nobody had ever asked before. I ought to have known at once that it was a crime.",
        },
      ],
    },
    {
      id: "huaqing_g_lip_print",
      about: ["chilian"],
      line: "I sent Chi Lian a summons once, some two centuries ago, concerning a burnt customs house. It came back unanswered with the print of a mouth on it, in rouge. The archivists did not know where to file it.",
      replies: [
        {
          say: "Where’s it now?",
          back: "Under “Replies, informal”. There is one item in that series. Young clerks are taken to see it at the end of their first year, if their work has been good. I am told that morale has never been higher.",
          later: "I showed Chi Lian her summons, in its case. She studied it, remarked that she had used the wrong red, and asked for a pen. There are now two items in the series.",
        },
        {
          say: "Had she burned it down?",
          back: "She had. The customs master there was selling girls upriver, as it turned out. She did not trouble to mention that in her defence. I had to find it out for myself, and then I burned down his other one.",
        },
        {
          say: "You admire her.",
          back: "She has never in her life explained herself to anyone. I explain myself to nine ministries before breakfast. You may call it admiration. In my diary it is entered as “fatigue, with envy”.",
        },
      ],
    },
    {
      id: "huaqing_g_forty_words",
      about: ["lengshuang"],
      line: "The best letter that I received in the last hundred years came from Leng Shuang. We had written to offer her grain in a bad winter. Her answer was four words long. “No. Thank you. Come.”",
      replies: [
        {
          say: "“Come”? Come where?",
          back: "To dinner, I believe. I had it studied. One committee thought it was a declaration of war. I sent the grain regardless, with an apology for not coming, and I have regretted the apology ever since.",
          later: "I asked Leng Shuang what she had meant. She said, “Dinner.” They had laid a place. I asked whether the invitation had expired. Nothing, she tells me, expires in Frostveil.",
        },
        {
          say: "She and you are alike.",
          back: "We both say “We” when the matter is painful. The difference is that my hall is full of people who applaud, and hers is quiet. I used to think she had the worse of that arrangement.",
        },
        {
          say: "That’s only three sentences.",
          back: "And a palace’s worth of manners. My own first draft to her ran to nine pages. I cut it down to a third in shame. It is a hard thing, to be edited by an iceberg.",
        },
      ],
    },
    {
      id: "huaqing_g_roll_call",
      about: ["lengshuang", "fengling"],
      when: { concord: "throne" },
      line: "Since the ten of us made our vows, Leng Shuang keeps a watch roster. For all of us. She has never announced it. I found it when I could not sleep, and met Feng Ling in the corridor at the third watch, eating a leg of duck.",
      replies: [
        {
          say: "What’s she guarding?",
          back: "Us, I gather, from everything. Feng Ling said, “My shift. Ice cake’s got dawn.” I asked why I had been given no turn. She offered me half the duck and said I could start now.",
          later: "I have done my first watch. Nothing occurred. At dawn Leng Shuang came to relieve me, nodded, and fastened the top clasp of my cloak. I would not exchange that nod for a province.",
        },
        {
          say: "You could command an army instead.",
          back: "I have one. It guards the Empress. It never crossed its mind to see whether I had kicked my blanket off. The War-Queen reported that I had, on the ninth, and that it had been dealt with.",
        },
        {
          say: "Am I on the roster?",
          back: "You are in the column headed “asleep, do not wake”. Leng Shuang has underscored it. There is a note beside in a much worse hand: “he needs it.” The spelling was heroic.",
        },
      ],
    },
    {
      id: "huaqing_g_spelling",
      about: ["fengling"],
      line: "Feng Ling’s declarations of war used to arrive twice a year. My best scholars worked on them for days. In the end we discovered that the most alarming one, on which two generals had resigned, was an order for boots.",
      replies: [
        {
          say: "Did you send the boots?",
          back: "Four thousand pairs, with my compliments. She was so confused that she kept the peace for three years. I have the finest diplomats in the world, and I tell you it was the soundest treaty of my reign.",
          later: "Feng Ling has written to thank me for the boots, nine years late. She had only just worked out who sent them. I could read every word, villain. She has been practising.",
        },
        {
          say: "She’ll have been mortified.",
          back: "I have never told her. If you do, I shall know, and there is a very cold wing in this palace. A woman who learned her letters alone, by a campaign fire, is entitled to spell “boots” in any way she likes.",
        },
        {
          say: "Two generals resigned?",
          back: "One of them keeps bees now and is much happier. I have thought since of alarming the rest. It would be cheaper than pensions.",
        },
      ],
    },
    {
      id: "huaqing_g_elbow",
      about: ["fengling", "chiyue"],
      when: { concord: "huddle" },
      line: "I have been studying that portrait of the ten of us. I appear to be bearing up nobly. I am in fact trying to breathe. Feng Ling’s elbow was in my ribs, and Chi Yue was standing on my train with both feet.",
      replies: [
        {
          say: "You look magnificent.",
          back: "I look winded. Eleven emperors hang in my gallery and every one of them was painted alone with a good clear yard of carpet on each side. I had always taken the yard for grandeur.",
          later: "Lü asked if the portrait might be “corrected” before it is hung. I have told him that if one brush touches that elbow I shall abdicate.",
        },
        {
          say: "Did Chi Yue apologise?",
          back: "She said that it kept me from floating away. She had refused to be in it at all, you know, until the last moment. I think she wished to be holding on to something, and my train was nearest.",
        },
        {
          say: "Shall we have it repainted?",
          back: "On no account. My ribs were blue for a week. It is the only likeness ever made of me in which I am plainly being held up by other people.",
        },
      ],
    },
    // ---- The Upper Court's own ----
    {
      id: "huaqing_g_the_sock",
      about: ["shenyi"],
      line: "Some years ago a sock was found on the clapper of our dawn bell. The Tribunal opened an inquiry. It lasted four months. I could have closed it in an hour, for I had recognised Shen Yi’s darning.",
      replies: [
        {
          say: "You said nothing?",
          back: "I ordered the inquiry to be thorough. It examined every foot in the palace but hers, since nobody would have dared to suggest it. I also slept until the third hour that morning, for the first time in nine hundred years.",
          later: "Shen Yi came to confess about the sock. She had prepared a sentence for herself. I told her it was out of time, and asked whether she had the other one.",
        },
        {
          say: "Tell her you knew.",
          back: "She would report to the cells and lock herself in. No. She has done one foolish thing in her childhood and she believes that it was perfect. I shall not be the one to inform her that it had a witness who was laughing.",
        },
        {
          say: "Where’s the sock?",
          back: "In evidence. Shelf four. I had it washed. It is very small, villain. I had forgotten how small she was when we asked her to stand so still.",
        },
      ],
    },
    {
      id: "huaqing_g_the_headsman",
      about: ["shenyi", "yanluo"],
      when: { arc: "b_warrant_in_her_sleeve" },
      line: "Shen Yi asked whether a warrant may lawfully be used as a bookmark. I enquired which. She meant the one with Yan Luo’s correction in the margin. She has it in a volume of property law he lent her. She is on chapter nine.",
      replies: [
        {
          say: "What did you rule?",
          back: "That it may, provided the book is a good one. She said, “It is about drains and boundaries,” with shining eyes. I have waited a long time to see that girl bored by something and enjoying it.",
          later: "They have both finished the book, Shen Yi reports. They disagreed over a hedge. It went on until midnight and she tells me that it was wonderful.",
        },
        {
          say: "Do you approve of him?",
          back: "I examined him over dinner, as I would a treaty. He folds his napkin. He answered everything I asked, and three things that I had not. He is the only man I ever met whose worst enemy is his own handwriting in a ledger. Yes.",
        },
        {
          say: "An executioner, though.",
          back: "I have signed more deaths at a clean desk than he has ever carried out with his arm. He keeps all their names. I had to send to the archive for mine. We spoke about that, he and I, for quite some time.",
        },
      ],
    },
    {
      id: "huaqing_g_half_key",
      about: ["qingcheng"],
      when: { arc: "b_the_missing_page" },
      line: "Gu Qingcheng and I each hold half of the key to folio thirty-seven. Neither can read it without the other. So each month one of us finds that something in it urgently needs looking up. Last month it was the price of ink.",
      replies: [
        {
          say: "And then you have tea.",
          back: "By the time the two halves are laid together the pot is generally empty. She corrects my cipher. I tell her that she is thin. My new code, she informs me, would not have detained her at fourteen.",
          later: "Qingcheng brought her half on the wrong day. I had not sent for her. She said that she had mistaken the date. She has never mistaken a date in her life.",
        },
        {
          say: "Have you apologised to her?",
          back: "Once, aloud. She was sixteen, and I signed for her as one signs for linen. She heard me out, moved her cup until it touched mine, and asked about the ink. I may not be forgiven. I am visited.",
        },
        {
          say: "What’s in the folio now?",
          back: "Very little of importance. She rewrote it, and she has put in a recipe. I noticed it in the spring and did not say so. It is for the noodles they served to the ladies-in-waiting. She was the only one who ever asked for more.",
        },
      ],
    },
    {
      id: "huaqing_g_ducks",
      about: ["lingxiao"],
      line: "Ling Xiao served me for forty years, and I never once heard him complain of anything but ducks. The cloud-horses are terrified of them. We lost a parade to a single mallard. He asked me to declare war on it.",
      replies: [
        {
          say: "Did you?",
          back: "I granted him a border. No ducks within a mile of the stables, sealed and countersigned. When he left us I found it in his desk, framed. He took nothing else from that office, and he had left that behind for me.",
          later: "I have sent Ling Xiao his decree about the ducks. He wrote back that he lives beside a pond now, and that peace has broken out.",
        },
        {
          say: "Do you miss him?",
          back: "He looked me in the face, laid down his seal and told me I was wrong. Then he saluted. I have had abler generals since, and not one who would do it. You have the better of that bargain, villain. Do feed him properly.",
        },
        {
          say: "Did the mallard survive?",
          back: "It retired with honours. It nested on the reviewing stand, and Ling Xiao moved the entire spring review eleven paces to the left rather than disturb it. That is the man who put four heavens to flight.",
        },
      ],
    },
    {
      id: "huaqing_g_rooftop",
      about: ["qingmo"],
      line: "I have come into possession of a manuscript. A romance. Two lovers, a rooftop, a great deal of moonlight. It is unsigned, but the author gives the wind direction in every scene, and dates the first kiss to the quarter-hour. Qing Mo, evidently.",
      replies: [
        {
          say: "Is it any good?",
          back: "The lovers spend nine pages establishing whether the ladder was sound. Then he takes her hand, and I missed an audience. I had six ministers standing in the corridor. I sent out word that it was a matter of state.",
          later: "The second part has come. The ladder has been taken away, villain. They are up there until morning. I have cancelled Thursday.",
        },
        {
          say: "How did you get it?",
          back: "It was on my desk, inside the quarterly Annals, between two drought reports. She does not make mistakes of filing. In six hundred years I think that is the bravest thing she has done, so I have returned it with one note: “More.”",
        },
        {
          say: "Who’s the heroine?",
          back: "A chronicler of great reserve, with ink on her thumb. She says almost nothing until page forty. After that they cannot get her to stop. I have a strong suspicion as to the gentleman, and he is about to lose a pawn.",
        },
      ],
    },
    {
      id: "huaqing_g_both_cheat",
      about: ["moqing", "lingxiao"],
      when: { arc: "b_star_and_banner" },
      line: "I sat between Mo Qing and Ling Xiao while they played Go last evening. Both of them were cheating. Mo Qing by tapping, Ling Xiao by coughing on the board. I was asked to keep the score, and I have never been so insulted.",
      replies: [
        {
          say: "What was the score?",
          back: "Eleven captures to a side, of which I would allow two. Then the marshal laughed until he had to put his head down on the board. I heard that man’s laugh once in forty years of service. I let all twenty-two stand.",
          later: "They have invited me to play the winner. I asked who had won. Each of them pointed at the other, and one of them cannot see.",
        },
        {
          say: "You love an honest game.",
          back: "I do. But those two once sat over a board to settle what day a man would die. If they are now squabbling about whose sleeve moved a stone, I shall not call the guard.",
        },
        {
          say: "I let them cheat too.",
          back: "Then you have been robbed in good company. The oracle told me afterwards that he had foreseen every move. I asked why, in that event, he had lost. He said, “I enjoy his company, Majesty,” and tapped again.",
        },
      ],
    },
    // ---- Cloudpeak ----
    {
      id: "huaqing_g_dumpling_salt",
      about: ["tieshan"],
      line: "Tie Shan is teaching me to make dumplings, as you may have heard from the smoke. He does not criticise. I said to him, “Your honest opinion.” He went very red, looked at his boots and told me the bowl was nice.",
      replies: [
        {
          say: "Poor man. You frightened him.",
          back: "I then ate one myself, in front of him, to the end. I said, “It is the salt.” He let out a breath like a bellows and said, “It’s all salt, Majesty.” I have not enjoyed a report so much in years.",
          later: "Tie Shan has pronounced my new batch “food”. He seemed surprised. I have had it entered in the record of the reign.",
        },
        {
          say: "Can I try them?",
          back: "You may, with your physician present. There were forty in the batch. The goat had two and went to lie down behind the wall, and it was some while before Tie Shan would meet my eye.",
        },
        {
          say: "Ministers would have praised them.",
          back: "They did. I served a plate to the Council first. Nine learned men called them exquisite, and three asked for the recipe. That is why I go to Tie Shan.",
        },
      ],
    },
    {
      id: "huaqing_g_name_for_all",
      about: ["sutang"],
      line: "Your Su Tang has a name for everybody. I made it known that I should like to hear mine. She went as white as paper. She said it was only used in the pantry. It is “Her Upstairs”.",
      replies: [
        {
          say: "Were you offended?",
          back: "I have forty-one titles, and need a man with a scroll to get through them. Hers fits upon a biscuit tin. In fact it is upon one. “For Her Upstairs, no touching.” I had not known that anyone was keeping me biscuits.",
          later: "The tin has been refilled, and someone has added “(and her book)” beneath my name. She had noticed that I read. I ate four.",
        },
        {
          say: "What does she call me?",
          back: "I was told in confidence, across a tray of buns, and I do not break confidences. I will say that you share it with a kettle and that she says it very fondly. No, villain. Not for a pawn. Perhaps for a castle.",
        },
        {
          say: "She calls the gate guard Drips.",
          back: "I have met him. It is exact. I appoint men to office with nine examinations and a character reference, and that child stands them in a doorway, looks once, and has it. I have asked her to look at my Treasury.",
        },
      ],
    },
    {
      id: "huaqing_g_scarf",
      about: ["linyue", "tieshan"],
      line: "Lin Yue came to the Cloud Hall to deliver some salve, and apologised to a statue for brushing against it. It was Emperor Rui. No one has said a civil word to him in two thousand years. She then asked if he was cold.",
      replies: [
        {
          say: "That sounds like her.",
          back: "Now he has a scarf. She must have knitted it that night. It is grey, and rather too long. The Office of Monuments has asked what I intend to do. I intend for him to have a scarf.",
          later: "Emperor Rui has mittens. I do not know who let her in. Tie Shan, I suspect, for they were hung at a height that only he could reach.",
        },
        {
          say: "Did she apologise to you too?",
          back: "Seven times, once for the weather. I told her that in my hall apologies are taxed. She looked in her purse, villain. I have had to change my rule about what counts as humour with that girl.",
        },
        {
          say: "She’s the best of us.",
          back: "I have had saints presented to me by the hundred. They arrive with an attendant to carry the halo. That one walked up nine hundred steps with a jar, in the rain, because my doorman had chapped hands.",
        },
      ],
    },
    {
      id: "huaqing_g_haggled",
      about: ["zhaolinyu", "fengzhi"],
      line: "Zhao Linyu tried to purchase my signature. I do not mean on a contract. Only the signature, on a blank sheet, to frame. I refused. She thanked me and went away, and sold the story of my refusal for eighty gold.",
      replies: [
        {
          say: "Who paid eighty gold?",
          back: "Feng Zhi. She told me so herself, with some heat. She had wanted to be sure that it was accurately told. I have now signed a sheet for each of them, in the same ink, on the same day, and measured both.",
          later: "They have compared the sheets. Linyu maintains that hers has the better flourish. I am told the matter has gone to arbitration, and that I am to be the arbitrator.",
        },
        {
          say: "Did she offer a fair price?",
          back: "She opened at forty and raised it to sixty, while I had not yet spoken. I believe she was bidding against my eyebrow. I have ruled by that eyebrow for some time, but I never before saw it turn a profit.",
        },
        {
          say: "Sign one for me.",
          back: "You have my signature on two treaties, a pardon and a note about your boots. You kept the note, I have noticed, and mislaid one of the treaties. I have drawn my own conclusions.",
        },
      ],
    },
    {
      id: "huaqing_g_security",
      about: ["huaqian"],
      line: "I invited Hua Qian to test the defences of the Cloud Hall. It took my guard-captain a year to plan them. In the morning there was a note upon my pillow. “Eleven of twelve are good. Do lock the kitchen. Sorry about the tart.”",
      replies: [
        {
          say: "She ate the tart?",
          back: "Half of it. She had cut it in two with great care, and covered my half with a saucer. The captain resigned over the kitchen. I refused to accept it. In all fairness it was a remarkable tart.",
          later: "The kitchen is locked now. This morning there was half a bun upon my pillow, under a saucer. The note reads, “Better. Try the chimney.”",
        },
        {
          say: "On your pillow? While you slept?",
          back: "She writes that I lie like a stone effigy and that I ought to try a softer bolster. It has been a long while since anyone stood over me in the dark, and I am surprised to find that I have slept rather better since.",
        },
        {
          say: "I’d have told her where.",
          back: "I had assumed that you did. It is a relief to know she found it unassisted. I have offered her a post. She enquired very seriously whether it would involve knocking.",
        },
      ],
    },
    {
      id: "huaqing_g_tariff_song",
      about: ["mingyue"],
      line: "Ming Yue asked me for an honest opinion of her new ballad. I said that it was moving, but the third verse misrepresents the grain laws. She has not spoken of it since. Then yesterday I heard it sung in the street. She has fixed the verse.",
      replies: [
        {
          say: "Does it still scan?",
          back: "Better. She has rhymed “levy” with “heavy”, and a carter next to me was in tears. I have issued that law on four occasions with an explanatory note, and that is the first time that anybody has understood it.",
          later: "Ming Yue writes that she owes me, for legal advice, one song upon a subject of my choice. I am trying to decide what I have never been able to explain.",
        },
        {
          say: "You were in the street?",
          back: "In a plain robe, behind a cabbage stall. It is the only place from which one can hear anything. If you mention the cabbages to Chancellor Lü, I shall have the ballad rewritten, and you will not care for your verse.",
        },
        {
          say: "You’re a harsh critic.",
          back: "So she said. And then, “Everybody else just claps, darling.” I knew precisely what she meant. We had a very quiet cup of wine after that, on the bench at the back, like two people out of uniform.",
        },
      ],
    },
    {
      id: "huaqing_g_two_prescriptions",
      about: ["guwen", "shenlian"],
      line: "I consulted two physicians about my headaches, separately, and did not mention it. Gu Wen prescribed rest. Shen Lian prescribed a week of bad company. Each has now discovered the other’s bottle upon my desk, and I am the patient in a war.",
      replies: [
        {
          say: "Which one are you taking?",
          back: "Both, at an hour’s interval. They have begun to write upon each other’s labels. Yesterday I found an entire quarrel about the liver conducted round the neck of a bottle. I read it twice. My head did not hurt at all.",
          later: "The two of them met at my bedside, and argued across me until midnight. I fell asleep during a point about ginger. They have each claimed the cure.",
        },
        {
          say: "I prescribe the bad company.",
          back: "So I had concluded, or I should not be sitting here. You are to be taken in the evening, villain, with a board and a little wine. There were no instructions as to when one should stop.",
        },
        {
          say: "They used to be worse.",
          back: "So I understand. He bore true witness against her once, and I have presided over many such cases. I never before saw the two parties come back, twenty years on, to dispute over who had made my tea too strong.",
        },
      ],
    },
    {
      id: "huaqing_g_wrong_empress",
      about: ["meiying", "shuyao"],
      line: "Mei Ying came to luncheon as me. Shu Yao curtsied to her, for form’s sake, then turned and curtsied to me, lower. I asked her how she had known which was which. She said that the other one had looked happy to see the soup.",
      replies: [
        {
          say: "Ouch.",
          back: "It was said with great gentleness, and that is what made it carry. I looked at the soup. It was a perfectly good soup. I have since made a point of greeting my luncheon, and the cook has asked if he is to be promoted.",
          later: "Mei Ying came as me again. This time Shu Yao had to look twice. I had smiled at the noodles in advance, and I consider it a victory for the throne.",
        },
        {
          say: "How was her impression?",
          back: "The voice was exact. The walk was a slander. I do not, I trust, enter a room as if I had come to repossess it. Lü was there. I asked him directly, and he objected to the question.",
        },
        {
          say: "Did you send her away?",
          back: "I asked her to stay on and do the afternoon audience. She lasted for an hour. She came out as herself, ears and all, and lay down upon my carpet, and said, “How are you not dead?” It was kindly meant.",
        },
      ],
    },
    // ---- What you did ----
    {
      id: "huaqing_g_four_hours",
      about: ["qingcheng"],
      when: { beat: "ch9_b4" },
      line: "The night of the last ledger Gu Qingcheng and I sat on in the Jade Hall, long after you had gone. The first hour was business. In the second she told me that I had always walked too loudly outside the girls’ dormitory.",
      replies: [
        {
          say: "You used to check on them?",
          back: "On cold nights. I believed that I was silent. She says the whole room lay there with their eyes tight shut until I had gone by, and afterwards felt quite safe. She was fourteen. I had thought that she never knew I came.",
          later: "I went by the dormitory last night, from habit. It has been empty for years. I found that I was trying to walk quietly.",
        },
        {
          say: "And after that?",
          back: "I shall tell you what I told Lü, that the conversation was full and frank. She threw a cup. It was a good cup, and I had earned it. We picked up the pieces together, as neither of us would ring for a maid.",
        },
        {
          say: "You both looked dreadful at breakfast.",
          back: "We had not been to bed. You saw two women declining to look at each other over the eggs. Then she passed me the vinegar before I had asked for it. She had remembered, after nine years, and I could not finish the egg.",
        },
      ],
    },
    {
      id: "huaqing_g_melon",
      about: ["lingxiao"],
      when: { flag: ["ch9_cang_confessed"] },
      line: "You let Cang read out his own verdict and walk down the stair a mortal. I opposed it, civilly. Last week Ling Xiao told me, drily, that he had seen him in a market. The Patriarch of the Upper Court was trying to choose a melon.",
      replies: [
        {
          say: "Did he choose well?",
          back: "He stood there a quarter of an hour. No one had written down which. Ling Xiao says he took the wrong one in the end, and carried it off in both arms like a man who had been handed a child.",
          later: "I dreamed of the melon. I have hated that man for a thousand years, and I cannot get the arms out of my head. It is exceedingly inconvenient.",
        },
        {
          say: "Do you still oppose it?",
          back: "He killed my husband, and I should have liked to watch the sentence carried out. I say so plainly. But I have looked at the vacancy where he used to stand, and there is no blood on it. I must get used to that.",
        },
        {
          say: "I thought of you, deciding.",
          back: "I know it. I was not asked, and I ought to say that I was glad not to be. It was not for me to nod, villain, nor to shake my head. I could not have done either and slept.",
        },
      ],
    },
    {
      id: "huaqing_g_cang_gone",
      about: ["shenyi"],
      when: { flag: ["cang_devoured", "cang_released"] },
      line: "The morning after Cang died, I found Shen Yi at the foot of his empty dais with a broom. There are forty servants for that floor. She said that somebody ought to do it who had been afraid of it.",
      replies: [
        {
          say: "What did you do?",
          back: "I took off my rings and fetched a second broom. We did the entire hall. She sweeps in straight lines and I do not, as it turns out, sweep at all. By noon it was only a floor.",
          later: "The dais is to be a reading room. Shen Yi chose the lamps. A junior clerk fell asleep in there on the first day, and the two of us stood guard over him.",
        },
        {
          say: "Did you sleep, that night?",
          back: "Like a child, for the first time in a thousand years. In the morning I looked at your hands, to see whether they shook. They did, a little. Had they been steady, I should have had to think again.",
        },
        {
          say: "You sweep badly?",
          back: "I raised the dust from one side of a very large hall and escorted it to the other. She watched me with such tact. Then she said, “It is a style, Majesty,” and I laughed so that it rang in the roof.",
        },
      ],
    },
    {
      id: "huaqing_g_bride",
      about: ["shenyi", "qingxue"],
      when: { flag: ["ch9_wuya_bride"] },
      line: "Eleven strokes, villain. Shen Yi beat Jiang Wuya in eleven strokes, before the whole Tribunal, and I was obliged to sit with my hands in my lap. I had bruises on both palms. Su Qingxue, beside the pillar, was counting aloud.",
      replies: [
        {
          say: "Did you tell her you were proud?",
          back: "I told her that her ninth was a trifle wide. She thanked me. I went back to my rooms and wrote down what I ought to have said. It is sealed, with her name upon it. I have moved it twice nearer the door.",
          later: "The letter has reached the small table by the door. Shen Yi came past it yesterday and set it straight. I very nearly spoke.",
        },
        {
          say: "Heaven chose him for her.",
          back: "Heaven never asked whether he was any good. I had met him. He admired his reflection in my floor. If she had not dealt with him in eleven, I had a document ready that would have done it in one.",
        },
        {
          say: "Qingxue was enjoying herself.",
          back: "She got as far as nine and lost her composure entirely. I am told that it was a cheer. The two of them went down the stair afterwards like girls let out of a lesson, and one of my guards swears he heard skipping.",
        },
      ],
    },
    {
      id: "huaqing_g_married",
      about: ["yunxi", "yemo"],
      when: { wed: "huaqing" },
      line: "Now that I am your wife I am asked for advice. I. Yun Xi came to enquire how one stops being formal at breakfast. Ye Mo had come for the same thing, an hour earlier, and claimed that it was on behalf of a friend.",
      replies: [
        {
          say: "What did you tell them?",
          back: "The truth. That on the first morning I addressed you across the congee as “the honourable party opposite”. Yun Xi patted my hand. Ye Mo laughed so loudly that my window cracked, and then went quiet and asked what one does about the elbows.",
          later: "Yun Xi reports success at breakfast. She said “pass the salt” with no title at all. She was so overcome that she forgot to use the salt.",
        },
        {
          say: "You were very formal.",
          back: "I had drawn up an agenda. You ate the corner off it, I recall, and asked if there was any other business. I have been married three times, villain, and that was the first morning on which I laughed before the tea.",
        },
        {
          say: "Refer them to me.",
          back: "They have both been to you. You told Yun Xi to be herself and you told Ye Mo to be nice. I have seldom seen counsel so well meant that did so much damage. Leave the wives to the wives.",
        },
      ],
    },
    {
      id: "huaqing_g_chancellors",
      about: ["fengzhi", "waner"],
      when: { office: { id: "chancellor" } },
      line: "My old Lü has been down to inspect your Chancellor’s office. He made notes. Feng Zhi then gave her opinion of his notes, at length, and Ye Wan’er gave hers of Feng Zhi. I could hear it from the stair.",
      replies: [
        {
          say: "What did Lü conclude?",
          back: "That the filing is a disgrace, the tea is better than ours and that people were laughing during working hours. He has asked for a month’s study leave, in order to find out how it is done.",
          later: "Lü has returned from your Chancellery with a plant for his desk. He objected to my noticing it.",
        },
        {
          say: "Who won, in there?",
          back: "Wan’er. She agreed with everything Feng Zhi said, in a tone that made her withdraw it. It is a rare gift. I should have paid a great deal for it in the year of the two regents.",
        },
        {
          say: "I’d have hidden as well.",
          back: "You did. I saw your boots beneath the curtain in the records room. A ruler should always know where the second door is, villain. I was behind it myself, with a biscuit.",
        },
      ],
    },
    // ---- Late at night ----
    {
      id: "huaqing_g_floods",
      night: true,
      about: ["xuanji"],
      when: { lovers: true },
      line: "I am informed that I granted Xuan Ji a province in my sleep. She had the grant witnessed by a teapot. Lü has looked into the matter, and it is his grave opinion that it may be binding.",
      replies: [
        {
          say: "Which province?",
          back: "The one with the plums. I even warned her that it floods, and that is what troubles him. It shows a sound mind. She has appointed a governor already. I believe that it is the goose.",
          later: "The Matron’s first act as proprietor was to send me a bill for the plums. There was an error near the foot of it. I corrected it in bed, on her back.",
        },
        {
          say: "What do you say about me?",
          back: "I have it from the same witness that I grant you leave to approach. I hold up the coverlet, apparently, whether or not you are there. You might bear it in mind on the nights when you work late. My arm grows cold.",
        },
        {
          say: "Grant me something now.",
          back: "I am wide awake, and must therefore be asked properly. Come round to this side of the table. No, leave the board. I find that I can be petitioned at very close quarters, and that I am inclined to be lenient.",
        },
      ],
    },
    {
      id: "huaqing_g_night_silk",
      night: true,
      about: ["chilian"],
      line: "I consulted Chi Lian about night attire. It was a question of supply. She looked at what I had, the white, with the collar, and asked who had died in it. A box arrived the next day. It weighs less than its lid.",
      replies: [
        {
          say: "And do you wear it?",
          back: "You have seen it. You were silent for so long that I began to draft an apology. In three thousand years of governing men, I had never before seen one forget his own name.",
          later: "Chi Lian enquired how the box was received. I told her that the matter was taken up at once, and at length. She has never laughed at anything I said before.",
        },
        {
          say: "I liked the collar.",
          back: "Do you know, I thought that you might. She said that too. “Keep one with buttons, he will want the work.” I was very much shocked, and I have had two more made.",
        },
        {
          say: "What did it cost?",
          back: "She would not let me pay. She said to consider it public works. I have entered it under “lighting and ventilation”, and Lü has initialled the page without a murmur. He has not looked me in the eye since.",
        },
      ],
    },
    {
      id: "huaqing_g_the_others_sleep",
      night: true,
      about: ["yemo", "lengshuang"],
      line: "We have been comparing you, villain. Ye Mo began it, over the accounts. She maintains that you talk in your sleep. Leng Shuang said, “He hums.” It was then perfectly silent, and they both turned to look at me.",
      replies: [
        {
          say: "What did you tell them?",
          back: "I said that I had no information. It was the worst lie of my reign. You hold on, I might have said. One wakes at the fourth bell and finds one’s wrist in custody. That is no business of the accounts.",
          later: "You held on again last night. I had an audience at dawn. I sent word that I was detained, and it was the plain truth.",
        },
        {
          say: "What do I hum?",
          back: "Leng Shuang would not say, but her ears turned pink. Ye Mo has offered her a silver mine for it. She replied that the mine was insufficient. I had not known that a hum could be secured against so much ore.",
        },
        {
          say: "I demand equal disclosure.",
          back: "Very well. One of them kicks. One of them steals the pillow and denies it with it in her arms. The third sleeps like an effigy until she is spoken to, and then not at all. You may guess, and I shall watch your face.",
        },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: "The {realm} is yours, then. I have had the maps altered. My cartographer asked which colour. I said to leave it as it was, and to put your name in small letters. He understood that it was a compliment. I hope that you do.",
        replies: [
          { say: "Small letters?", back: "Conquerors want large ones, and are painted over within the century. If you would like to be on that map in a thousand years, see to the roads. I have some notes. There are nine volumes." },
          { say: "I understood it.", back: "Good. Then you may have the other half. I took my first territory at two and twenty, and I did not sleep for a month. If you should be awake tonight, I generally am." },
        ],
      },
      {
        line: "I have read the report on the {realm}. All of it, including the appendix. You paid for the broken fences. I have known eleven emperors’ histories by heart, and there is not one fence in them.",
        replies: [
          { say: "They were good fences.", back: "I dare say. You will be told that it was weakness. Ask whoever tells you what became of the emperors. They hang in my gallery, and none of them has had a visitor in centuries." },
          { say: "You read the appendix?", back: "Always. The truth is put there, in the hope that one will be tired. Yours says that you went back for a drummer’s boot. I shall not mention it in public. I merely note it." },
        ],
      },
    ],
    arrival: [
      {
        line: "{who} has entered your service, I am told. I have sent the usual gift of welcome. It is a plan of the palace stairs with the slippery ones marked. You would be amazed how much loyalty begins there.",
        replies: [
          { say: "Which ones are slippery?", back: "The third, the ninth, and any upon which Lü is standing. I had to learn them on my own in a crown that weighed as much as a calf. I do not see why anybody else should." },
          { say: "Very thoughtful of you.", back: "It is policy. New people are looked at a great deal and spoken to very little. I asked {who} what the journey had been like. I gather I was the first. You might have a word with your household." },
        ],
      },
      {
        line: "I have made the acquaintance of {who}. I was given a very correct bow and, when I turned the corner, I distinctly heard a long breath let out. I waited there a moment. One should allow people their breath.",
        replies: [
          { say: "You’re rather alarming.", back: "It is the sleeves. I have thought of having smaller ones made for corridors. In the meantime you may tell {who}, as if by accident, that I was once sick into a ceremonial urn." },
          { say: "First impression?", back: "Favourable. The eyes went to the exits, then to the food, then to me, and that is the right order. I give it a month before someone in this court is being told a secret." },
        ],
      },
    ],
    wedding: [
      {
        line: "You have married {who}. I attended with a full retinue and a handkerchief. I used the handkerchief. If anyone enquires, there was incense.",
        replies: [
          { say: "There was no incense.", back: "Then I shall have some burned retrospectively. She said her vow without looking at the paper, villain, and she looked at you as one looks at a lit window. I am not made of jade, whatever is on the coins." },
          { say: "Does it trouble you?", back: "For the length of one toast. Then she came and asked me, very low, whether one is supposed to feel so frightened. I said yes, and held her train. I have found that it is difficult to envy a person whose train one is holding." },
        ],
      },
      {
        line: "My wedding gift to {who} was a legal opinion. It establishes that a wife cannot be compelled to be cheerful before noon. It is watertight. I had wanted one for myself for two marriages.",
        replies: [
          { say: "Whose side are you on?", back: "Hers. You have a sect, a court and a great many people who laugh at your jokes. She has one afternoon’s practice at being married. I consider that I have restored the balance." },
          { say: "I’ll keep it by the bed.", back: "She already does. There are two clauses that concern you. The first is about cold hands. For the second you must ask her, and I should do so kneeling." },
        ],
      },
    ],
    unwritten: [
      {
        line: "The thread of {who} has turned violet. We felt it in the Cloud Hall like a step missing upon a stair. Three oracles sat down. I sent for wine, and I had the good cups brought up, the ones for coronations.",
        replies: [
          { say: "It deserves the good cups.", back: "It deserves them better. A crown is put on by other people. That was taken off by its owner, and with nobody holding the ladder. I drank it standing." },
          { say: "Three oracles sat down?", back: "They had been reading that line for years, and there was suddenly nothing on the paper. One of them burst into tears. The youngest asked whether this meant that they might go to lunch." },
        ],
      },
      {
        line: "I understand that Heaven has nothing further to say of {who}. I spent three thousand years drafting law for a world in which that could not occur. I have had to order more shelves.",
        replies: [
          { say: "Is that a complaint?", back: "It is the best news that my archivists have ever been too busy to celebrate. I have written the first new entry in my own hand. “No provision applies.” I looked at it for some time." },
          { say: "What would you tell them?", back: "That the first free morning is very large, and one ought to begin with something small. I should suggest toast. I had it from {who} later that it was good advice." },
        ],
      },
    ],
    couple: [
      {
        line: "{who} have formed an attachment. They came to inform me of it formally, side by side, and had prepared remarks. Neither could remember them. I said that the petition was granted, and there was no petition.",
        replies: [
          { say: "You approve, then.", back: "I should have approved in the autumn, when they began to share an umbrella on dry days. I am seldom consulted at the proper stage. I have given them the umbrella. It was mine." },
          { say: "Were they nervous?", back: "One was holding the other’s sleeve and believed that it was her own. I have received conquering armies with less feeling. When they had gone I found that I was smiling at a door." },
        ],
      },
      {
        line: "The registry has asked me how {who} are to be entered. The form provides for one line. I have had the form reprinted. It was a poor form, and it had stood for nineteen hundred years for want of anybody happy enough to spoil it.",
        replies: [
          { say: "What does the new one say?", back: "Names, date, and a space marked “as they please”. The clerks are terrified of the space. {who} filled it with a drawing of two cups, and it has been stamped." },
          { say: "You old romantic.", back: "I am a reforming monarch. If the effect of my reforms is that two people walked out of a government building laughing, then I am prepared to be accused of it. Do lower your voice." },
        ],
      },
    ],
    office: [
      {
        line: "I see that you have sealed {who} to an office. I sent across my condolences and a paperweight. In the first week everything blows off the desk. No one ever admits it.",
        replies: [
          { say: "Is it a wise appointment?", back: "I read the first three rulings. The second is wrong, and there is a note pinned to it that says so. I have had ministers for a hundred years who never pinned that note. Yes, villain. It is wise." },
          { say: "Did you have a paperweight?", back: "I had a general. He was very large, and he sat on things. I would not suggest it as a system. {who} has been given a bronze tortoise, and it will ask for nothing in return." },
        ],
      },
      {
        line: "{who} now bears a seal of yours. I have only one piece of advice for new officials, and I deliver it in person. Eat before you decide anything. I once lost a river to a missed luncheon.",
        replies: [
          { say: "An entire river?", back: "I was short with an envoy, and he took it personally, and there is now a lake. It is quite a pretty one. I have had a bench put there. One should be able to sit down beside one’s errors." },
          { say: "How was it taken?", back: "I was asked if I had eaten, myself. I had not. We shared a very indifferent pie on the steps of the office, {who} and I, and settled a boundary by accident. I believe that you have chosen well." },
        ],
      },
    ],
    realm: [
      {
        line: "You have attained {realm}. The bells here rang of their own accord. I was in the middle of a sentence, and I regret to say that I did not finish it. The tax on lamp oil has been left hanging upon a comma.",
        replies: [
          { say: "I’m sorry about the oil.", back: "The lamp-sellers are not. They have declared a holiday. You may repay me by sitting there quietly, so that I can satisfy myself that all of you has come back." },
          { say: "Were you worried?", back: "I was informed at every stage by a relay of six cranes. That is not worry. It is administration. The cranes are exhausted, and I believe one of them has bitten Lü." },
        ],
      },
      {
        line: "{realm}. I have seen perhaps a dozen people reach it, and I watched what they did on the following day. Most went to look at their own statue. You have come here to play a game that you are likely to lose.",
        replies: [
          { say: "The company is better.", back: "Statues are poor conversation, it is true. I have several. You may move first, villain. It is the only mark of respect that I can offer without somebody writing it down." },
          { say: "Likely to lose?", back: "You have remade your body in thunder, and you still leave that corner open. I find it a great comfort. I should not know what to do with a man who had improved in every respect at once." },
        ],
      },
    ],
    shadow: [
      {
        line: "I am told that you answered the last alarm in person. I have marshals for that. So have you. I had the report read to me twice, and the second time I listened only for whether you were limping.",
        replies: [
          { say: "I wasn’t limping.", back: "“The Sovereign descended the slope with care.” I have edited dispatches for three thousand years. I know what that says in plain language. Put the foot upon the stool." },
          { say: "They were frightened down there.", back: "Yes. And they saw you come over the hill yourself, and that is a thing which cannot be delegated. I disapprove, and I should have done the same. Both have been entered." },
        ],
      },
      {
        line: "The matter in the hills is closed, I hear, and by your own hand. A village there has sent me a petition. They wish to know the correct form of thanks for a villain. The registry had nothing suitable.",
        replies: [
          { say: "What did you tell them?", back: "To plant something. They have chosen turnips. You are to have an avenue of them. I would go and see it when it is up, and I would keep a very straight face." },
          { say: "No thanks needed.", back: "It is not for you that they need it. One cannot sleep properly under a debt. Take the turnips, villain. I refused a basket of eggs once, out of modesty, and an old man has never forgiven me." },
        ],
      },
    ],
    ruling: [
      {
        line: "I had your last ruling read aloud to my junior justices. They argued for two hours. One threw a slipper. I have been trying to get that class to care about a boundary dispute since the spring.",
        replies: [
          { say: "And what did you think?", back: "That you were four parts right, and that you knew which was the fifth. You looked back at the loser before you rose. The clerk recorded it. I have circled it for the class." },
          { say: "Who threw the slipper?", back: "The quiet one, at the back. She will make a very fine judge. I had the slipper returned to her on a cushion, with a commendation, and she has not taken it off since." },
        ],
      },
      {
        line: "Your petitioners go home by my road sometimes. I have a man there who sells pears, and listens. He reports that yours walk slower than mine, and that they talk about their supper. I consider that the highest result obtainable.",
        replies: [
          { say: "Their supper?", back: "A person who has been wronged talks of nothing else. When the talk goes back to turnips, the thing has been settled. It took me five centuries to find that out, and I have it now for the price of a pear." },
          { say: "You spy on my petitioners.", back: "I sell them pears. They are excellent pears, and sold at a loss. If your people prefer to be overheard with their mouths full, I cannot see that it is a matter for the envoys." },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: "I am advised that you lost to {who} at {game}. You need not look round for the informant. There were three, and they agree, and that in itself is most unusual.",
        replies: [
          { say: "I demand to see the evidence.", back: "It is before me. You have sat down a finger’s breadth lower than you did on Tuesday. I shall make no allowance for it on the board, but I have had the better cushions brought." },
          { say: "{who} played very well.", back: "So the reports say. They also say that you shook hands and laughed. I have known two kings who could lose with grace, villain. I married the one, and I put the other on a coin." },
        ],
      },
      {
        line: "{who} has the better of you at {game}, it seems. There was a small celebration in the corridor. I had to step round it. I was offered a piece of cake, and I accepted, as a neutral power.",
        replies: [
          { say: "There was cake?", back: "Plum. I inferred that it had been baked beforehand. {who} either had great confidence in the outcome, or was prepared to call it consolation. I should respect either, and I had a second slice." },
          { say: "Neutral? You?", back: "I had a copper on you. I shall say no more about it. A sovereign who has gambled away public confidence may at least attempt to win it back, and the board is in front of you." },
        ],
      },
      {
        line: "You were beaten at {game}. Good. I do not say it unkindly. Everybody ought to be beaten once in a while by {who}, or by someone like that, who will still pass one the salt afterwards.",
        replies: [
          { say: "Were you ever?", back: "Not for the first two thousand years. They let me win. I took myself for a master, until a groom’s boy who did not recognise me had my last eleven coppers. I made him a present of the horse." },
          { say: "It still stings.", back: "It is supposed to. Do keep it. I have ruled among people who had forgotten what it felt like, and one could not trust a single one of them with a pair of scissors." },
        ],
      },
    ],
    won: [
      {
        line: "I hear that you defeated {who} at {game}. My congratulations. I have laid out this evening’s board accordingly. You will observe that I have taken the side with the better light.",
        replies: [
          { say: "You’re worried.", back: "I am attentive. I was attentive also at the siege of the Nine Gates, and the light was behind me on that occasion too. Pray begin, before you have quite finished being congratulated." },
          { say: "I had a lucky day.", back: "I do not recognise luck. I recognise a man who came straight from one table to another when he might have gone to bed a winner. It is either courage or appetite. We shall find out which." },
        ],
      },
      {
        line: "The word in the corridors is that {who} has lost to you at {game}, and has asked for the board to be left as it stands. That is a scholar’s request, villain. I should expect to be studied.",
        replies: [
          { say: "Should I be concerned?", back: "Next time, certainly. A sulking opponent is no danger to anyone. One who goes back at night with a candle, to see where it went wrong, will have you by midsummer. I speak as one who owns that candle." },
          { say: "What’s there to study?", back: "Your left hand. It goes to your ear when you are bluffing. I have not told {who}. I am telling you, because I dislike an advantage that I did not have to work for." },
        ],
      },
      {
        line: "So you prevailed at {game}. {who} speaks well of you, even so. I went to some trouble to find out. I do not think that much of winners as such, but I like one whom the loser will defend.",
        replies: [
          { say: "What was said of me?", back: "That you put the pieces away yourself, and asked about supper. It is a very small thing. I have dismissed ambassadors for want of it, and I have married for it, once." },
          { say: "And if I beat you?", back: "Then I shall speak well of you to {who}, through my teeth, by way of an official statement. It has never yet been required. I have a draft somewhere, and it is extremely short." },
        ],
      },
    ],
  },
  views: {
    yunxi: "She apologises to doors. I once took it for weakness, and then I read her valley’s records. In a hundred years not one family there has gone hungry, and in every margin she has written that she ought to have acted sooner. I have ministers who should be made to copy it out.",
    chilian: "She receives ambassadors lying down. I have tried it, in private. It requires a very great deal of confidence, and a better back. She sees through flattery at forty paces, and I suspect that she lies there chiefly in order to have a clear view of people’s hands.",
    fengzhi: "She was raised as I was, by clerks. She will tell you the cost of a thing to hide from you that she wants it. I find that I watch her at council as one watches a child walk along a wall. She has never yet fallen. I wish that somebody had told her she may.",
    lengshuang: "We have the same trade. She wastes nothing, and least of all words, and I have learned to look for what she has not said. When a lamp went out beside my chair she lit it, and returned to her place. I have received coronation gifts that meant less.",
    xuanji: "She keeps no guard, no gate and no secretary, and yet everything in the south of any importance is decided at her table. I have studied it as a system of government. I cannot find the mechanism. She only asks whether you have eaten. I had not, as it happened.",
    fengling: "She thumps the table, and it is always on behalf of somebody else. Her accounts are appalling. There is a column in them headed “owed to widows”, with the sums in a very large hand, and it has never once been short. I would lend that woman my treasury, though not my crockery.",
    yemo: "She stole a Minister of mine at the Grey Ford and has never returned him. He writes to say that he is happy. She is vain, venomous and quite tireless, and if she were to stop insulting me I should send every physician that I have. Do not repeat it. She would have it engraved.",
    xinglan: "She states a thing once, and is baffled when it is not enough. I was exactly so at her age. When she thinks that nobody sees her, she holds her cup in both hands like a child. I have grown careful to be looking at something else. It is a small courtesy, between towers.",
    chiyue: "Everyone else I meet has read of me in a schoolbook. She had never troubled to. She was old when my hill was a sea bed, and she looks at my crown as one looks at a hat on a goat. I sleep better for knowing that she is under the same sky, tear and all.",
    linyue: "She thanked my footman, and asked after his mother, and he has been of no use to me since. One might take her for simple. I had her read a harvest report, and she put her finger straight upon the village that was lying. She said it was only that they must be ashamed.",
    waner: "She enters a room as though she had been paid to ruin it. I am very fond of her. She asked me what the hardest part of being a villainess was, and I told her the shoes. She laughed, and then she looked at me quite differently, and said, “Yes. The standing about.”",
    qingxue: "Her posture is without fault. I know what it costs, and I have told her so, and she very nearly sat down. She takes an oath as others take a cold bath. I was relieved to learn that she steals fried things from the kitchen. A saint ought to have one drawer that sticks.",
    shenlian: "She prescribed for my headaches. “Less empire.” I asked if there were an alternative, and she said willow bark, and that it would not work. I have had court physicians for three thousand years, and every one of them took my pulse on his knees. She sat on my desk.",
    ruoxi: "I gave her a commendation, and she inspected the clasp and told me that it was badly soldered. It was. She is as straight as a rule. She had left one large woollen stocking on the arm of my throne, and I believe that it was a tribute. I have it still. It fits the sceptre.",
    qingcheng: "She came to me at fourteen, and could already read a room better than my Chancellor. I gave her away before I had troubled to know what she liked. She now knows everything about everybody. I know that she takes her noodles without coriander. It is not enough, but it is where I have started.",
    sutang: "I was told that there was a serving girl who ran Cloudpeak, and I assumed it to be a figure of speech. She moved my chair out of the draught without asking me. When I thanked her by name she dropped a spoon. I have since learned the names of all my own maids. There are ninety.",
    luchen: "He saluted me with such force that he struck himself upon the brow. I returned the salute. I could do nothing else. He speaks to his boots, and I am informed that they are called Courage and Also Courage. I have commanded legions with less in either foot.",
    hanfeng: "He does not bow. He nods, as one tired person does to another at the change of a shift. It is the only correct greeting that I have had from any soldier. He mended the hinge upon my side gate while he waited, and he told no one, and I know it because it no longer sings.",
    mingyue: "She plays like an angel and rises like a bear. I summoned her for nine, and she came at four, with no apology and a new song. The song was about a woman who waits by a window for a person who is late. I had been. I could not decide whether to applaud or have her arrested.",
    huaqian: "I find her restful. She does not chatter, and she knows where everyone is. She informed me that there are eleven ways to kill me at my own desk, and that she had seen to nine of them for me. I asked about the other two. She said that those were for my peace of mind.",
    xiewuyou: "He forged my seal, some years ago, and improved it. My own engraver wept. He confessed this to me over tea, so miserably that I appointed him to redesign it. He asked whose style I should like. I said his. I have been waiting five weeks, and I hear he is very happy.",
    zhaolinyu: "She calculates aloud. It is a pleasure to me, for everybody else in my presence does it silently and with a smile. She told me what the Cloud Throne would fetch at auction. It was less than I had hoped. She said that the difficulty would be in finding someone fool enough to sit on it.",
    liuqing: "She called me “patron” and then sold me a fan. I needed no fan. I had been cheated so agreeably that I went back for another. I looked into her house afterwards, as one does. Every girl in it can read, and has her own money. I have universities that cannot say so much.",
    baizhan: "He stood outside my door for an entire night, unasked, because the lock looked poor. In the morning he said, “Quiet.” I thanked him. He considered it, and then he said, “Good quiet.” I have been serenaded by three schools of poets, and I do not recall one line.",
    yaoling: "She put her feet in my reflecting pool. It has been forbidden since the second dynasty. She said that it was lonely water. By evening there were frogs, and I have not had the heart to minute it. I go down there after the last bell. They have a great deal to say for themselves.",
    xiuyin: "We sat together for an hour, and neither of us said a word. I had begun by thinking of topics. After a while I stopped. As she left she pointed to a floor tile in the gallery that has rocked for six hundred years and tripped nine envoys. It is quite level now. I almost miss it.",
    guwen: "He took my pulse, wrote something down and would not let me see it. I am not accustomed to that. I pressed him. It said, “Tired. Has been told so by nobody.” He gave me a powder labelled for worms, so that my staff should not ask. I consider him a very great physician.",
    qinshuang: "She challenged me to a race up the Verdict Stair. I declined. She asked if it was because I was old. I took off my shoes, villain. I shall not tell you the result. I will tell you that Lü has filed an objection, and she has asked me for the best of three.",
    yingxue: "She is a doorkeeper by nature, and I trust doorkeepers. She slept across my threshold with a wolf cub upon her feet, and when the dawn council applauded the harvest she went out by the window. She was in the pear tree until noon. I had her breakfast sent up on a pole.",
    yanfeiyan: "I tried once to hire him away from the Empire. He refused, and shared his bread with my envoy, who had not been fed on the road by me. I improved my envoys’ rations. He names a mule after a politician and then treats it with perfect kindness. I think that it is his idea of justice.",
    duguxue: "She does not make conversation. She looked round the Long Gallery at eleven emperors and said, “Which of them could fight?” I said none. She said, “You could.” She then went back to her fish. It was the most thorough review of my dynasty that I have had from anyone.",
    yanming: "She was shown the crown jewels, and laughed at the size of them. Then she turned the sceptre over and found the spot where some nervous apprentice had slipped, six centuries ago. “Thought nobody’d see, poor lad,” she said, and put her thumb on it. I have looked at it daily since.",
    tieshan: "He is the only instructor that I have had who praised the pan. He is so large and so careful, and he laughs at his own jokes before he reaches them. I once asked him what he would do with absolute power. He thought it over and said that he would like a bigger pot.",
    meiying: "She walked my Long Gallery as me, for an hour, and was obeyed. It was the ears that gave her away. I had her brought before me, and asked how she had found it. “Lonely shoes, Majesty,” she said. I had not expected to be understood by a burglar. She may come again. She has asked for a cushion.",
    shuyao: "She curtsies in a fashion four centuries out of date, and very beautifully. I am one of the few people living who can return it. She stops at the foot of every stair, as if to let someone else go up first. I have taken to waiting there with her. I am in no great hurry myself.",
    yanluo: "He asked for the regulations of my Tribunal, and sent them back with the errors marked. There were two hundred and four. He begged my pardon for the tone. People fall silent when he sits down. I do not, for they do it to me also, and it is very pleasant to have somebody to be silent with.",
    shenyi: "She swore her sword to me at twelve years old. I have been cold to her ever since, and I had my reasons, and they were good ones, and I would give a province to have had worse. When she laughs she still looks round to see whether it is allowed. I look out of the window, so that it is.",
    qingmo: "In six hundred years she has written down everything that I ever said, and in the margin, now and then, a dot. I asked her what the dots were. She went scarlet. They are the occasions upon which I was funny. There are thirty-one. I had believed that no one noticed.",
    lingxiao: "He was the best marshal I had, and he left me for a better reason than any of the others had for staying. He used to stand between me and the draught, and say that he was guarding the door. When we pass on the stair now we both look to the front. It is a species of conversation.",
    moqing: "He sat on my steps for years, reading the stars to anyone with a bun to spare. I never had him removed. He told my fortune once and did not flatter. “You will be laughed at, Majesty, by someone kind.” I had him write it down. I have waited longer for worse prophecies.",
  },
};
