// Queen Leng Shuang's gossip at the game table (types.ts): reports, delivered gravely; “I” only when something gets through.
import type { TableGossip } from "./types";

export const GOSSIP_LENGSHUANG: TableGossip = {
  id: "lengshuang",
  talks: [
    // ── Chi Lian ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_bills",
      about: ["chilian"],
      line: `Before We had ever met Chi Lian, she sold Us cinnabar, and her sums were a disgrace. We corrected them, and paid the difference. In return We received a letter of three words. ‘Are you ill?’`,
      replies: [
        {
          say: "What did you answer?",
          back: `‘No.’ It took Us three years. The first drafts were longer. Several of them did not concern Our health.`,
          later: `You will not mention the drafts to Chi Lian. She believes that We were being curt. We have allowed her to believe it. It is so decreed.`,
        },
        {
          say: "Were the sums truly so bad?",
          back: `Where a seven belonged, she had drawn a small lotus. We tried the value seven throughout, and the account balanced. It is the only code that Frostveil has ever broken without meaning to.`,
        },
      ],
    },
    {
      id: "lengshuang_g_skates",
      about: ["chilian"],
      when: { concord: "kiss_chilian_lengshuang" },
      line: `We are teaching Chi Lian to skate. She declines to bend the knee. We have explained that it is a matter of balance. She has explained that it is a matter of three hundred years. She then went through the ice.`,
      replies: [
        {
          say: "Has she improved at all?",
          back: `On the ninth day she bent one knee. We entered it in the ledger, with the hour. The guard who holds the mattress wept, and had to be relieved.`,
          later: `She has bent the other. There was no one there but Us, and she has forbidden Us to write it down. We are therefore telling you.`,
        },
        {
          say: "Why teach her at all?",
          back: `My mother taught me on that ice. Afterwards I used it for something else. *She sets her piece down very exactly.* I should like it to have been used for falling over and being laughed at. That is all.`,
        },
      ],
    },
    {
      id: "lengshuang_g_draft",
      about: ["chilian", "yingxue"],
      when: { concord: "couple_chilian_lengshuang_2" },
      line: `There were forty-four drafts to Chi Lian. We have now written a forty-fifth. Ying Xue has read it. She came before Us, saluted, and asked which outer pass it was to be.`,
      replies: [
        {
          say: "Which pass was it?",
          back: `None. We gave her the letter, and told her to see that it arrived. She went down that mountain on a door, Sovereign. We could hear her from the balcony. She was cheering.`,
          later: `Ying Xue has asked whether there will be a forty-sixth. She has already taken a second door off its hinges. The linen room is open to the public.`,
        },
        {
          say: "What does it say?",
          back: `That the brazier she left in the east wing is still lit each night, although nobody sits by it. *Her voice drops.* That is untrue. I sit by it.`,
        },
      ],
    },
    {
      id: "lengshuang_g_hand",
      about: ["chilian"],
      night: true,
      when: { lovers: true },
      line: `Chi Lian believes that We sleep through the third watch. We do not. We have a cold hand, and she has ribs. She holds her breath so as not to wake Us, and turns quite purple. We find it very moving.`,
      replies: [
        {
          say: "You could warm it first.",
          back: `Upon what? *She considers you for some time.* You were on the other side, Sovereign, with the other hand. You have never complained. We had put it down to courage.`,
        },
        {
          say: "Tell her that you’re awake.",
          back: `And end it? She would shriek, and laugh, and it would become a thing that We do. At present it is only a thing that is true, in the dark, at the third watch.`,
          later: `Chi Lian has been told. The pillows were suffering. We put the hand back afterwards, and she did shriek. Captain Ruan sent up four men and a bucket.`,
        },
      ],
    },
    {
      id: "lengshuang_g_gate",
      about: ["chilian", "yemo"],
      night: true,
      when: { concord: "trio_chilian_lengshuang_yemo" },
      line: `Chi Lian’s bed will not go back out through Our gate. It has been there for a month. Carts go round by the postern, and the sentries have begun to give directions by it. ‘Left at the crimson.’`,
      replies: [
        {
          say: "It went in, though.",
          back: `A hinge had been moved. We do not know by whom. *Her ears have gone pink.* The man in charge of hinges has been told not to look into it.`,
          later: `We are asked daily about the hinge. The door required air, Sovereign. That is Our whole statement, and it will be read out to anyone who enquires.`,
        },
        {
          say: "What does Ye Mo say?",
          back: `She sends pillows, and has proposed a toll. We refused the toll. We have built a small stair with a rail, because the grandmothers were climbing over it in their good shoes.`,
        },
      ],
    },
    // ── Yun Xi ──────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_mist",
      about: ["yunxi"],
      when: { concord: "duo_yunxi_lengshuang" },
      line: `Yun Xi came north, as We had asked. Her mist had been told to stay at home. We found it on the second night in the guardroom, lying across the feet of Quartermaster Han.`,
      replies: [
        {
          say: "Did you send it home?",
          back: `It had done no wrong. We entered it in the Book of Crossings. Captain Ruan asked under what heading. We said, ‘Family, of Yun Xi’, and he had to rule a new page.`,
          later: `There is now a second name upon Captain Ruan’s new page. It is a goose, also of Yun Xi. It did not wait to be announced. It has bitten a duke.`,
        },
        {
          say: "How did Han take it?",
          back: `He did not move for six hours. In the morning he reported that it snores. We have told no one. Yun Xi would be mortified, and the mist would begin to do it on purpose.`,
        },
      ],
    },
    {
      id: "lengshuang_g_name",
      about: ["yunxi"],
      when: { concord: "bath_yunxi_lengshuang" },
      line: `A letter came from Yun Xi, addressed to ‘Shuang’. There was no title. The clerk carried it in on a cushion, at arm’s length, and asked whether it was war.`,
      replies: [
        {
          say: "What did you tell him?",
          back: `That it was a recipe for ginger. It was. *A very small pause.* We have read it some forty times. It is chiefly ginger. We begin at the top each time.`,
          later: `We attempted Yun Xi’s ginger with Our own hands. Old Dou has asked Us, as a loyal subject, to go back to governing.`,
        },
        {
          say: "Does it trouble you, the name?",
          back: `My uncles used it when they wanted something signed. I had thought it was spent. She says it as one says ‘mind the step’. I find that I mind the step.`,
        },
      ],
    },
    // ── Feng Zhi ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_we",
      about: ["fengzhi"],
      line: `Princess Feng Zhi says ‘We’, and We say ‘We’, and between Us the clerks can no longer tell who has agreed to what. As of last month, Frostveil appears to have lent itself grain.`,
      replies: [
        {
          say: "So who owes whom?",
          back: `We do. Her stewardess has proposed that one of the two parties be ‘They’ in alternate months. Neither of Us has replied. Each of Us is waiting for Us to go first.`,
          later: `It has been settled. Feng Zhi is ‘We’ in black ink, and We are ‘We’ in blue. The clerks wept. On the first day somebody spilt the blue.`,
        },
        {
          say: "One of you might say ‘I’.",
          back: `*She looks at you as though you had proposed dining in the road.* She did, once, at the foot of a letter about barley. ‘I trust you are sleeping.’ I did not file that one under barley.`,
        },
      ],
    },
    {
      id: "lengshuang_g_fish",
      about: ["fengzhi"],
      when: { concord: "banquet" },
      line: `At the banquet Our soup froze, as it does. Feng Zhi exchanged the bowls without looking at them, remarked that she preferred it set, and ate it with a knife. It was fish. We have since learned that she cannot abide fish.`,
      replies: [
        {
          say: "That was gallant of her.",
          back: `She finished it, Sovereign. We watched her do so, cube by cube, while she discussed harbours. One does not forget a thing like that when the subject of tariffs next arises.`,
        },
        {
          say: "Did you thank her?",
          back: `We lowered the toll on silk by one part in nine. She sent to ask the reason. We wrote back, ‘Fish.’ She has not pursued it.`,
          later: `Feng Zhi has now replied to ‘Fish’. She would do it again for one part in eight. We laughed aloud in the counting house, and two clerks asked to go home early.`,
        },
      ],
    },
    // ── Xuan Ji ─────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_salve",
      about: ["xuanji"],
      line: `We ordered forty jars of salve from Matron Xuan Ji, for the hands of the ice-cutters. Forty-one arrived. The last was smaller, and it said on the lid, ‘For whoever wrote this.’`,
      replies: [
        {
          say: "Did you use it?",
          back: `We wrote back that the writer’s hands do not feel. ‘Mm,’ she answered. ‘Then let somebody else put it on.’ *A small jar appears beside the board.* It has been upon Our desk since spring. That is all.`,
          later: `You missed the left thumb. We have reported this to Xuan Ji. She says that the treatment will have to be repeated, nightly, until you have learned where the thumbs are.`,
        },
        {
          say: "How did she know?",
          back: `By the strokes. ‘You press as if the brush might leave,’ she said. We had eleven clerks write out the next order. She sent eleven small jars, and then one more.`,
        },
      ],
    },
    {
      id: "lengshuang_g_blanket",
      about: ["xuanji"],
      when: { concord: "throne" },
      line: `On the night of the vows We kept watch, sitting up, with a sword across Our knees. At the third hour Xuan Ji came along the hall with an armful of blankets, counting heads. She tucked one round Us and went on.`,
      replies: [
        {
          say: "Over the sword as well?",
          back: `Round it. She found the hilt, folded the corner beneath it, and patted it. She has put thirty orphans to bed, Sovereign. There was no opening for a counterattack.`,
        },
        {
          say: "And did you sleep?",
          back: `We woke at noon, lying down, with a cushion’s crease upon one cheek. Nobody had mentioned it. They had all been told not to, by a woman with a ladle.`,
          later: `We have asked Xuan Ji how the blanket is done. She showed me. I practised it on the hawk’s perch, and then on Old Lin, who had only sat down for a moment.`,
        },
      ],
    },
    // ── Feng Ling ───────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_dent",
      about: ["fengling"],
      when: { concord: "duo_lengshuang_fengling" },
      line: `When We parted from Feng Ling at the Wandering Stone, she shook Our hand and left a dent in the gauntlet. Our armourer has asked three times for leave to beat it out. He has been given other duties.`,
      replies: [
        {
          say: "It must spoil the grip.",
          back: `It does. We have dropped the Great Seal on a minister’s foot. He was very gracious about it. The dent remains.`,
        },
        {
          say: "Did you write and complain?",
          back: `At length. She replied with a drawing of the other gauntlet, an arrow, and the words, ‘This one is lonley.’ It was spelt so. The letters were very large.`,
          later: `The second gauntlet has been seen to. Feng Ling rode three days to do it. She came only to shake Our hand, and she stayed a week.`,
        },
      ],
    },
    {
      id: "lengshuang_g_treaty",
      about: ["fengling"],
      when: { arc: "b_frost_and_smoke" },
      line: `The lawyers wished the treaty with Feng Ling to run to ninety pages. It has two. There is a clause on grain, and a clause on wolves. The rest sets out who may call whom what, and before which witnesses.`,
      replies: [
        {
          say: "What may she call you?",
          back: `‘Fish’, at all times. ‘Frozen fish’, upon receipt of a formal insult. ‘Shuang’, only if one of us is bleeding. She has since cut her thumb twice, on very little.`,
          later: `Feng Ling came to dinner with a bandage on. We asked to see the wound. It was gravy. We have let the word stand. The clause does not say whose blood, or what of.`,
        },
        {
          say: "And what may you call her?",
          back: `‘Loud.’ It was to have been a longer list. Each of the others had to be explained to her, and by the time that she had understood it, she was pleased with it.`,
        },
      ],
    },
    // ── Ye Mo ───────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_drill",
      about: ["yemo"],
      line: `Each spring Frostveil holds a drill, in case the Empress of the Velvet Abyss should invade. This year Ye Mo asked whether she might come and watch. She brought her own chair. Afterwards she gave notes.`,
      replies: [
        {
          say: "What were the notes?",
          back: `‘I would come by the left gate.’ We had said so for years, and been outvoted. She also felt that the sergeant who played her was too tall, and ought to smile less.`,
          later: `Ye Mo has consented to play herself next spring. The seats are sold. We have had to remind the garrison that it is meant to resist.`,
        },
        {
          say: "Were your ministers frightened?",
          back: `Two fainted. A third asked her to sign his helmet, for his mother. She wrote, ‘Next time.’ We are told that the mother is delighted.`,
        },
      ],
    },
    {
      id: "lengshuang_g_comb",
      about: ["yemo"],
      when: { concord: "duo_lengshuang_yemo" },
      line: `You will recall that Ye Mo fell asleep upon Our hair, and that We did not move until dawn. Neither of us has spoken of it. But she has sent a comb, with a note. ‘You ought to have pushed me off.’`,
      replies: [
        {
          say: "Why didn’t you?",
          back: `She had hold of the edge of my sleeve, as a child does. She has been an empress for longer than there have been queens in Frostveil. One does not push that off. One waits for it to be morning.`,
        },
        {
          say: "What did you write back?",
          back: `‘We did not notice.’ She returned it the same day with one word ringed, as a tutor does. We are not the only one who can hear a lie, it appears.`,
          later: `We have sent Ye Mo a true answer: ‘My arm was numb for two days. You may do it again.’ She has not ringed anything. She has asked when.`,
        },
      ],
    },
    // ── Hua Qing ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_gutters",
      about: ["huaqing"],
      when: { concord: "banquet" },
      line: `At the banquet Hua Qing and We stood at one window for an hour. Toward the end of it she said, “Gutters.” We said, “Yes.” It was the best conversation that We had all evening.`,
      replies: [
        {
          say: "Gutters?",
          back: `Everyone asks a crown about war. Nobody asks about the gutters, and one lies awake. *She inclines her head.* It is a great relief to hear it said aloud by another professional.`,
          later: `Hua Qing has written. It is one line, on the subject of leaf-fall. We read it twice and slept for nine hours.`,
        },
        {
          say: "You like her.",
          back: `I had thought that ten years on a throne was long, and I said so to her. She has had three thousand. She did not smile. She looked round for a chair, and pushed it towards me with her foot.`,
        },
      ],
    },
    {
      id: "lengshuang_g_calendar",
      about: ["huaqing"],
      line: `Hua Qing’s court issues the calendar for all the realms. For nine hundred years it has given the first day of Our winter wrongly, by six days. We wrote to say so. She replied that the winter was mistaken.`,
      replies: [
        {
          say: "Which of them gave way?",
          back: `The winter. It came six days early, on the date as printed. We do not know how that was done. We wrote back, ‘Very well.’ It seemed unwise to go on and raise the matter of the summer.`,
        },
        {
          say: "Did you press the point?",
          back: `We sent her a box of snow, gathered on the true day, with a certificate. It came back unmelted. The certificate had been corrected, in vermilion.`,
          later: `The new calendar has come from Hua Qing. Our winter is six days later in it. There is a note in the margin: ‘Heaven has reconsidered.’ We have had it hung in the hall.`,
        },
      ],
    },
    // ── Xing Lan ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_wedding",
      about: ["xinglan"],
      when: { beat: "ch6_b5" },
      line: `Xing Lan once read the wedding that Heaven had written for Us and Qin Haoran. She does not like to describe it. She will only say that the cake was very dry, and that she is sorry.`,
      replies: [
        {
          say: "Only the cake?",
          back: `We pressed her. There were eleven speeches, and he wept at his own. The bride was given one line, Sovereign. It was ‘Yes.’`,
          later: `We asked Xing Lan to strike it out. She did so with great care, and drew a skate in the margin. It is not a good skate. It hangs above Our bed.`,
        },
        {
          say: "Do you want the rest of it?",
          back: `I asked her one thing: whether the girl on that page could skate. She said that it was not mentioned. *She takes your piece.* Then it was some other girl.`,
        },
      ],
    },
    {
      id: "lengshuang_g_flakes",
      about: ["xinglan"],
      line: `Xing Lan visits Us for the snow. She knows where each flake is going to fall. So she stands in the middle of Our courtyard with her eyes tightly shut, in the hope of being surprised.`,
      replies: [
        {
          say: "Does it work?",
          back: `One went down her collar. She had not foreseen it. She was so happy that she ran indoors to tell somebody, and the somebody was a delegation of coal merchants.`,
          later: `The coal merchants have asked after Xing Lan. One of them stood in his own yard last week, with his eyes shut. He reports that there is something in it.`,
        },
        {
          say: "And you watch her from a window.",
          back: `The courtyard is no longer to be swept. The sweepers have been told that it is a matter of state. *She does not look up from the board.* It is one.`,
        },
      ],
    },
    // ── Chi Yue ─────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_dumplings",
      about: ["chiyue", "chilian"],
      when: { concord: "kiss_chilian_lengshuang" },
      line: `We have been examined by Chi Lian’s grandmother. Chi Yue sat. We stood. She looked at Us for a quarter of an hour, and asked whether We ate. We said that We did. She asked to see it.`,
      replies: [
        {
          say: "How much did you eat?",
          back: `Eleven dumplings, under observation. Then she said, “She does not leave scraps. Keep her.” Chi Lian had been beneath the table since the fourth.`,
          later: `Chi Yue has sent dumplings. There were two hundred, and a note that said, ‘Thin.’ We have fed a barracks, and told her nothing. She will know. She has a scar in the sky.`,
        },
        {
          say: "What did you make of her?",
          back: `She frightened me. Then she walked me to the door, and told me that the girl runs hot, and forgets to drink water, and that somebody should see to it. She was holding my cuff.`,
        },
      ],
    },
    {
      id: "lengshuang_g_mountain",
      about: ["chiyue"],
      line: `Matriarch Chi Yue has given Us a mountain. It was left west of the citadel in the night, with a ribbon on it. Frostveil has a number of mountains. It is thought impolite to say so.`,
      replies: [
        {
          say: "What does one send in return?",
          back: `A letter of thanks, and a lantern for the summit. It is on the maps now. The surveyors wished to call it the Gift. We overruled them. It is called Chi Yue’s Idea of a Small One.`,
          later: `Chi Yue has seen the map. She was so pleased with the name that there are now two of them. The surveyors have asked Us, with respect, to be less amusing.`,
        },
        {
          say: "Where will you put it?",
          back: `One does not put it, Sovereign. One goes round it. There was a goat upon it, which has asked for nothing and seems content. We have made him warden.`,
        },
      ],
    },
    // ── Cloudpeak ───────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "lengshuang_g_rope",
      about: ["yingxue"],
      when: { flag: ["qin_haoran_released"] },
      line: `You pulled Qin Haoran out of Our lake and sent him home, free. Ying Xue had brought a rope that day. She had also brought a second, shorter rope. She has never been asked what it was for.`,
      replies: [
        {
          say: "What was it for?",
          back: `‘If he argued,’ she told Captain Ruan. We have had it coiled and labelled. It hangs in the armoury, next to the better spears.`,
        },
        {
          say: "Did you want him left there?",
          back: `I had thought that I would be glad. Then he came up blue, and he looked about nineteen, and he said, “I beg your pardon, Majesty.” It was the first time that anyone in that business had begged it.`,
          later: `He has written, from his father’s house. He is engaged to nobody, and has taken up ducks. Ying Xue read it over my shoulder. She has put the short rope away.`,
        },
      ],
    },
    {
      id: "lengshuang_g_bout",
      about: ["ruoxi", "qinshuang"],
      line: `Bai Ruoxi and Qin Shuang came to Us to be told which of them was the better. They have seven bouts each. We asked each to argue the case for the other. At dusk they were still at it, and both of them were shouting.`,
      replies: [
        {
          say: "How did you rule?",
          back: `That the snow had won. It was above their knees by then, and neither had noticed. They accepted the judgement and shook hands. Then they disagreed about who had shaken harder.`,
        },
        {
          say: "That was wisely done.",
          back: `It was my mother’s method, for two cooks. *She squares the captured pieces.* I once gave Bai Ruoxi silence, when what she was owed was a ruling. Since then, if she knocks, I am at home.`,
          later: `They have come back. They demand a rematch with the snow. We have granted it, for the ninth, in the lower yard. Qin Shuang is bringing it a shovel.`,
        },
      ],
    },
    {
      id: "lengshuang_g_braid",
      about: ["qingxue"],
      line: `Su Qingxue wished to be shown how to braid her hair. She had drawn it beforehand, from above, with the positions numbered. It held for an hour. Then the left wing collapsed.`,
      replies: [
        {
          say: "How bad did it look?",
          back: `Captain Ruan took it for a new pattern of helmet, and asked whether the men might have some. She told him that supplies were limited.`,
          later: `Su Qingxue has held the braid for an entire day. She reported it to Us in writing. There was a lock of ribbon enclosed, as evidence. We have countersigned it.`,
        },
        {
          say: "Why did she come to you?",
          back: `Because nobody had ever shown her, and because she thought that We would not laugh. I did not. I went out into the corridor and did it there. Then I came back, and we began again with the ribbon.`,
        },
      ],
    },
    {
      id: "lengshuang_g_likeness",
      about: ["waner"],
      line: `Ye Wan’er does an impression of Us, for the kitchens. We came in during it. She did not stop. She turned, still in Our person, and granted Us an audience.`,
      replies: [
        {
          say: "Was it any good?",
          back: `The chin was excessive. The silence was very good. We corrected the chin. She thanked Us, in Our own voice, and said that that would be all.`,
          later: `A minister met Ye Wan’er in a dim corridor and reported to her for a quarter of an hour. He says that We were very fair to him. We have let the ruling stand.`,
        },
        {
          say: "Were you offended?",
          back: `One dislikes to be so easily done. But there were old women on the back bench, laughing at her and looking at me, and it was a fond sort of look. I had not known that it was there.`,
        },
      ],
    },
    {
      id: "lengshuang_g_trade",
      about: ["liuqing"],
      line: `We once called Liu Qing a flatterer by trade, before a full council. We have since read her reports from the northern border. All of them. They are accurate to the wagon, and there is not one kind word in them.`,
      replies: [
        {
          say: "Have you told her so?",
          back: `We sent for her, and We withdrew the word. She said, “There now, that was hardly a scratch,” and gave Us a cup of wine for the shock. It was Our wine, Sovereign. She had found the good shelf.`,
          later: `Liu Qing has sent a new report. The last line is, ‘Your Majesty looked well on the third.’ We have had it checked. It appears to be accurate.`,
        },
        {
          say: "What made you say it?",
          back: `She smiled at me before I had done anything to be smiled at. Where I grew up, that was followed by a knife. It has taken me some time to notice that hers was followed by tea.`,
        },
      ],
    },
    {
      id: "lengshuang_g_firewood",
      about: ["yanfeiyan"],
      line: `Eight hundred of Yan Feiyan’s men once came to Our border, starving. We let them camp there. We said that otherwise the beasts would eat first. It is quoted as a harsh saying. He has never corrected anyone.`,
      replies: [
        {
          say: "What does he do instead?",
          back: `He bows to Us one degree lower than his rank requires. We have measured it. We have not mentioned it, and he knows that We have not. It has gone on for years.`,
        },
        {
          say: "Did they leave you anything?",
          back: `They left every stone of the camp back where it had been, and a stack of firewood, cut to the length of Our own hearth. Somebody had gone in to measure. We have never burned it. We dust it.`,
          later: `We told Yan Feiyan that We still had it. He said, after some time, that it would be very dry by now. So We had a fire. He sat nearest the door.`,
        },
      ],
    },
    {
      id: "lengshuang_g_price",
      about: ["huaqian"],
      line: `Hua Qian told Us over tea that she was once offered a sum for Our head. We asked how much. She told Us. We thought it low.`,
      replies: [
        {
          say: "Why did she refuse it?",
          back: `“Cold,” she said. “Bad climb.” Then she looked at the ceiling, and remarked that the guard on the east stair falls asleep at the fourth watch. He does not now.`,
          later: `Hua Qian has been up the east stair. She says that the guard is awake, and that he screams well. She has left red bean buns for his nerves.`,
        },
        {
          say: "What ought it to be?",
          back: `She has considered that. A slip of paper was on Our desk in the morning, with a new figure, a good deal higher. The window was latched. There was no signature. We were touched.`,
        },
      ],
    },
    {
      id: "lengshuang_g_wrists",
      about: ["yanluo"],
      line: `Everyone who learns how We came to the throne asks Us why, or whether We are sorry. Yan Luo asked how We had held the sword. It was at dinner. He had put his chopsticks down to do it.`,
      replies: [
        {
          say: "What did you tell him?",
          back: `“Badly, the first time.” He nodded. He said that the wrists forget it before the rest does. Then he passed the pickles. I have had ten years of condolences, and that is the only one I have kept.`,
        },
        {
          say: "Did it offend you?",
          back: `It was a craftsman’s question. He is a careful man. All the while that he was listening he was taking the bones out of a fish, for the child beside him, and he never once looked at the knife.`,
          later: `Yan Luo was right about the wrists. We noticed it on the lake this week. We were only holding a skate. It was some time before We thought of anything else.`,
        },
      ],
    },
    {
      id: "lengshuang_g_soup",
      about: ["linyue"],
      line: `Lin Yue walked into Our council of war with a pot of soup. No one had let her in. No one had thought to stop her. She waited until every bowl was empty, and then the generals voted.`,
      replies: [
        {
          say: "How did they vote?",
          back: `For peace. One of them said that he had only been hungry, and had not realised it. Soup has been added to the order of business, above the reading of the minutes.`,
          later: `The enemy’s generals have written to ask whether Lin Yue might attend their council as well. We have forwarded it to her. She has asked what they like.`,
        },
        {
          say: "What did she say to that?",
          back: `“But it is only broth.” She had to stand on her toes to collect the bowls. I had four generals, a map and a very good speech. I have thought about the distribution of forces ever since.`,
        },
      ],
    },
    {
      id: "lengshuang_g_annal",
      about: ["qingmo"],
      line: `Qing Mo asked for Our own account of the coronation, for the annals. We gave it. ‘It snowed. It was done by dawn. I was not cold.’ She thanked Us, and ruled a line beneath, and left the rest of the page empty.`,
      replies: [
        {
          say: "All of the page?",
          back: `She said that a reader ought to be able to see the size of it. She is six hundred years old, and has buried a great many adjectives. I had not expected to be so carefully handled.`,
        },
        {
          say: "Was that last part true?",
          back: `No. She knew that. She has put a very small mark beside it, and a note in the margin, for herself. It says, ‘Ask again when there is a fire lit.’`,
          later: `Qing Mo came back. There was a fire lit. The page is not empty any longer. She has let me keep the first one, with the line on it.`,
        },
      ],
    },
    {
      id: "lengshuang_g_tune",
      about: ["mingyue"],
      night: true,
      line: `The morning after you first stayed, Ming Yue met Us upon the stair. She listened, although We had said nothing whatever, and she curtsied. “In tune at last, darling,” she said. We were carrying a ledger.`,
      replies: [
        {
          say: "What had she heard?",
          back: `She says that for ten years We have walked like one held note, and that on that stair it had stopped. We told her that it was the boots. She asked who had put them on for Us.`,
          later: `Ming Yue has written it down, as a tune. It is called ‘The Boots’. It is very slow, and has a place in the middle where the player is directed to blush.`,
        },
        {
          say: "Were you humming?",
          back: `A queen does not hum. *She studies the board for some time.* There were four bars of it. I had them from you. You do it against the back of my neck, when you believe that I have gone to sleep.`,
        },
      ],
    },
    {
      id: "lengshuang_g_picnic",
      about: ["lingxiao", "tieshan"],
      line: `Ling Xiao invited Us to a picnic. He had sent out scouts. There were two lines of retreat, and a cheese held back in case of need. Tie Shan was the reserve. He had been placed behind a hedge.`,
      replies: [
        {
          say: "Was there an attack?",
          back: `Ants, at noon. They reached the second line. Ling Xiao gave ground in excellent order, and lost only the plums. We have seen borders held with less composure.`,
        },
        {
          say: "Did you enjoy yourselves?",
          back: `When it had all been eaten, neither of us knew what one does next. We sat on the grass, very upright. He asked, after a time, whether this was it. Then Tie Shan began to snore, and I believe that it was.`,
          later: `There has been a second picnic. Ling Xiao brought no map. He told Us so three times. Tie Shan was permitted to sit upon the blanket, and there was no longer any blanket.`,
        },
      ],
    },
    {
      id: "lengshuang_g_compliment",
      about: ["xiewuyou", "moqing"],
      line: `Xie Wuyou has paid Us a compliment. We have had it examined by two clerks and a locksmith. Mo Qing was then asked to hold it to his ear.`,
      replies: [
        {
          say: "What was the compliment?",
          back: `‘Your Majesty’s silences are the best-written thing in the province.’ The locksmith can find nothing inside. Mo Qing says that he heard the sea, but he had it upside down.`,
        },
        {
          say: "Perhaps he meant it.",
          back: `That is the locksmith’s view also. We have therefore answered Xie Wuyou with a silence. It is one of Our better ones. We trust that he will know how it was intended.`,
          later: `Xie Wuyou has acknowledged the silence. He writes that he has read it three times, and laughed at the end. He is an alarming man. We have sent him a longer one.`,
        },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: `The dispatch says that you have taken {realm}. It is a good dispatch. It gives the hour, the weather and the number of banners. It does not say whether you had eaten. We have returned it for completion.`,
        replies: [
          { say: "I ate on the way home.", back: `Standing, no doubt. *She writes something small in a blue book.* ‘Ate. Standing.’ The record is now complete. You may be congratulated. We congratulate you.`, later: `We have looked again at the entry. ‘Standing’ has been underlined. A chair has been sent to your vanguard. It is so decreed.` },
          { say: "Was the rest satisfactory?", back: `It was done quickly, and the wells were left clean. We asked about the wells first. Any fool can take a gate. We should like you to know that We noticed the wells.` },
        ],
      },
      {
        line: `So {realm} is yours. Our mapmaker has had to buy a larger sheet. He asked Us, with some feeling, whether you intend to stop. We said that We would enquire. We are enquiring.`,
        replies: [
          { say: "Tell him to leave a margin.", back: `He has gone to lie down. He is seventy, and he had only just finished the coastline. We have told him that the margin was your idea.`, later: `The mapmaker has left a margin. There is a small drawing of you in it, asleep. He says that it is a hope and not a prediction.` },
          { say: "I should like to stop.", back: `I know that. I took one country and I have been tidying it for ten years. Sit. Nobody will bring you a map tonight. I have posted a man at the door with orders about maps.` },
        ],
      },
    ],
    arrival: [
      {
        line: `We are informed that {who} has joined your court. It is the custom of Frostveil to send a newcomer salt, a candle and a list of the draughts. The list for Cloudpeak runs to four pages. We have walked it.`,
        replies: [
          { say: "You listed my draughts?", back: `There is a very bad one behind your own chair. You have been treating it as destiny. It is a gap in the shutter. We have enclosed some felt.`, later: `{who} has thanked Us for the list, and has found a fifth page’s worth. This is a person of substance. We have sent more felt.` },
          { say: "That is a kind custom.", back: `Nobody tells a stranger where the cold comes in. They let one find it out, at night, alone, and suppose that one is unwelcome. It is a very short letter to write.` },
        ],
      },
      {
        line: `{who} has come to you, then. At Our court a new arrival is stared at for one month and afterwards ignored. We understand that at yours they are fed within the hour. We have been considering the merits of this.`,
        replies: [
          { say: "Try it. Begin with soup.", back: `We did, in the winter. A petitioner was given soup before he had spoken. He forgot his grievance, and asked for the recipe. The Ministry is uneasy. There may be more of it.` },
          { say: "Were you stared at here?", back: `By a child with a bun. She looked at my crown, and at me, and gave me the smaller half. *A small pause.* I should like somebody to do as much for {who}.`, later: `We have made enquiries. {who} has been given a bun. The larger half, it is said. Your people are getting soft, Sovereign. Do not correct them.` },
        ],
      },
    ],
    wedding: [
      {
        line: `You have married {who}. We had the citadel bells rung nine times. The ringer asked whether it was joy or alarm, since the pattern is the same. We told him to use his judgement. He rang it rather fast.`,
        replies: [
          { say: "And which was it?", back: `Joy. *She turns a piece round, and turns it back again.* There was one bell, near the end, that may have been the other thing. It was a small one. It has been oiled.`, later: `{who} has written to thank Us for the bells. She had counted them. She asked what the ninth was for, and I told her. She has invited me to supper.` },
          { say: "You could have come to sit by me.", back: `I was in the third row. I was the one who was not weeping, conspicuously. {who} looked well. You had your collar crooked. I put it right as you went by, and you did not notice who it was.` },
        ],
      },
      {
        line: `We have sent {who} a wedding gift, as one who has some experience. It is a second quilt. We did not include a letter. She will understand it by about the third night, when she wakes up and has none.`,
        replies: [
          { say: "I do not steal the quilt.", back: `You are a just man and a fair-minded ruler, and between the second watch and dawn you are a brigand. There are now witnesses. We intend to compare notes.`, later: `{who} has confirmed it about the quilt. We have opened a joint file.` },
          { say: "That is generous of you.", back: `It is practical. One is a little envious, for a week, as one has a cold. One does not wish anyone else to be cold on account of it. That is all.` },
        ],
      },
    ],
    unwritten: [
      {
        line: `The thread of {who} has turned violet, We are told. Heaven had set down a place and an hour, and nobody came. We know something of that. When We declined Our own hour, the hall was so quiet that one could hear the candles.`,
        replies: [
          { say: "What did you do next?", back: `We asked for breakfast. No one had planned beyond the refusal. It was noodles. It is still the best thing that I have eaten in that hall.`, later: `We sent noodles to {who}, without explanation. The bowl came back empty, with a flower in it. I believe that it was understood.` },
          { say: "{who} chose well, I think.", back: `One does not choose well on such a day. One only chooses. The ‘well’ is put in afterwards, by hand, over some years. We have sent word that We are available to hold the other end.` },
        ],
      },
      {
        line: `So {who} is struck out of Heaven’s book. We have entered the name in Ours. The column is headed ‘Not Expected’, and We are fond of it. The best people in the kingdom are all in there.`,
        replies: [
          { say: "Am I in it?", back: `You are the heading, Sovereign. *It is said without any expression at all.* It is your move.` },
          { say: "Whose name came first?", back: `Mine. I had a clerk look away while I did it. It is a very small thing, to write down one’s own name where nobody has asked for it. I recommend it to {who}.`, later: `{who} came to see the book, and asked for the brush. We looked away. It took some time. There is a little blot, and We have forbidden anyone to clean it.` },
        ],
      },
    ],
    couple: [
      {
        line: `We are told that {who} have come to an understanding. The whole court had it from the laundry by breakfast. We were informed officially at noon. We said that We were astonished. We had known since the autumn.`,
        replies: [
          { say: "How did you know?", back: `They had stopped looking at one another. Two people do not take such trouble over nothing. We moved their chairs together at the next council, and said that it was for the warmth.`, later: `The chairs of {who} have been left where We put them. The carpenter asked. We said that it is now a load-bearing arrangement.` },
          { say: "Does it make you glad?", back: `It does. One sees two lamps lit in a window that used to have one, and one walks home rather more slowly. There is a little envy in it. It is good for the pace.` },
        ],
      },
      {
        line: `There is to be no decree concerning {who}. A minister had drafted one. It regulated hand-holding in the north corridor. We read it through, corrected the spelling, and put it in the stove.`,
        replies: [
          { say: "What did it permit?", back: `Up to four paces, before noon, with gloves. *Something moves at the corner of her mouth.* The man is a bachelor. We have seated him beside the baker’s widow for the winter.`, later: `The minister has withdrawn all his remarks about corridors. He was seen in one. The baker’s widow had his gloves.` },
          { say: "You might have kept it.", back: `As a curiosity, perhaps. But somebody would have found it in a hundred years, and thought that we were like that. I should prefer them to find only that {who} were happy, and the ashes.` },
        ],
      },
    ],
    office: [
      {
        line: `You have given {who} a seal. We remember Our own. It is heavier on the second day. On the first one is too busy being looked at. We have sent a small cushion for the desk. It is for the forehead.`,
        replies: [
          { say: "Is it as bad as that?", back: `Not at all. It is chiefly paper. But there comes an evening when the last clerk has gone and the thing is still there, looking at one. The cushion helps. It has a pocket for a biscuit.`, later: `{who} has asked who makes Our cushions. So it was the second day. They generally write on the second day.` },
          { say: "Was it the right choice?", back: `You gave it to somebody who did not reach for it. We watched your hands, and We watched theirs. Yes. You may stop turning your ring round now, Sovereign.` },
        ],
      },
      {
        line: `{who} holds an office now, and Frostveil must therefore write formally. It took three drafts. The first was too warm, the second might have been a threat. The third says, ‘Noted, with pleasure.’ We were some time over ‘pleasure’.`,
        replies: [
          { say: "I’d like to read the first.", back: `It has been sealed for fifty years. *She pauses.* It used the word ‘delighted’. The clerk who copied it has been sworn to silence, and given a day off.`, later: `{who} has replied, ‘Received, with delight.’ So the clerk talked. We find that We do not wish to know which one.` },
          { say: "I never had such a letter.", back: `You have had eleven. You were told that they were about the tolls. Read the last line of each again, slowly, and in order. That is all.` },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}, then. We were in council when it happened. Every icicle on the citadel rang at once, one long note, and nobody spoke. Then a very old minister said, “That will be him,” and We went on with the barley.`,
        replies: [
          { say: "Only the barley?", back: `We passed the barley without reading it. We had been listening for a second note. In the kitchens they were standing on the tables. *She adjusts a gauntlet.* I am told that I was smiling. It is in the minutes.`, later: `The minutes have been amended. They now read, ‘Her Majesty was composed.’ Someone has drawn a small face in the margin. It has been allowed to remain.` },
          { say: "I hope nothing was broken.", back: `One window, and the composure of the tariff minister. He has been replaced. We mean the window.` },
        ],
      },
      {
        line: `You are a realm higher than you were at Our last game. We looked it up. {realm}. The books say that the body forgets hunger, and that the heart grows quiet as still water. *She slides a dish of chestnuts to you.* Eat that.`,
        replies: [
          { say: "The books are wrong.", back: `Good. You have taken two at once, and burned your tongue. We are very much reassured. A chapter of that book will be reissued.`, later: `The scholars object to the correction. We told them that We had observed you with a chestnut, at close quarters, and that the finding was conclusive.` },
          { say: "Did it worry you?", back: `I watched my own heart go quiet once. It was thought a great attainment. I should not like it to happen to anybody whom I play draughts with. Take another. That is an order.` },
        ],
      },
    ],
    shadow: [
      {
        line: `The threat was dealt with, says the report. ‘In person.’ We have read those two words several times. You keep a Marshal’s seal, a mountain of swords, and a gate that shuts. We wish the last to be drawn to your attention.`,
        replies: [
          { say: "I was the nearest.", back: `You are always the nearest. We have studied it upon the map. You walk towards the thing until it is so. *She takes your hand, turns it over and looks at the knuckles.* Bruised. Entered.`, later: `The knuckles have healed. We looked while you were choosing your move. It is quicker than asking, and you do not say that it is nothing.` },
          { say: "You would have done the same.", back: `Yes. That is how We know exactly how foolish it was. We also know that everybody slept that night, in every house along that road. You may have a chestnut.` },
        ],
      },
      {
        line: `The people along that road have put up a post where you turned them back. It has a lamp upon it. We passed it in the sleigh. Someone had hung a scarf round it, in case it was cold.`,
        replies: [
          { say: "They might have saved the scarf.", back: `They might. It was red, and very badly knitted. I had the sleigh stopped. I have an entire citadel full of statues, Sovereign, and not one of them has ever been given a scarf.`, later: `There are now four scarves upon your post, and a hat. The road wardens have asked for guidance. We said, ‘Mittens, when it freezes.’` },
          { say: "Did you see any trouble?", back: `None. A child asked Us whether We were the lady who belonged to the man of the post. There were soldiers listening. *Her ears are pink.* We said that she was well informed.` },
        ],
      },
    ],
    ruling: [
      {
        line: `We have read your ruling. The reasoning was sound. The clerk’s hand was poor. And you had written at the foot, very small, ‘See that they get home before the rain.’ We have had that part copied out for Our own judges.`,
        replies: [
          { say: "That was not law.", back: `No. It was the only line in it that they will tell their grandchildren. We gave judgement for eight years before anyone told Us that people walk home from it.`, later: `One of Our judges has begun to add such a line. The last was, ‘And the dog may stay with the boy.’ He had to leave the bench for a moment.` },
          { say: "What would you have ruled?", back: `The same, in half the words and twice the cold. They would have gone away knowing that it was just. They would not have gone away and named a child for me. We hear that there is a child.` },
        ],
      },
      {
        line: `You sat a full audience today. We can tell by your left shoulder. We keep a pebble in the glove, for petitions that run long, and We press it whenever We wish to say something quick. It is worn quite flat.`,
        replies: [
          { say: "Might I borrow it?", back: `*She turns back her cuff and puts it in your palm.* It came from the lake. We have saved some forty men from Our opinion with that. Return it when your tongue has learned its shape.`, later: `You have not given back the pebble. We gave judgement without it this morning. We said what We thought. The hall applauded. We do not know what to do now.` },
          { say: "I count to ten, in goats.", back: `In goats. We see. *A silence, in which something is plainly being attempted.* We reached seven, and one of them got out. It is no good. It would have to be hens.` },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: `It has reached Us that you were beaten by {who}. At {game}. We received the news with composure. We then read it a second time, and asked for a biscuit, and read it a third.`,
        replies: [
          { say: "I’m glad it gave you pleasure.", back: `It would be a petty queen who took pleasure in such a thing. *She straightens her cuffs.* There were four biscuits in all.`, later: `The matter of {who} and the {game} has been filed. It was filed under ‘Comfort’. It is taken out on wet evenings.` },
          { say: "It was a good game.", back: `So We understand. It is said that you laughed. We were told so by three people, as if it were weather. {who} has been sent a very small medal. It was made for the best turnip.` },
        ],
      },
      {
        line: `You lost to {who}. We have asked for the position of the pieces, and set it up on the desk to see where it went wrong. We were at it until late. You were quite sound, up to the point at which you began to enjoy yourself.`,
        replies: [
          { say: "Is that a fault?", back: `In {game}, yes. Elsewhere We have been attempting it. *She looks at the board, and at you, and moves a piece rather recklessly.* There. We observe that it does weaken the left.`, later: `We played over your {game} with {who} again, and enjoyed Ourselves, and lost it in nine moves. The finding is confirmed.` },
          { say: "You could have just asked me.", back: `One could. But then you would have shrugged and said that it did not matter, and I should have been left not knowing. I like to know where you were standing. That is all.` },
        ],
      },
      {
        line: `We hear that {who} had the better of you, and at {game}. There will be no condolences. Frostveil does not send condolences for a board. It sends a scarf, on the principle that the loser has usually been sitting in a draught.`,
        replies: [
          { say: "There was a draught, now you say it.", back: `There always is. No one in the north has ever lost on his merits. We have four hundred years of excellent excuses, bound in blue, and you may borrow any volume but the third.`, later: `You did not ask about the third volume. It is Our own. It is mostly the hawk.` },
          { say: "Will you go easy on me, then?", back: `We shall not. We have been thinking all day of how to beat you, between the barley and the bridges. It was much the nicest part of the day. Do not ask Us to waste it.` },
        ],
      },
    ],
    won: [
      {
        line: `You have beaten {who} at {game}. It is in the evening bulletin, between a lost mitten and the price of coal. We did not place it there. We did move it up, from beneath the coal.`,
        replies: [
          { say: "Above the mitten?", back: `The mitten is still missing, Sovereign. One must keep a sense of proportion. A child has only the one.`, later: `The mitten has been found. The bulletin gave it the whole front sheet. Your {game} against {who} was on the back, very small. You will understand.` },
          { say: "I had some luck.", back: `We do not record luck. We record who sat down, who stood up and what was said. It says here that you told {who} it had been close. It says that you were kind. *She closes the book.* That is all.` },
        ],
      },
      {
        line: `So {who} has fallen to you at {game}. You will be confident tonight. We have prepared for it. The chair on your side has been lowered by the width of a finger, and you had not noticed until now.`,
        replies: [
          { say: "That’s underhand, Majesty.", back: `It is upholstery. *She does not blink.* A sovereign must use the ground that she has. We learned it from a wolf, and he was sitting on a rock.`, later: `The chair has been put back. {who} called it unsporting, and We were ashamed for almost an hour. We have raised Our own instead.` },
          { say: "I thought that I’d shrunk.", back: `*It gets out before she can stop it: one short, startled laugh.* You sat there wondering, and you did not say. For how long? No. Do not tell me. I shall want it for a bad day.` },
        ],
      },
      {
        line: `{who} has asked Us for advice, having lost to you at {game}. We were consulted as an authority. We replied with a single sheet, headed ‘His Habits’. We regret to tell you that it covered both sides.`,
        replies: [
          { say: "Name one of them.", back: `You breathe in before you do anything unwise. You did so just now. {who} will be listening for it. So will everybody. It has been copied.`, later: `The sheet called ‘His Habits’ has come back from {who} with additions. We had missed the one with the ear. It is very good. We have been watching for it all evening.` },
          { say: "Whose ally are you?", back: `Yours, in war, in council and in any weather. Across a board We are for whoever is behind. It is an old weakness of the north. We were behind for a very long time.` },
        ],
      },
    ],
  },
  views: {
    linyue: `She asks whether We have slept, and waits for the answer. Ministers ask it with their hats already on. She left Us a lotus bookmark, pressed quite flat, at the page on grain tolls, and We have not been able to turn that page since. She is easily startled, and she has never once run. We think highly of her.`,
    waner: `She laughs before the end of a sentence, and We dislike it, chiefly because she is right about where it was going. She calls a virtue a costume and then hides her own, badly. We saw her pay a beggar and curse him for taking it. She may continue. She sits rather too close, and she smells of plum wine.`,
    qingxue: `She does not fill a silence. She stands in it, as one stands in clean snow. We walked the length of the west wall with her and exchanged four words, and two of them were ‘mind’ and ‘ice’. She holds herself like someone who was once praised for standing up straight, and never told that she might stop.`,
    shenlian: `She took Our pulse without asking leave and told Us that it was “very well brought up”. We have not decided what that means. She speaks to Us as if thrones were a kind of furniture that one gets a bad back from. Her tonics taste of ditch. We finish them. We suspect that she counts the bottles.`,
    ruoxi: `She tells the truth as one drops a sword on a table. We are fond of the noise. In the north they are taught to bow first and be angry later, and she could never remember the order. She was owed better by her own country. When she spars in Our yard, We have the shutters opened. That is not for the air.`,
    qingcheng: `She walked out of an emperor’s house with his ledgers up her sleeves, and she folds her napkin as if she were still being watched. We understand each other very well. Neither of us has said anything true to the other yet. We have each noticed the exact places at which we did not. It is a form of courtesy.`,
    sutang: `A maid carried tea into Our presence and did not tremble. She was looking at Our boots. Next morning they had been re-soled, and there was a note: ‘Left one was letting in.’ Eleven officers of the household had seen those boots. We should like to know what else she has seen. We should not like it read out.`,
    luchen: `He saluted Us, and he struck a lamp, and he apologised to the lamp first. We approved of that. He believes that people are good, and he looks a little anxious when he says it, as one does with a very full cup. We find that We walk more carefully when he is in the room.`,
    hanfeng: `He offered Us a drink from a gourd. There was no cup and no speech about there being no cup. It was dreadful, and We drank it. He has the manners of a man who has been cold, and knows that rank does not help with it. He slipped Our hound a rib, and believes that We did not see.`,
    yunxi: `People say that she is cold. We are an authority on the subject, and she is not. She is careful. She sets down a cup as though somebody were asleep in the next room. We wrote to her for years about water rights, and each time she had added that the plums were out. We began to look for the plums.`,
    mingyue: `She sang at Our court. Nobody in Frostveil claps before the Queen does, and We forgot to. She waited. She did not seem to mind it. Later she told Us that it was the loudest quiet she had ever been given. We cannot sing. We had her show Us how one breathes for it, and We have used that in council.`,
    huaqian: `She uses fewer words than We do. We had not thought it possible, and We were a little put out. She came to dinner by the window and left by the window, and she had wiped the sill. She keeps cats, and says that she does not. We asked how many. “Six,” she said, and then looked extremely annoyed.`,
    xiewuyou: `He is the cleverest man that We have ever wished to search. Every sentence arrives gift-wrapped. We once let him talk for an hour, and at the end thanked him for the two things that he had taken care not to mention. He closed his fan. He bowed a good deal lower. We have enjoyed each other since, in moderation.`,
    chilian: `She cheats, she shouts, she leans upon things that are not hers to lean upon. She has never in her life left a room as cold as she found it. We are told that We sit up straighter when she is announced. It is to see over the steam. You may note that We disapprove. You need not note how often We look up.`,
    zhaolinyu: `She read Our winter accounts upside down, across a table, and said, “You are being cheated on candles.” We were. She did not send a bill for it. She only mentioned that she had not sent one, four times. She was left with a house of debts at nineteen, and she counts as some people pray. We do not interrupt.`,
    liuqing: `We were taught that a smile is a tool, and she carries a very fine set. So We were rude to her. She has not forgotten it, and she does not trouble to hide that. She keeps the best seat for Us at every gathering, exactly where the draught is. We consider that fair. We have begun to bring a shawl.`,
    baizhan: `He rides in, he says that the pass is open, he goes to see to the mules. We have ministers who could not tell Us as much in a week. He limps a little when it is going to snow, and he is more reliable than Our astronomers. We leave a stool by the stable stove. No one has said whom it is for.`,
    fengzhi: `She and We are the only two at your table who know how to sit under something heavy. She does it better. She was born to it, and she has never spilt a drop. But We saw her look at a man asleep on a bench by the harbour, with his hat over his face, for much longer than one looks at a man.`,
    yaoling: `She took off her shoes in Our throne hall and told Us that the floor was lonely. It is flagstone. We have had a rug laid. She asks what things are for, tears, for instance, and gloves, and one finds that one has to think. She put a sprig of something green upon the arm of Our chair. It is still alive.`,
    xiuyin: `We heard that she had straightened a paving stone in Our outer court on her way in. It had been crooked since the reign of Our grandmother. Nobody had ever said a word about it, and now none of us can think how we bore it. She does not care for crowds. We showed her a door behind the tapestry. She nodded.`,
    guwen: `He refused an emperor, and he is afraid of having a tooth looked at. We find that a sound arrangement of fears. He addresses Us as “patient”, and there is a flute in his voice when he is worried. He once told Us that Our heart was in good order, “and rather underused.” We dismissed him. We then sent him a ham.`,
    xuanji: `She does not bow, she makes room. The first time, We stood there for quite a while, not knowing what was being offered. She has a way of continuing to shell beans while one says the worst thing that one knows. Then she hands one some beans. We have run a country with less wisdom than there is in that bowl.`,
    qinshuang: `Before she enters a hall, the hall knows it. We have had two of the ice lamps taken down. She lost to one cousin forty-one times, and every time she wrote it down and went back. I have officers who have never lost, and I would not give that notebook for the whole of them. We do wish that she would whisper in ice caves.`,
    yingxue: `I found her in a tomb, and she bit me. I have trusted her from that hour. She sleeps across doors. She steals from Our kitchens what she has only to ask for, because she likes it to be warm from her own coat. She has never told Us that We were right when We were not. We have several scars’ worth of proof.`,
    yanfeiyan: `He eats after his men. There is not a wall on Our border that We would worry about if he were leaning on it. He was starved by ministers, and he will not abuse them, even at table. He only cuts his bread very exactly in half and puts one piece by. We have not remarked upon it.`,
    duguxue: `She put her boots upon Our council table and asked who needed hitting. It was, in fact, the question before the council. She breaks things. She broke a chair, and in the morning it had been mended with a great deal of string. The string is hideous. We sit in it when no one is there. It holds.`,
    yanming: `She looked at Our crown and did not see a crown. “Who did the join?” she asked. It was my mother’s smith, and the join is bad. She offered to put it right, and I said no, and she looked at it once more and said, “Aye. Leave it be, then.” She is a loud woman, and there was nothing loud in that.`,
    tieshan: `The benches of Frostveil were built for generals in armour. He sat on one, and it spoke. He has been offered a commission, an estate and a statue, and he asked to have a look at Our north wall. He put his palm on it as one does with a horse. He said that it was a good wall. It has stood better since.`,
    fengling: `Her banners are hideous, her letters are misspelt, and her opinion of Our cavalry has been sent to Us in verse. We have employed a man to read the map of her border each morning, before breakfast. He supposes that it is for reasons of war. If she were ever quiet for a whole week, I should have the army out, looking for her.`,
    meiying: `She came to Our court as Ourselves, and passed the guard, and was caught because she had said “thank you” to a page. We have thought about that. We have since tried it, and the page dropped his tray. She has lived nine hundred years by being anyone. When she forgets to be, she is very quiet company, and We save her a cushion.`,
    shuyao: `Our sentries do not care for guests who come through the wall. We told them that she has walked four hundred years with a lamp so that others need not be in the dark, and that they might stand up. They stood up. She bowed to each one. She is the only visitor who has ever told Us that Our halls are cosy.`,
    yanluo: `We have been a headsman, for one night, and he has been one for a great deal longer. He does not discuss it, and he does not pretend that there is nothing to discuss. He folds his cloths. When he comes, the young guards go white, and he asks the cook about her peppers. I am easier when he is in the room.`,
    yemo: `She calls Us “little”. We have executed men for less, or let it be thought so. There is no malice in it. It is how one speaks to a cat on a high shelf, when one has been on that shelf. She looks at Our gauntlets and says nothing, and so We looked at what she does with her cup. We have said nothing either.`,
    shenyi: `She was raised to be flawless, and it has left her with nowhere to put her elbows. She asked Us, gravely, how one goes about being informal. We were the wrong person to ask. We tried. We both leaned against a wall for some time. She reported that it was “bracing”. We have arranged to do it again on the first of the month.`,
    qingmo: `She has read every annal in the world, and she remembers who was left out. She corrected a date in Our charter, kindly, in the margin. Her sleeves have ink upon them, and she is under the impression that nobody can see. She asked what We had for breakfast on the day of the treaty. No one ever writes that down, she said. She did.`,
    lingxiao: `He is a marshal who has been let out of a war and cannot find the way back into ordinary rooms. He inspected Our pantry, and commended the onions. We knew it at once. For a year after my crowning I could not sit down to eat unless I knew the disposition of the soup. We have told him that it passes. Largely, it does.`,
    moqing: `He walks into Our pillars and says good morning to them, and he saw through the tariff minister in one breath. He beat Us at a board game by means of sighing. We demanded the game again without the sighing, and he coughed. We are not a superstitious house. But he told Us to wear the thicker boots on the ninth, and We did.`,
    huaqing: `There is a kind of tiredness that sits very straight. We know it when We see it. She has had three thousand years of it, and nobody has offered to hold her crown while she scratches. We offered. She looked at Us for so long that We thought of war. Then she handed it over. It is heavier than Ours. We did not say so.`,
    xinglan: `She came to Us with an apology for something she had not done, only read. We do not blame a reader for the book. She has very cold hands, for a warm person, and she looks at doors as if she knew who was about to come in. We asked who. She said, “Someone with chestnuts.” It was Old Dou. We were both delighted.`,
    chiyue: `She is thirty thousand years old, and she looked at Our palace and said, “Is this new?” I felt about six. She takes her tea without thanks and her chair without asking, and she put her own shawl round a sentry, in passing, and never mentioned it. One should not be afraid of a grandmother. I am, and I intend to keep it up.`,
  },
};
