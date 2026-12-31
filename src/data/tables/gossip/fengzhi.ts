import type { TableGossip } from "./types";

// Princess Feng Zhi, gossiping: what passes through her harbour, what Stewardess Ling has filed, and who has cheated her at
// weiqi. “We” for the record, “I” for the truth. (Her “Ling” is the stewardess; the War-Queen is always “Feng Ling”.)
export const GOSSIP_FENGZHI: TableGossip = {
  id: "fengzhi",
  talks: [
    {
      id: "fengzhi_g_dinner",
      about: ["zhaolinyu"],
      when: { arc: "pa_two_queens_one_harbour" },
      line: `Linyu and I dined again. I had bribed the waiter beforehand to lose her bill. It turned out that she had bribed him to lose mine. He has bought a small farm.`,
      replies: [
        { say: `So who paid?`, back: `Nobody. We sat there for two hours, each waiting for the other to discover it. Then the cook came out to ask whether the duck had been bad. I have never been so ashamed, or enjoyed a duck so much.`, later: `We went back and paid the cook. Separately, in secret, by different doors. He is looking at the farm next to the waiter’s.` },
        { say: `You could take turns.`, back: `Turns. Like farmers with one plough. *She tries to find the flaw in it.* Linyu would say that she was first, and so would I, and there would have to be a tribunal. I see no objection to a tribunal.` },
        { say: `You like her.`, back: `We tolerate her, monthly, on a fixed date. We also order the plums she likes before she can ask. *A pause.* You will not repeat the part about the plums.`, later: `She had ordered my dumplings before I sat down, Sovereign. She said that they were on special offer. That house has never made an offer in its life.` },
      ],
    },
    {
      id: "fengzhi_g_envelopes",
      about: ["baizhan", "zhaolinyu"],
      line: `Each month for six years I have sent Bai Zhan a sealed envelope, for polishing the brass line on my bridge. He has brought me all seventy-two. Unopened. He could not read the front, and he was too shy to ask.`,
      replies: [
        { say: `What did you do?`, back: `I read them to him, there on the bridge. They all say the same. ‘With the thanks of the Spire.’ After the first dozen he began to say it along with me, with his ears scarlet.`, later: `Bai Zhan has written to Us, in his own hand. ‘Thanks. Rain.’ It was raining, Sovereign. I have had less truth than that from whole embassies.` },
        { say: `He thought they were bills.`, back: `Complaints. For six years he believed that We disliked his polishing, and so every month he polished harder. One can see one’s face in that line now. I saw mine. It looked thoroughly ashamed.` },
        { say: `Were yours the only ones?`, back: `There was a second bundle. Gold wax, a clerk’s knot. *She lines up two coins that were already straight.* We have not told Linyu. He asked me, very gravely, whether he ought to say that she overpays.` },
      ],
    },
    {
      id: "fengzhi_g_novel",
      about: ["qingcheng"],
      line: `Gu Qingcheng is my oldest friend in this city, so last spring she sold me a secret at half price. Somebody in the Spire, she said, was weeping over a novel at night. It was I.`,
      replies: [
        { say: `What was the novel?`, back: `‘The Widow at the Toll Gate.’ There is a customs officer, Sovereign, and he waives her duty. *Her voice is not quite steady.* He waives it, and then he pays it himself, out of his boot money. I defy anyone.`, later: `There is a second volume. The customs officer has been transferred. I may be late tomorrow. We have a great deal of business with volume two.` },
        { say: `You paid her for that?`, back: `I had to know whether she would sell it on. She had already burned the only copy of the report. She took my silver, bought us both supper with it, and complained about the fish.` },
        { say: `What does she know about me?`, back: `I asked. She said that it was not for sale, and poured me more wine. In eight years I have never heard her say that of anything. What did you do to her?`, later: `I asked Qingcheng about you again. Still not for sale. I offered her a canal, Sovereign. She only smiled, and asked me how deep.` },
      ],
    },
    {
      id: "fengzhi_g_smile",
      about: ["sutang"],
      line: `Your Su Tang climbed all ninety-nine stairs on some errand of yours, and stayed an hour. She has told my maids that you practise your terrible smile in the bath. We require you to confirm or deny it.`,
      replies: [
        { say: `Deny. Firmly.`, back: `That is exactly what she said you would say. With that face. She did the face for us, and Ling had to sit down. *She inspects you closely.* It is a remarkable likeness.` },
        { say: `Confirm. It needs work.`, back: `Show me. No, all of it, with the eyebrow. *She watches like a judge at a cattle fair.* The left side is dreadful. The right side is merely nice. I should give up the right side altogether.`, later: `I have been studying your smile at audiences, Sovereign. It is worst when you are bored. The Dyers’ Guild paid early.` },
        { say: `What did she learn about you?`, back: `Nothing whatever. We were on Our guard throughout. *She hesitates.* By the next market day every stall on the quay knew that I hum when I sign things. I had not known it myself.`, later: `I tried to sign in silence. Nothing got signed. You may tell that girl of yours that the Metropolis is now governed to a tune about a frog.` },
      ],
    },
    {
      id: "fengzhi_g_cat",
      about: ["hanfeng"],
      line: `When I was six I climbed the north wall of the palace to look at the sea. A guard found me at the top. He reported a cat. I believe that he may be asleep in your sect at this moment, beside a gourd.`,
      replies: [
        { say: `Shall I ask Han Feng?`, back: `Not yet. *It comes out far too fast.* If it was not he, then I have lost my guard. And if it was, I shall have to thank him, and I never know where to put my hands.`, later: `I asked him myself. Was there ever a cat? He looked into his gourd a while. ‘Little thing,’ said Han Feng. ‘Gold hairpin. Bit me.’ I did bite him.` },
        { say: `Did you see the sea?`, back: `Roofs. Miles of roofs, and a laundry. He was sorry for me, I think. He told me that it was just behind the haze. I believed that until I was eleven, and I have never held it against him.` },
      ],
    },
    {
      id: "fengzhi_g_violets",
      about: ["yaoling"],
      line: `One of Our tax men has resigned to keep bees. He had gone to collect from your Yao Ling, and she paid him with a pressed violet, and told him its life. What duty does one charge on that?`,
      replies: [
        { say: `How did you enter it?`, back: `As one violet. Ling wished to know the value. I wrote ‘opened in the rain, and was glad’, which is what it had told Yao Ling. The column no longer adds up, and nobody has minded.`, later: `The violet is still on the books. The auditors reached it last week, Sovereign. They stopped for tea, and came back rather kinder.` },
        { say: `Waive it.`, back: `We never waive duty. Everybody knows that. *She squares the edges of a perfectly square paper.* We mislaid the form. It was a remarkable gust, for a room without a window.` },
        { say: `Did you explain money to her?`, back: `For an hour. Gold, credit, interest. She listened beautifully. Then she asked who had been so unkind to all of us that we needed it. I have had no answer ready since.`, later: `I tried Yao Ling’s question on the Banking Guild. ‘Who was unkind to you?’ Two of them went home. The third one told me.` },
      ],
    },
    {
      id: "fengzhi_g_pulse",
      about: ["guwen"],
      line: `Your Gu Wen walked up to me in open court, before four guilds and an ambassador, took hold of my wrist and said ‘Hm’. Nobody breathed. Then he told me to go to bed.`,
      replies: [
        { say: `And did you?`, back: `In the middle of the afternoon. The Princess of the Jade Metropolis, sent upstairs like a child with a cough. *Her chin goes up.* I slept until the following noon. He is never to know.`, later: `Gu Wen knows. He took one look and wrote ‘noon?’ on his little card. I denied it. He was feeling my pulse while I denied it.` },
        { say: `He does that to everyone.`, back: `He did it to the ambassador directly afterwards. The man went grey, and confessed that he had been living on pickles since his wife left him. We settled the fishing rights in a quarter of an hour.` },
        { say: `What was the matter?`, back: `He says that I clench my teeth when I am being polite. I have been polite for eight years, Sovereign. He gave me dried tangerine peel to chew, and a look.`, later: `I chewed Gu Wen’s tangerine peel through an entire council. There is usually a grinding noise. I had always taken it for the Salt Guild.` },
      ],
    },
    {
      id: "fengzhi_g_declare",
      about: ["luchen"],
      line: `Your sworn brother Lu Chen came through Our customs house, and was asked whether he had anything to declare. He declared a pinecone, both of his boots, by name, and his admiration for the roof. It took four hours.`,
      replies: [
        { say: `Four hours?`, back: `The clerks kept sending for one another to come and hear him. When he had finished, they clapped. He thanked them all, and then he went back to the counter and declared the applause.`, later: `There is a new line on Our customs form, Sovereign. ‘Anything you admired on the way.’ Smugglers find it terribly hard to get past. One of them wept.` },
        { say: `Did you tax the pinecone?`, back: `He wished me to. He turned out his purse on the counter, four coppers and some string, and I was watching from the gallery. I have seen whole fleets come in with less aboard.` },
        { say: `He can’t help it.`, back: `It is most unsettling. We own an entire building designed to catch liars, and he went through it like a cow through a cobweb. Do take care of him. I do not know what one would replace him with.` },
      ],
    },
    {
      id: "fengzhi_g_annals",
      about: ["qingmo"],
      line: `I looked myself up in the Annals of the Upper Court. There is one line. ‘A daughter, the third.’ Qing Mo wrote it. She was allowed an inch of paper for me, and has been ashamed of that inch ever since.`,
      replies: [
        { say: `She could write another.`, back: `She has offered. She climbed all my stairs with her ink, sat down, and said, ‘Strictly speaking, Highness, what happened?’ And do you know, I could not think where to begin. We had tea instead.`, later: `Qing Mo and I have got as far as the capital gate. Ling has a whole page. It is blotted twice, which Qing Mo puts down to the damp.` },
        { say: `What should it say?`, back: `‘She was inconvenient.’ *It comes out so smoothly that she must have been polishing it for years.* Only that. In good black ink, somewhere that my brothers will trip over it.` },
        { say: `Leave it. Let them wonder.`, back: `I might, for myself. But my mother’s line is shorter than mine. It says ‘a consort’. Whose, and why, and that she laughed like a kettle, one is left to guess. That one I want mended.`, later: `My mother has her name in the Annals now, and after it, ‘kept a white stone’. I told Qing Mo what it means. She did not write that down.` },
      ],
    },
    {
      id: "fengzhi_g_fox",
      about: ["meiying"],
      line: `Last month I had a fever, and Mei Ying sat on my throne for a day with my face on. She gave eleven judgments. Nobody noticed, Sovereign. Two people told Ling that I was in unusually good form.`,
      replies: [
        { say: `How were the judgments?`, back: `Excellent. One of them was better than mine. She awarded a fishwife a ship. I have been trying for a week to overturn it, and I cannot find the flaw. The fishwife has named it after me.`, later: `The fishwife’s ship is in profit. Mei Ying has billed me for a tenth of it, over my own signature. It is perfect. I very nearly paid.` },
        { say: `Did Ling notice?`, back: `At breakfast. The false one took three sugars and enjoyed them. Ling says that I always put down a sweet thing as if somebody had been counting. She let the fox have a fourth.`, later: `I had four sugars this morning, on purpose. Ling did not look up from the post. But she had put out the large spoon.` },
        { say: `Should I be worried now?`, back: `Test me. Go on. Ask something that only I would know. *She waits, bright-eyed.* ...You are taking a very long time to think of one, {name}, and We are beginning to be offended.` },
      ],
    },
    {
      id: "fengzhi_g_flat",
      about: ["mingyue"],
      line: `Ming Yue will sing at the Moon-Pearl Hall, provided that her name stands larger than mine on the banner. I agreed to it. So she kissed my cheek, and told me that my ‘We’ is a quarter-tone flat.`,
      replies: [
        { say: `And is it?`, back: `I had the court harpist check. I stood in an empty hall, saying ‘We’ to a harp. It is flat. *A small, baffled pause.* Ming Yue says that the other one, the short one, is perfectly in tune.`, later: `I tried the short word on the harpist, Sovereign. Only once. He smiled before he could stop himself, and played it back to me.` },
        { say: `How much larger?`, back: `One finger’s width, by treaty. But the sign painter measured it with his thumb, and Ming Yue had brought him plum cake. It is a full hand. From the harbour, one would think that I was the tavern.` },
        { say: `Will you go and hear her?`, back: `I shall attend, to see that the seats are sold. *She turns her cup round by the rim.* I heard her practise. There was a song about a window. Ling found me on the back stairs, holding somebody else’s umbrella.`, later: `I asked Ming Yue whose window it was, in that song. She said, ‘Whose would you like it to be, darling?’ I have reserved a seat near the door.` },
      ],
    },
    {
      id: "fengzhi_g_shoulder",
      about: ["liuqing"],
      line: `Liu Qing has been giving me lessons in looking back over one shoulder. It is said to bring ambassadors to their knees. I tried it on the one from the eastern isles, and he sent me a balm for stiff necks.`,
      replies: [
        { say: `Show me.`, back: `Observe. One turns away, one pauses, one lets the chin... *Something clicks, distinctly.* We meant to do that. Do not laugh. Come here and put it back.`, later: `The neck has recovered. Liu Qing says that the trick is to have somebody behind you whom you wish to see. She might have mentioned it at the first lesson.` },
        { say: `What does she charge?`, back: `Gossip. One good piece for each lesson. By the third I had run out of other people’s, and was obliged to begin on my own. I have since wondered whether the neck was ever the point.` },
        { say: `You don’t need the lessons.`, back: `So she told me, and charged me for saying it. *Her eyes slide away from yours, and then, without any art at all, come back.* ...Oh. That was it, was it not? That was how it goes.` },
      ],
    },
    {
      id: "fengzhi_g_chrysanthemum",
      about: ["yunxi"],
      line: `Every New Year We send Fairy Yun Xi a jar of Our finest chrysanthemum tea, and every year she writes three pages of thanks. Ling remarks that nobody writes three pages about a tea they drink.`,
      replies: [
        { say: `She can’t bear it.`, back: `She... *The seal halts in mid-air.* But there was a passage on the ‘haunting finish’! I had it read aloud to the growers. One of them has named his daughter Haunting. Oh, this is frightful. What does the woman like?`, later: `I sent Yun Xi salted plums. Half a page came by return, with a thumbprint on it. It may be the first honest thing she has ever posted me.` },
        { say: `Ask her about it.`, back: `Two courts have built a friendship on that tea. One does not simply pull out the bottom jar. No. Next year I shall send her two, and see what it does to the letter.`, later: `I sent Yun Xi the two jars. Seven pages, Sovereign. There is a line about ‘abundance’ that reads to me like a scream.` },
      ],
    },
    {
      id: "fengzhi_g_lastbun",
      about: ["yunxi", "yemo", "chiyue"],
      when: { concord: "banquet" },
      line: `The morning after the great banquet I audited the plates. One sesame bun was unaccounted for. Fairy Yun Xi wondered aloud who could possibly have eaten it, and Ye Mo lied for her before anyone had asked.`,
      replies: [
        { say: `Who had it?`, back: `Yun Xi had a seed on her lip. *She touches the place on her own.* And Ye Mo looked the whole table in the eye and swore to a ghost. She has toppled dynasties with better lies.`, later: `I sent the Fairy a dozen sesame buns. She writes to thank me for the eleven. I do like her, Sovereign.` },
        { say: `You audited the plates?`, back: `Ten sovereigns had dined together, and nobody had died. What does one do after that? I counted the spoons. We were four short, and I could hear Chi Yue jingling. I was very happy.` },
        { say: `Did you tell on her?`, back: `I entered it under breakages. It is the only false line that I have ever put in a ledger. I turned back afterwards, to look at it. It is rather a pretty one.` },
      ],
    },
    {
      id: "fengzhi_g_scorched",
      about: ["chilian"],
      line: `I sent Demoness Chi Lian a wine tariff in forty clauses. It came back signed. Clauses nine to thirty had been burned out, very neatly, with what Ling believes was a fingernail.`,
      replies: [
        { say: `Did you enforce the rest?`, back: `Clause eight now ran straight on into clause thirty-one. Read together, they oblige the Crimson Gorge to pay Us one ox a year and to ‘refrain on alternate days’. The ox arrived. It was wearing a ribbon.`, later: `The ox has settled in. We call him Clause Nine. The Demoness asks after him in every letter, and never once after Us.` },
        { say: `For her, that’s polite.`, back: `There was a little heart in the margin, in soot, beside the penalties. My clerks debated for an afternoon whether it was binding. *Her voice goes dry as paper.* I have kept it. As evidence.` },
        { say: `What do you make of her?`, back: `She does before breakfast what I would lie awake over for a month. After I met her, I wore a scarlet sash under my robes for a whole day. Nobody saw. I felt like a building on fire.`, later: `I wore the scarlet sash again. I told Chi Lian so, by letter, in cipher. She answered in plain writing, very large. ‘Good.’` },
      ],
    },
    {
      id: "fengzhi_g_petals",
      about: ["chilian", "lengshuang"],
      when: { concord: "huddle" },
      line: `The bill has come for our portrait. Ten thousand rose petals, as ordered. Then a further three hundred and forty, ‘replaced, owing to Demoness’. Chi Lian still swears that they caught fire by accident.`,
      replies: [
        { say: `And did they?`, back: `Every time the painter begged Leng Shuang to look less severe, another one went up, directly in front of her nose. *She folds the bill in three.* I would call that courting, with a surcharge.`, later: `Chi Lian has paid me for the petals. In petals, somewhat scorched. I counted them, Sovereign. She had given me one over.` },
        { say: `Send the bill to me.`, back: `You would pay for ash? *She regards you as she might a very rare coin.* No. I like to look at it. I own a great many invoices, and this is the only one in which everybody was enjoying themselves.` },
        { say: `Was it worth it?`, back: `He painted a petal on my shoulder, upside down. He says that it was there. When the petitions are long, I go and visit it. Yes, I should say so. I should say that it was cheap.` },
      ],
    },
    {
      id: "fengzhi_g_goose",
      about: ["xuanji"],
      line: `Matron Xuan Ji’s gate-warden has bitten Our envoy. We demanded satisfaction, and she has sent Us the culprit’s record of service. No absences. No bribes. He is a goose, Sovereign. His name is Magistrate.`,
      replies: [
        { say: `Did he apologise?`, back: `She apologised. He signed it. There is a footprint. *She lays one finger on the table with great restraint.* Ling has filed it beside the gulls’ appeal. It seems that We are building up a section.` },
        { say: `What had the envoy done?`, back: `Xuan Ji says that he only ever bites a man who is about to cheat her. So I had the envoy’s travelling case opened. The goose was quite right. We now have a vacancy for an envoy.`, later: `The new envoy came home from the Sanctuary with both trouser legs whole. He says that he bowed to the goose first. That man will go far.` },
        { say: `Hire the goose.`, back: `I wrote to make him an offer. Barley, a sash, and the harbour gate. Xuan Ji replied that he was touched, and content where he was, and that people so seldom think to ask him.` },
      ],
    },
    {
      id: "fengzhi_g_float",
      about: ["xuanji"],
      when: { concord: "bath_fengzhi_xuanji" },
      line: `Ever since Xuan Ji’s spring I have been practising. In the harbour, before dawn, where nobody can see. Ling holds a rope with her eyes shut, to spare my dignity. I float like a dropped ledger.`,
      replies: [
        { say: `On your back?`, back: `On my back, for a dozen breaths. Then I think of something useful, and go under. *She holds finger and thumb a little apart.* It is only ever a very small useful thing.`, later: `Forty breaths, Sovereign. A fishing boat went by, and the man took off his hat and told nobody. I have remitted his mooring fee, and declined to say why.` },
        { say: `Does Xuan Ji know?`, back: `I told her in the middle of a page about herb duties. She sent back a towel. It is green and very old, with ‘child’ stitched in the corner. I am twenty-seven, Sovereign. I sleep with it.` },
        { say: `I’d hold the rope.`, back: `You would look. Ling is discreet. You would tell me that your eyes were shut, and it would be a lie. *She considers this rather longer than she needs to.* ...The third jetty. Bring something warm.`, later: `You held the rope very well. I knew that you were looking, Sovereign. I stayed up for sixty breaths, out of pure vanity.` },
      ],
    },
    {
      id: "fengzhi_g_yak",
      about: ["lengshuang"],
      line: `Queen Leng Shuang drafts the most correct treaties in the Nine Provinces. So you will understand my alarm. Clause nine of the new one reads, ‘A yak walks into Our council chamber.’ There is nothing further.`,
      replies: [
        { say: `It’s a joke.`, back: `A joke. *She sits perfectly still, going back through it.* But it was numbered. I have had three jurists on it for a week, Sovereign. One of them has prepared a defence of the yak.`, later: `I answered the Snow Queen with a clause of my own. ‘The yak is liable to duty.’ She writes that she laughed, and at what hour, and for how long.` },
        { say: `What did you reply?`, back: `That We should need to know the yak’s business. A hawk came back the same night, half dead, poor creature. ‘No one notices.’ I read it at the window in my nightgown, and I laughed until Ling knocked.` },
        { say: `She’s trying to make friends.`, back: `By yak. *She says it with the deepest respect.* It is how I should have gone about it, had I possessed the courage and the yak. I shall write to her. Something reckless. I may leave off a seal.`, later: `I wrote to Leng Shuang without a seal. She returned it with one drawn in, very exactly, and a note to say that she had enjoyed the recklessness.` },
      ],
    },
    {
      id: "fengzhi_g_jar",
      about: ["lengshuang", "huaqing"],
      when: { concord: "throne" },
      line: `After that night in your hall, Leng Shuang, Hua Qing and I concluded a private treaty. Whoever says ‘We’ among friends puts a copper in a jar. The jar is full, Sovereign, and it is nearly all mine.`,
      replies: [
        { say: `What will you spend it on?`, back: `Leng Shuang proposed a culvert. Hua Qing wants a donkey, and will not say what for. I had drafted a charitable fund. *She gives up.* It will be the donkey. We shall buy it at... oh, take the copper.`, later: `The donkey is bought. The Empress of the Upper Heavens rode it down one lane and got off. ‘That was all,’ she said. Leng Shuang inspected its hooves.` },
        { say: `How much is Hua Qing’s?`, back: `Three coppers. She had used that word since before there were coins, and she put it down like a wet umbrella. I asked her how. She said that it had never once kept her warm.` },
        { say: `And with me?`, back: `You do not count. The treaty says ‘among friends’, and I had the word looked into. You come under a separate heading. *Colour creeps up out of her collar.* No. I shall not tell you what it is.` },
      ],
    },
    {
      id: "fengzhi_g_buttons",
      about: ["yemo"],
      line: `Four crates have come through my harbour for Empress Ye Mo, marked ‘Instruments of Torment’. I had one opened. Buttons, Sovereign. Ten thousand buttons, sorted by size. What is she planning?`,
      replies: [
        { say: `Perhaps she likes buttons.`, back: `Nobody with that reputation likes buttons. *A pause, in which the reputation slowly loses.* They were in paper twists, each with one sewn to the front, in tiny stitches. One does not sew like that in anger.`, later: `I let a fifth crate through unopened, and slipped in a card of my own. Mother-of-pearl. Ye Mo writes that the prisoners screamed with delight.` },
        { say: `Ask her.`, back: `I did, through the usual channels. She replied that if I ever spoke of it again, she would have my shadow removed. Then, below the seal, quite small: did I happen to have any in horn?`, later: `I found her some horn ones. Six, off an admiral. He has not missed them yet. He believes that it is the new cut.` },
        { say: `You never saw them.`, back: `So Ling advised. She had already closed the lid, and tied up the string again in the very same knot. *She frowns.* It was a beautiful knot. I begin to wonder what else comes through my harbour retied.` },
      ],
    },
    {
      id: "fengzhi_g_queue",
      about: ["huaqing"],
      when: { concord: "duo_fengzhi_huaqing" },
      line: `Empress Hua Qing wished to learn how one stands in a line for buns. So I took her, in a borrowed shawl. She let nine people go in front of us. She kept saying, ‘But this is the part I came for.’`,
      replies: [
        { say: `Did she get her bun?`, back: `The last one. A boy behind her was looking at it, so she gave him half, and stood there holding the rest. ‘Is this what they are for?’ she asked. I had to study a drain.` },
        { say: `What did she talk about?`, back: `Knees. With a stonemason. They were at it for half an hour, and she came away with a remedy involving goose fat. *She leans in.* She has tried it, Sovereign. She says that it puts the imperial physicians to shame.`, later: `Hua Qing sent a cloud-carriage for the stonemason, to advise her court on knees. He told the driver that he would sooner walk, thank you.` },
        { say: `You enjoyed yourself.`, back: `She took my arm to cross the road. *She looks at the crook of her own elbow.* I have quoted that woman in council since I was twenty. Nobody had told me how light she is.`, later: `Hua Qing wishes to queue again. I warned her that the buns would be exactly the same. She said, ‘I do hope so.’` },
      ],
    },
    {
      id: "fengzhi_g_redstones",
      about: ["chiyue", "huaqing"],
      when: { concord: "trio_fengzhi_huaqing_chiyue" },
      line: `You will have heard about my sixty rules for weiqi with three players, and that Chi Yue wrote ‘no’ across the lot. What nobody has told you is that there was a sixty-first. I kept it back.`,
      replies: [
        { say: `What did it say?`, back: `‘Nobody leaves first.’ *She says it in her decree voice, and it comes out much too quiet for a decree.* It does not belong in a rule book, Sovereign. One cannot fine people for going home.`, later: `They found my sixty-first rule. I had left it in the board, like a fool. Chi Yue wrote underneath, ‘As if we would, child.’ Hua Qing sealed it.` },
        { say: `Do the two of them still cheat?`, back: `Chi Yue does it like weather. Hua Qing took it up that night, late in life, and is making strides. A red stone fell out of her cuff last week. ‘How did that get out?’ she said.` },
        { say: `Who wins, these days?`, back: `I do. They watch each other, and I quietly take the corner. Then they both turn round and tell me how clever I am. I have been known to win very slowly, to have it said twice.` },
      ],
    },
    {
      id: "fengzhi_g_parcels",
      about: ["xinglan"],
      line: `Once a year the Golden Ledger auctions its unclaimed parcels, sealed. Saintess Xing Lan came this time, in a hat. She can read whatever Heaven writes, Sovereign, and she bid on all forty with her eyes screwed shut.`,
      replies: [
        { say: `What did she win?`, back: `A boot. A hymn book. Somebody’s teeth. She opened them on the steps, one after another, shrieking. The dealers took her for a madwoman. I thought how much I should like to be that surprised by anything.`, later: `The Saintess has sent me a parcel. A dreadful knot, no note. It has sat on my desk for two days, unopened. I begin to see the appeal.` },
        { say: `Did she overpay?`, back: `Ruinously. Nine gold for a jar of hooks. I sat behind her with my fan shut, and I could have had the lot for a copper. The guilds are never to hear that I went soft over hooks.` },
        { say: `Did you bid?`, back: `Once. She looked round, so delighted that somebody else was playing, that I went to sixty gold for a box I had no use for. It was string. She came over afterwards and asked me whether I was keeping it.` },
      ],
    },
    {
      id: "fengzhi_g_newmoon",
      about: ["xinglan"],
      when: { concord: "duo_fengzhi_xinglan" },
      line: `The Saintess and I still play at every new moon. Last time she cheated. She moved a stone while I was pouring the tea, and she looked so pleased about it that I could not bring myself to have seen.`,
      replies: [
        { say: `Did she win?`, back: `By one stone. That stone. She ran twice round the observatory and told the gulls. *The seal is not hiding her mouth in the least.* I have beaten the masters of four provinces, and not one of them ran.` },
        { say: `A saint, cheating?`, back: `She says that Heaven never wrote her doing it, and so it must be hers. I have shown her how to palm two at once. She has small hands and no shame whatever. She will be superb.`, later: `Xing Lan held out for nine days, and then confessed. She sent me the stone in an envelope marked ‘stolen goods’, with a hazelnut enclosed by way of a fine.` },
        { say: `You let her.`, back: `When I was small my mother used to palm a stone, to save me, and look very hard out of the window. I often wondered what she could be looking at. I tried it, Sovereign. It is a splendid view.` },
      ],
    },
    {
      id: "fengzhi_g_spoon",
      about: ["chiyue"],
      line: `Matriarch Chi Yue came to a sale of antiquities at the Golden Ledger. At lot four she stood up and said, ‘That’s my spoon.’ It was the glory of the collection, Sovereign. She wanted it back for soup.`,
      replies: [
        { say: `Did she get it?`, back: `She outbid two dukes with a handful of old beads out of her sleeve. The appraiser held one up to the light, and then he asked for a chair. I believe that technically she now owns the building.` },
        { say: `And the rest of the sale?`, back: `She told the room who had been sick in the vase, and what the sacred bowl was really for. I thought us ruined. The prices trebled. They had never before owned a thing that somebody had dropped.`, later: `We have invited Chi Yue to every sale. Her terms are a hot dinner, and that nobody stands when she comes in. We can manage the dinner.` },
        { say: `What’s she like, to you?`, back: `As she went by, she tugged my hairpin straight, without once ceasing to talk. I might have been any girl at a wedding, with an aunt. My good mood lasted three days, and the guilds were terrified.`, later: `Chi Yue has sent me the spoon. ‘You’re thin,’ says the label. It is the most valuable object in my treasury, and I had porridge with it.` },
      ],
    },
    {
      id: "fengzhi_g_stool",
      about: ["fengling"],
      when: { concord: "couple_fengzhi_fengling_1" },
      line: `I never told you about that first supper with Feng Ling, at Old Gan’s. She sat down on my stool. Nobody sits on my stool. The whole lane stopped chewing. I took an upturned dye bucket, and said nothing.`,
      replies: [
        { say: `You said nothing?`, back: `I was curious to see how long it would take her. Three bowls. Then she looked at the lane, and at me on my bucket, and said a word that the children have been using ever since.`, later: `There is a second stool at Old Gan’s now. Somebody has carved a bird on it with a knife. It is hideous. I sit up very straight on it.` },
        { say: `How did she take the bill?`, back: `She paid for hers. Then Gan charged me double, as always, and she had him up in the air by his apron. I explained that it goes to the lantern school. She set him down, dusted him, and emptied her purse.` },
        { say: `Was it a good supper?`, back: `There was blue dye all up my skirt. I had been out-eaten, stared at, and very nearly the cause of a riot. *She looks rather wonderingly at her own hands.* I went home by every bridge there is.` },
      ],
    },
    {
      id: "fengzhi_g_sacks",
      about: ["fengling", "yanming"],
      when: { concord: "couple_fengzhi_fengling_2" },
      line: `In the Wastes I could not sleep, so I audited their grain. Feng Ling found me at dawn on the millet sacks and thought that I had dropped off. She carried me back to the tent. I was awake, Sovereign. I shut my eyes.`,
      replies: [
        { say: `Why didn’t you say?`, back: `Nobody had carried me since I was four. I wished to see how it came out. *She smooths a sleeve that needs no smoothing.* She walked very slowly. She told a sentry that if he coughed, she would bury him.`, later: `I have still not told Feng Ling that I was awake. She informs me what a heavy sleeper I am. She is so proud of it. How could I?` },
        { say: `Does anyone know?`, back: `Yan Ming. She was at the forge door with a hot iron, and she saw my eye open. She laid one finger on her lips, black to the wrist. I owe that woman a harbour.`, later: `Yan Ming has named her price for silence. A crate of sugared plums, monthly. It is the only blackmail I have ever looked forward to paying.` },
        { say: `And the grain?`, back: `They had three hundred sacks more than they thought. The cooks had each been hiding a few, against a bad winter, and none had told the others. I put the figure in the book. I left out the reason.` },
      ],
    },
    {
      id: "fengzhi_g_lens",
      about: ["fengling"],
      when: { concord: "kiss_fengzhi_fengling" },
      line: `Whenever Feng Ling is in port, she puts up her hood and goes down to the quay to look at our contract on its wall. She believes that nobody knows. I own a very large brass lens, Sovereign. I know.`,
      replies: [
        { say: `What does she do there?`, back: `She stands in line behind the fishermen, and then she reads it, with her lips moving. All of it. When she comes to her own name, she puts her shoulders back, as if somebody had called the roll.`, later: `An old fishwife offered to read our contract out to Feng Ling. ‘No, ma,’ she said, ‘I’ve got it.’ I gave that fishwife a very foolish price for herring.` },
        { say: `You should go down to her.`, back: `And spoil it? She has been watched all her life by people hoping that she would slip. I watch her be happy, for as long as it takes to read one page. It is the best-kept secret in my harbour.` },
        { say: `Has a clerk corrected it?`, back: `One. He was new, and very keen. He went at her name with a ruler. I did not raise my voice. He is Our inspector of fog now. He reports daily.`, later: `I sent my inspector of fog back to that signature, to find what was right with it. ‘It leans forward, Highness,’ he said. He has his desk again.` },
      ],
    },
    {
      id: "fengzhi_g_silk",
      about: ["zhaolinyu"],
      when: { flag: ["fang_yi_released"] },
      line: `Fang Yi paid his harbour dues today, to the copper, on nine bales of plain silk. He keeps a shop. I went through his books for an hour, hoping. They were perfect. You did that, Sovereign, and I am not certain that I forgive you.`,
      replies: [
        { say: `You wanted him ruined?`, back: `I had cleared an afternoon for it. *She sighs.* Then he asked after my health, like anybody. Not once did he look at me as if a chandelier were about to fall. I gave him a receipt.` },
        { say: `Does Linyu know?`, back: `Linyu buys her lining silk from him. She pays the marked price, which for her is practically an embrace. I asked her why. She says that his scale is a hair out, in the customer’s favour.`, later: `I sent my grey cloak to Fang Yi to be relined. He knew it at once, and held his tongue. That would have been beyond him, before you.` },
        { say: `He was only desperate.`, back: `So are forty petitioners a week. You let him go, and asked nothing for it. I had that costed. We could find no motive, and concluded that you were being decent. I have kept the file open.` },
      ],
    },
    {
      id: "fengzhi_g_presents",
      about: ["tieshan", "moqing", "yanluo"],
      when: { wed: "fengzhi" },
      line: `Ling has finished the register of our wedding presents. Four hundred and nine. Under ‘unclassified’ there is a wall, from Tie Shan. A real one. He came with the stones, built it along my roof garden, and went home.`,
      replies: [
        { say: `Why a wall?`, back: `I asked him. He looked at the harbour, and the wind coming off it, and then at my sleeves. ‘Draughty,’ said Tie Shan. I have had my tea behind it every morning since. The steam goes straight up.`, later: `Something is flowering in Tie Shan’s wall. I wrote to tell him that it was yellow. He replied, ‘Good wall.’ He has beautiful handwriting. I had no idea.` },
        { say: `What did Mo Qing give us?`, back: `A star. There is a certificate. Ling searched for it through the lens for three nights, and reports that it is the lamp on the Salt Guild’s privy. We are to make no remark.`, later: `I told Mo Qing how brightly our star was shining. He was so happy, Sovereign. I have had to forbid the Salt Guild to put out that lamp.` },
        { say: `And Yan Luo?`, back: `A written opinion that our marriage is lawful in eleven jurisdictions, and ‘regrettably unmentioned’ in a twelfth. He had been to see the twelfth in person. *She presses the seal to her lips.* I feel most thoroughly married.` },
      ],
    },
    {
      id: "fengzhi_g_n_modest",
      about: ["shenlian"],
      night: true,
      line: `At seventeen I was given ‘The Modest Wife’s Companion’. All palace daughters are. I had it by heart, {name}. And this week I discovered that Shen Lian wrote it, in a rented room, to pay for coal, laughing the whole way through.`,
      replies: [
        { say: `Which chapter is best?`, back: `‘On Lowering the Eyes.’ I did it for years. Shen Lian says that it was a joke about belts. *Her gaze goes modestly down the front of you, and stays there.* I do see it now. A most practical book.` },
        { say: `Recite some.`, back: `‘The modest wife receives her husband with a cool hand and a calm brow.’ *She slides her palm inside your robe, and it is neither.* I never could make sense of the woman. Shall we skip to the end?`, later: `Shen Lian has sent me the chapter that the printers refused. I have read it three times, and moved tomorrow’s council.` },
      ],
    },
    {
      id: "fengzhi_g_n_hairpin",
      about: ["qingcheng"],
      when: { joint: "two_who_walked_out" },
      night: true,
      line: `Qingcheng asked whether I remembered the fireworks, that New Year in the observatory. I said that there had been some, I believed, on the left. She laughed so much that she had to put down her cup.`,
      replies: [
        { say: `I remember a hairpin.`, back: `She has it. It fell into her sleeve, she says, and she looks me in the eye while she says it. *She turns her bare head a little, for you to see.* I like knowing where it is.`, later: `The hairpin was on my pillow this morning, {name}. No note. I shall have to go and lose it there again.` },
        { say: `What did you tell her?`, back: `That it was the first New Year on which I had not watched the door. She knew. All the others, she had watched it for me. That night neither of us did. You were rather in the way.` },
        { say: `Is she coming this year?`, back: `She has chosen her gown. She described it to me across the salt reports, clasp by clasp, in that level voice, and I initialled the wrong column all the way down. Come here, {name}. I should like to practise clasps.` },
      ],
    },
    {
      id: "fengzhi_g_n_hungry",
      about: ["fengling"],
      when: { concord: "kiss_fengzhi_fengling" },
      night: true,
      line: `Feng Ling sleeps like a battle. An arm there, a foot on the floor, every pillow taken prisoner. And then in the dead of night she says, quite clearly, ‘Anyone hungry?’ And she waits for an answer.`,
      replies: [
        { say: `What do you tell her?`, back: `‘No. Everybody has eaten.’ The first time I said nothing, and she sat up, fast asleep, and began feeling about for her boots. Now I say it at once. She sighs, and lies down on my hair.`, later: `Last night she asked it again. ‘Anyone hungry?’ I said that they had all eaten. And she said, ‘Him too?’ So I told her, {name}. Him too.` },
        { say: `And where do you sleep?`, back: `Wherever there is a gap. *Her bare foot has found yours under the table.* With the pair of you I should have no mattress at all, and nobody to complain to. I have been thinking about it all day.` },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: `So you have taken {realm}. We heard the bells, and the price of rope fell by a third. I won a wager on you, Sovereign. Ling held the stakes, and she looked very nearly human.`,
        replies: [
          { say: `Who bet against me?`, back: `The Dyers’ Guild, to a man. They came to pay me in procession, with long faces and a very good blue. I have had it made into a cushion. You are about to sit on it.` },
          { say: `What did you win?`, back: `A ferry, two orchards, and the right to choose the harbour master’s hat. *She is visibly happiest about the hat.* There will be a feather. He will loathe it. You must conquer things more often.` },
        ],
      },
      {
        line: `An envoy asked me this morning, trembling, what you mean to do with {realm}. I said that you would probably have supper first. He wrote it down. It has gone to five courts, in cipher.`,
        replies: [
          { say: `It’s true. I did.`, back: `Naturally. Soup, I expect, with your boots still on. *She says it as though she had been there.* The cipher clerks are at their wits’ end. They have decided that ‘supper’ is a mountain pass.` },
          { say: `What should I do with it?`, back: `Nothing, for a month. Let them discover that they are still alive. People are so taken up with being conquered. Then one morning the bread comes round as usual, and that is the day you have won.` },
        ],
      },
      {
        line: `Everybody will ask you how you took {realm}. I should like to know who is going to mend the gate, and whether he has been paid.`,
        replies: [
          { say: `He’s been paid.`, back: `Already? *She puts down her brush with some ceremony.* I have read a great many histories of conquest. The gate is always mentioned. In all of them put together there is not one carpenter.` },
          { say: `Advise me, then.`, back: `Keep the old clerks. There is always one who knows where the drains run, and at this moment he is hiding in a cupboard, quite sure that you mean to hang him. Find the cupboard, Sovereign. Take a bun.`, later: `Did you find your clerk in his cupboard? I would not press you, only I have sent him a blotter. It seemed the thing to do.` },
        ],
      },
    ],
    arrival: [
      {
        line: `So {who} is one of yours now. I had a small file ready, from habit. Ling took it out of my hands, and asked whether I might try saying good morning.`,
        replies: [
          { say: `What was in the file?`, back: `Debts, enemies, a preference in soup. Mostly soup, Sovereign. One goes to such trouble, and it is always the same: look closely at anybody, and it is mostly soup.` },
          { say: `Try the good morning.`, back: `I have. I said it across the full width of a courtyard, and it came out as a proclamation. Three disciples knelt. I shall try again tomorrow, at a lower volume.`, later: `I said good morning again today, to your new arrival. Only one person knelt. We are making progress.` },
        ],
      },
      {
        line: `I hear that you have taken in {who}. We approve. At this rate you will need a longer table, and I know a carpenter who owes me a bridge.`,
        replies: [
          { say: `How long a table?`, back: `Allow for a dozen more than you expect. You gather people the way a harbour gathers rope. Nobody ever sees it happen, and then one day one cannot find the floor.`, later: `Your table is finished, Sovereign. They had to bring it in by the window. I told the carpenter to leave the end unvarnished, in case.` },
          { say: `What do you make of {who}?`, back: `It is too soon to say. I have noticed two things, and written down one. *She turns the paper over before you can read it.* It was a good one. The other may turn out to be better.` },
        ],
      },
      {
        line: `{who} has joined you, and the whole harbour has a theory. Fate, say the fishwives. Blackmail, say the guilds. I have a silver piece on your having simply asked.`,
        replies: [
          { say: `You’ve won your silver.`, back: `I knew it. You do it quite shamelessly, in an ordinary voice, as if the answer might be no. I tried it on the guilds last week. They were so startled that they said yes.` },
          { say: `It was the cooking.`, back: `Sovereign, I have eaten at Cloudpeak. *She pats your hand.* You are a brave man, and I have seen your rice used to mend a roof. There must be something else up there worth staying for.` },
        ],
      },
    ],
    wedding: [
      {
        line: `So you have married {who}. I wore the second-best crown, so as not to compete, and four people told me that I looked tired. Tell me, was she happy? I could not see for the flowers.`,
        replies: [
          { say: `Happy. Truly.`, back: `Good. *She nods several times, as though a difficult ship had come in.* Then I shall not enter it under losses. I had the pen in my hand, I do not mind telling you. I have crossed out the heading.` },
          { say: `You looked lovely.`, back: `I looked like a state document. But go on. They say that a new husband is at his most truthful, and I should like to hear the rest of it while that lasts.`, later: `You called me lovely, over another woman’s wedding cake. I have considered whether that was improper. It was. I consider it daily.` },
          { say: `A little jealous?`, back: `About so much. *She shows you, finger and thumb.* It is the size of a plum stone. I intend to put it in the garden, and see what comes up.` },
        ],
      },
      {
        line: `I sent {who} a treaty for a wedding present. She is to have you at breakfast, and I am to keep whichever evenings I happen to be losing. She has returned it with two amendments. I like her more already.`,
        replies: [
          { say: `What amendments?`, back: `That I must let you win now and then, and that she may come and watch. *She is trying to look affronted.* It is beautifully drafted. One hardly feels the knife.` },
          { say: `Don’t I get a vote?`, back: `You are the disputed territory. Territories do not vote. They lie there looking scenic, while women in good hats argue over them. I thought you understood that when you married.`, later: `The disputed territory has come in with crumbs on its collar. I shall be writing to {who}.` },
        ],
      },
    ],
    unwritten: [
      {
        line: `They tell me that {who} has a violet thread now. Ling asked which column that goes in. I told her to rule a new one, and leave the heading blank.`,
        replies: [
          { say: `It’s a good colour.`, back: `It is the ink that my customs house uses for corrections. ‘Disregard the above.’ I have always thought those the three most cheerful words in the language.` },
          { say: `What will you do with it?`, back: `Nothing. That is what is so pleasant about it. It is like hearing that somewhere in the house a window has been opened. One goes on with one’s papers. And then one notices the air.`, later: `I still notice it, Sovereign. The air. I have stopped telling Ling that it is a draught.` },
        ],
      },
      {
        line: `So Heaven has no page for {who} any longer. I wished to send congratulations. I began ‘We are pleased to inform you’, from habit, and had to start again. What does one say?`,
        replies: [
          { say: `‘Well done’ will serve.`, back: `Two words? I had six paragraphs. *She looks them over, and feeds them one by one to the lamp.* ‘Well done.’ Yes. It leaves a good deal more room to move about in.` },
          { say: `What would you want to hear?`, back: `‘Go wherever you like, and there is supper if you stay.’ *She has written it down before she has finished saying it.* That is what I should want. I shall send it now, before I lose my nerve.`, later: `An answer came to that note I sent. It said, ‘What is for supper?’ I believe that we are going to be friends.` },
        ],
      },
    ],
    couple: [
      {
        line: `So {who} have found each other. I had known for weeks. Both of them had begun to buy better soap through my harbour, and neither had mentioned it to the other.`,
        replies: [
          { say: `You knew from soap?`, back: `One can know anything from soap. Funerals, wars, a change of heart. I said nothing. I had the dearer one sent up at the cheaper one’s price, to both addresses. One is not made of stone.`, later: `Those two soap orders have been merged, Sovereign. A single address. I had to go and look at the harbour for a while.` },
          { say: `Heaven wrote them as enemies.`, back: `Heaven has no imagination about women. It puts two of us in one room and reaches for the knives. And there we all were, for years, watching each other’s hands, and nobody thought to try the sofa.` },
        ],
      },
      {
        line: `I have drafted a toast for {who}. Ling says that it reads like a customs regulation. It says that whatever passes between those two shall be free of duty for ever.`,
        replies: [
          { say: `It’s perfect.`, back: `It is, is it not? *She reads it through again, with her lips just moving.* I had a penalty clause as well, for anybody who made either of them cry. Perhaps that can go in the small print.`, later: `I read out my toast to those two. They laughed, and then they both stopped laughing and held hands. I kept the small print to myself.` },
          { say: `And you? Do you mind?`, back: `I was brought up to be other women’s obstacle. Now I am asked to hold their coats while they dance. I hold a coat extremely well, Sovereign. I had never been given the chance.` },
        ],
      },
    ],
    office: [
      {
        line: `You have given {who} a seal. I sent a card. It said ‘Welcome to the paperwork’, and I enclosed a small cushion for the wrist.`,
        replies: [
          { say: `Any advice for {who}?`, back: `Read the last page first, because that is where people put the part they are ashamed of. Never sign after supper. And find out who it is that fills the inkwell, and learn their birthday.` },
          { say: `Did you want it yourself?`, back: `I have a seal. *It spins on the table like a coin.* I merely noted who received this one, and what you did with your face while you decided. One likes to see how other people open.` },
        ],
      },
      {
        line: `I hear that {who} holds an office now. I had an account of the sealing rite from three separate people. The hand was steady, they say, and the left foot was not. I liked the foot.`,
        replies: [
          { say: `Nerves, on such a day?`, back: `The proper sort. The first thing I ever sealed was a licence to sell eels, and I had to do it sitting on my other hand. I have never since read so well-considered a licence.`, later: `I looked out that eel licence, after we spoke. The seal is upside down. Eight years, and nobody had cared to tell me.` },
          { say: `I saw the foot too.`, back: `Did you? Then keep that one. I have appointed a great many calm feet in my time, Sovereign, and I have had to dismiss nearly all of them.` },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}. I had to ask Ling what it means, and Ling had to ask a man. He says that you could now pick up my spire. Kindly do not. The tea things are out.`,
        replies: [
          { say: `I’d put it back.`, back: `Facing the same way? One degree out, and I should have the sun on my ledgers. No. If you must lift something, there is a lid on the plum jar that has defeated the entire palace guard.`, later: `You took the lid off that plum jar with two fingers, and went on talking. The guard have asked for leave, Sovereign. I have had three plums.` },
          { say: `I’ll mind the tea things.`, back: `So I assured the maids. *She moves her cup an inch further from your elbow, and thinks that you have not seen.* Do you feel any different? You take up precisely the same amount of sofa.` },
        ],
      },
      {
        line: `They felt it in the harbour when you reached {realm}. Every ship swung round to point at Cloudpeak, and stayed so for an hour. I had eleven captains at my door, asking whether they ought to salute.`,
        replies: [
          { say: `What did you tell them?`, back: `To salute. One does not correct forty ships for good manners. *She smiles into her cup.* I was at the window myself. I may have raised a hand. Nobody saw but Ling, and hers was up as well.` },
          { say: `Did it hurt trade?`, back: `It cost me an hour and one crate of eggs. I have entered the eggs under celebrations. Do not look so guilty. It was a small crate, and the porters had a very large omelette.` },
        ],
      },
      {
        line: `{realm}, and I had to read of it in the morning post, like a stranger. What must a woman do in this sect to be told things first?`,
        replies: [
          { say: `I meant to tell you here.`, back: `Here? Over the game? *The frost goes off her all at once.* Oh. Then I have heard nothing about it. Go out, and come in again at the door, and tell me, and I shall be astonished.`, later: `I have been practising astonishment, Sovereign, in case you should have further news. Ling says that the second eyebrow wants work.` },
          { say: `Next time, you’re first.`, back: `I shall want that in writing. Before the disciples, before the cook, and above all before the man who prints the quayside broadsheet. He had a woodcut ready. It did you no justice about the shoulders.` },
        ],
      },
    ],
    shadow: [
      {
        line: `I am told that there was a threat in your country, and that you went out and dealt with it yourself. You have guards for that, Sovereign. I know, because I send them a ham at New Year.`,
        replies: [
          { say: `They were eating the ham.`, back: `*She does not laugh, and then she does, and is cross about it.* I sat up until the runner came. I told Ling that I was reading tariffs. The book was upside down, and she let it pass.`, later: `If you go out alone again, send me a line first. ‘Back by supper’ would do. I can wait for almost anything, provided that I know what it is called.` },
          { say: `It was quicker.`, back: `It always is. That is how one comes to do everything oneself until one falls over. I did it for eight years, and I can recommend it to nobody. Show me your hands.` },
        ],
      },
      {
        line: `Something was creeping about under your shadow, and it has stopped. My informants are most put out. They had got as far as ‘urgent’ when the second note came. ‘Never mind. He went.’`,
        replies: [
          { say: `I was in the neighbourhood.`, back: `With a sword. At that hour. *She studies you as she would the excuse of a junior clerk.* I shall accept it this once, because you have come back with the same number of fingers.` },
          { say: `Did you worry?`, back: `We do not worry. We asked to have the note read over a second time, because of the light. *She turns the seal over.* And a third. The light was dreadful.`, later: `The light has been a good deal better lately, Sovereign. You have been home in the evenings. I mention it purely for the record.` },
        ],
      },
    ],
    ruling: [
      {
        line: `I read your ruling over breakfast, and marked it in two colours. Red where I disagree, gold where I wish that I had thought of it first. There is more gold than I should like.`,
        replies: [
          { say: `Show me the red.`, back: `Here, and here. You were kind where you might have been exact. *She turns the page towards you, and hesitates.* It reads better your way. I have left the red in for the sake of my pride.`, later: `I tried it your way in the Second Court. Kind first, and exact afterwards. Two brothers went home under one umbrella.` },
          { say: `Is that a compliment?`, back: `It is an audit. Compliments have no figures in them. *She relents.* There was a small one folded up inside. It will fall out if you shake the paper.` },
        ],
      },
      {
        line: `They speak of your last audience all along the quay. Two fishwives acted it for me. The thin one was you. She did the long silence beautifully, and then she dropped a mackerel.`,
        replies: [
          { say: `Was the mackerel a symbol?`, back: `I took it for mercy. The other fishwife held out for the treasury. We went into it quite deeply, and I came home smelling of jurisprudence.` },
          { say: `What did they think of it?`, back: `They had the verdict wrong, both of them, in different ways. But they knew that you had listened to the end. I would give a year of my verdicts to have that said about me at a fish stall.` },
        ],
      },
      {
        line: `A ruling like your last one costs something. I sleep badly after mine. I lie there and hear it all again, and the loser always has the better lines. Do you?`,
        replies: [
          { say: `Every time.`, back: `Then there are two of us awake. *She moves her lamp a little nearer to yours.* I look out over the harbour, about the fourth watch. If you are up, {name}, look towards the sea. I shall be the window.`, later: `I looked for your lamp, the other night, across all that dark. I could not possibly have seen it. I said good night to it all the same.` },
          { say: `I sleep like a stone.`, back: `How? Is it a breathing technique? *She has actually reached for a brush.* Or merely a clear conscience? The one could be taught in schools. The other, I fear, would have to be imported.` },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: `I am informed that {who} beat you at {game}. I had you down as mine to beat, Sovereign. It is like finding somebody else’s spoon in one’s egg.`,
        replies: [
          { say: `It was close.`, back: `That is what they all say at my table, too. *She sets out the pieces with particular care.* There is only one remedy. You will sit there and lose to me properly, until I feel better.` },
          { say: `You could avenge me.`, back: `The challenge has gone. Black border, three witnesses. I put that it was for the sake of your honour. Between ourselves, it is for the exercise.`, later: `{who} has accepted my challenge, and writes that the terms are vicious. What a charming thing to say.` },
        ],
      },
      {
        line: `So you lost at {game}, and to {who}. What did you do with your face? You have never shown me that one, and I have been collecting them.`,
        replies: [
          { say: `I smiled bravely.`, back: `That is the third one along. I have it already. *She is plainly disappointed.* You must have minded a little. Where do you keep it, when you mind? In the shoulders? Ling keeps hers in the shoulders.` },
          { say: `I sulked.`, back: `Properly? Chin up, face to the wall? *She claps her hands together once, and puts them away.* You must come and do it here. I have a second chair. We could sulk side by side.`, later: `I have had the second chair turned to the wall, in readiness. Whichever of us loses today, the other is to come and keep them company.` },
        ],
      },
      {
        line: `Word has reached me that {who} took a round of {game} off you. I should be more sympathetic, but I have just won six silver from Ling.`,
        replies: [
          { say: `You bet against me?`, back: `With great sorrow, and at good odds. You had been up half the night, and you play like a saint when you are tired. I know you, Sovereign. It is worth about six silver a month.` },
          { say: `Share the winnings.`, back: `Half. *She counts three coins across the table, and keeps one finger on the last.* And when you next feel a defeat coming on, you might send a boy round beforehand. We could retire.`, later: `You sent no boy, and you won, and I am two silver down. This alliance wants better communications.` },
        ],
      },
    ],
    won: [
      {
        line: `You beat {who} at {game}. The runner was quite out of breath. Everybody says how gracious you were, so I know that you were insufferable all the way home.`,
        replies: [
          { say: `I may have whistled.`, back: `He whistled! Somebody enter it. *There is nobody there to enter it, so she does it herself.* I do it too, in the counting room, when a guild has folded. One must, or it turns inwards.`, later: `You were whistling again as you came up. I knew it from the second landing. Whom have you ruined now?` },
          { say: `Gracious to the last.`, back: `You may be gracious to the whole world, but I am not the world, I am your ally, and I want the unseemly version. Did you grin? You did. You are doing it at this moment.` },
        ],
      },
      {
        line: `I hear that {who} has lost to you at {game}. Do take care. You are growing confident, and I have been resting. I have been resting at you, Sovereign, for two days.`,
        replies: [
          { say: `That sounds like a threat.`, back: `It is a weather report. There is a front coming in from this side of the table. *She turns back her sleeves, exactly one fold each.* You may wish to send for a cloak.` },
          { say: `{who} put up a fight.`, back: `I should hope so. I would not care to have you handed to me soft. Now tell me how it went, move by move. And leave in the places where you were frightened.`, later: `I have been thinking over that game you described to me. You were frightened in the wrong place. I shall show you the right one.` },
        ],
      },
      {
        line: `A small bird tells me that you won at {game}, against {who}. A small bird with an abacus. She had two silver on you, and never said a word to me.`,
        replies: [
          { say: `Ling bet on me?`, back: `She calls it an investment. She has bought herself a new blotter with the proceeds. It is pink. I do not think you understand, Sovereign, what you have done to that woman.` },
          { say: `And what did you bet?`, back: `Nothing. I said that I took no interest. I said it a little too loudly, and then I stood at the window until the runner came.`, later: `I put two silver on you this time, quite openly. Ling has written ‘at last’ in the margin.` },
        ],
      },
    ],
  },
  views: {
    linyue: `Lin Yue came through my harbour with a basket of bandages, and asked the customs men about their feet. Nobody had ever asked about their feet. She had treated half the watch before anyone remembered to search the basket. I waived it. One does not put a duty on that.`,
    waner: `Ye Wan’er curtsied to me once, so perfectly that it was evening before I worked out that I had been insulted. I sent flowers. She sent a review. She thinks that I overplay the pauses. I have shortened them since.`,
    qingxue: `Su Qingxue answers in numbered lists. I could have wept. I gave her a petition to look at, and she returned it in order of importance, with the adjectives taken out. It had been nine pages long, and it was four lines. We have asked her to tea, with a pile of petitions on the side table.`,
    shenlian: `Shen Lian looked me over as if I were a pan that somebody had put away wet. ‘When did you last have a hot dinner, child?’ Other people are afraid of my temper. She prescribed for it. Ginger. I take it nightly, and I have told her that I do not.`,
    ruoxi: `Bai Ruoxi bowed to my guards and not to me. She explained that they had been standing since dawn, and I had been sitting. I was furious until about noon. The guards have stools now. She nodded at them on her way out, and then, very briefly, at me.`,
    qingcheng: `We each left a palace by the front door with our heads up, so there has never been much to explain. She knows which of my smiles is a lie. She has a price for everybody in this city, and when she comes to supper, she leaves the book at home.`,
    sutang: `I have sat across from the best spies in the Nine Provinces, and that girl with the teapot could empty any one of them by the second cup. I offered her a post, with a title. She said that she had one, thank you, and did I take sugar.`,
    luchen: `He held a door for me, and then for my retinue, and then for a man with a goat who happened to be passing. I counted forty-one persons. I have ministers of thirty years’ standing who believe that doors open by themselves.`,
    hanfeng: `He smells of my childhood. Wine, boot leather, cold stone. The guards on the palace wall smelled like that, and they were the only people there who ever told me to mind the step. When Han Feng coughs, I stand up straighter. Then I want to laugh.`,
    yunxi: `I have studied Fairy Yun Xi’s silences. They are better than my speeches. She let me talk for an hour about river tolls, nodding, and at the end of it I found that I had halved them. I do not believe that she had said a word. I should like lessons.`,
    mingyue: `When Ming Yue is in the room, I can hear my own voice, and I do not always care for it. She winced once at something I told an ambassador. It was only a small lie, for the sake of trade. I have never minded lying. I minded the wince.`,
    huaqian: `After Hua Qian’s first visit I went through my chamber to see what was missing. Nothing was. There was an extra bolt on the balcony door, a good one, and the key lay on my pillow with a note. ‘Was too easy.’ I have slept better, Sovereign, and I am still cross.`,
    xiewuyou: `We correspond. Xie Wuyou sends me a plot, and I send it back with the costs worked out. He says that nobody else has ever told him what a conspiracy comes to per head. I think that he must have been lonely. One can be, at the very top of one’s voice.`,
    chilian: `She walks into a room as though it had been waiting for her, and so it had. I have to be announced. I once tried simply walking in, as Chi Lian does, and a page asked me whether I was lost. I would give a good warehouse to do it properly, once.`,
    zhaolinyu: `There is a mark on the doorframe of the governor’s old schoolroom, where Linyu and I were measured back to back. She was taller by a thumb. She was standing on her slate. I have known it for years, and never raised it with her. I am keeping it for when I need it.`,
    liuqing: `Liu Qing and I are in the same trade. We sit very still while men tell us what they have not told their wives. But I have always had a guard on the door. When I think what she had to learn to do without one, I find that I pour her tea myself.`,
    baizhan: `He never comes further into my city than the middle of the bridge. On the night of the great storm he stood out there until morning with a lamp, so that her watch and mine could each see that the other was still there. Nobody had asked him to. He told me that it was quiet work.`,
    yaoling: `Yao Ling patted my throne, and told it that it was doing very well. It is rosewood. She says that it grew on a hillside facing south, and misses the view. I have been quite unable to be harsh in it since. We have moved it nearer to the window.`,
    xiuyin: `Xiu Yin straightened the maps in my study, and had gone before I could thank her. They had been a hair out of true for eight years. I had always supposed that the headaches were politics. I sent her a very good ruler. She sent me one word. ‘Oh.’`,
    guwen: `An emperor once asked Gu Wen for poison, and was told no. It may have been my father; I have not liked to ask. What I do know is that he looked at my tongue, told me that I was tired, and charged me what he charges the porters.`,
    xuanji: `She asked me how I was, and I gave her the state of the harbour. She waited. I gave her the treasury. She poured me another cup. I was there for four hours, Sovereign, and I still cannot tell you at what point I began to answer the question.`,
    qinshuang: `Qin Shuang asked me whether my guards were any good, and then she went and asked them. I have had to buy a new gate. They adore her. They have chalked a line on the wall to show how far the captain flew, and every man of them hopes to beat it.`,
    yingxue: `Ying Xue does not care for my city. She says that it smells of everybody at once. On her way out of it she stopped, sniffed, and showed us a bad well that had been making children ill for a month. She would not take silver for it. We are short of a pillow.`,
    yanfeiyan: `The Marshal dined with me, and I saw him put a roll in his pocket. I thought it odd. Then I looked up what the old court had sent his men at the Iron Gate, and who had signed for it. I have asked my cook to bake far too much whenever he is expected.`,
    lengshuang: `We write to each other about drainage. It is the most restful hour of my month. Once, at the foot of a page on culverts, she remarked that it had been a long winter. I read that line a good many times. I sent her a box of candied oranges, and called them samples.`,
    duguxue: `Dugu Xue looked at my weiqi board for some time, and asked me who was winning. I said that I was. ‘Then what are you scared of?’ I had said nothing about being scared, Sovereign. I have gone over that board since, stone by stone. It was the left-hand corner. She was right.`,
    yanming: `She clapped me on the back, the first time that we met. The imperial person, in front of the guard. I travelled about a yard. ‘Ha!’ said Yan Ming. ‘There is somebody in there!’ I was offended all the way home, and I have never quite stopped being pleased.`,
    tieshan: `I showed Tie Shan the harbour wall, which cost me two years’ revenue. He put his palm flat against it, and stood like that for so long that I grew worried. ‘Somebody cared,’ he said. I have been sent odes about that wall. I do not remember any of the odes.`,
    fengling: `She is the only person who has ever read one of my price tags and laughed. We trade. She will not haggle, and she will not be given so much as a peppermint. I find myself thinking up things that she might accept. It is purely an exercise. You need not look at me like that.`,
    meiying: `No mirror in my house has been reliable since Mei Ying came to tea. Mine winked. I ought to be alarmed. But I grew up among people who wore a single face and lied with it. She has forty, and I have always been able to tell when she was sad.`,
    shuyao: `She came to look at the lantern-makers’ row, and they stopped work and stood up. Nobody had told them who Shu Yao was. She showed one old man how her father used to fold the corners. He does it that way now. The corners hold better.`,
    yanluo: `Yan Luo read my entire legal code, for pleasure, and found one error. It was a comma. With the comma, a thief is fined. Without it, he loses the hand. He had walked for three days to tell me so. I had it changed before his tea was cool enough to drink.`,
    yemo: `I had studied her for years, as one studies a great fortress. Then we met, and Empress Ye Mo asked me in a whisper whether one is supposed to eat the parsley. I told her that I have never known either. We left it at the side of the plate, both of us, and spoke of war.`,
    shenyi: `Shen Yi asked for the rules of my house, so that she might keep them. We have only three, and one concerns the good scissors. She looked so lost that I sat down and made up a dozen more. By evening she was back, very pink, to ask how one goes about breaking them.`,
    qingmo: `Qing Mo and I can spend an afternoon on one word. She will say ‘seized’, and I will say ‘received’, and neither of us gets any dinner. She once sent me back a love poem with the dates corrected. It was not addressed to either of us. We were both very interested.`,
    lingxiao: `He cannot pass a queue without inspecting it. I found the Marshal on my quay, dressing the eel-sellers by the right, and they had begun to salute him. He begged my pardon. I begged him to go on to the fishmongers. I have seldom seen a man so happy to be given something small.`,
    moqing: `Mo Qing foretold that I would meet a short man with a grievance. Sovereign, I meet nine of those before breakfast. I was very much struck, and I gave him silver. He tucked it back into my sleeve on his way out. He believes that I did not feel it.`,
    huaqing: `When I was twenty, and nobody would answer my letters, I used to ask myself what Hua Qing would have done. Then I would do it, and afterwards I would be sick in a basin. One reads the decrees and thinks that she was born like that. I should like to ask her about the basin.`,
    xinglan: `Heaven meant both of us for prizes, and we each noticed that the other stands with her back to the wall at parties. She offered me a hazelnut. I said that We do not eat out of strangers’ pockets. That was an error, Sovereign. They are extremely good.`,
    chiyue: `She called me ‘child’, and then ‘that one with the stamp’. I drew myself up to my full height, and she gave me her cup to hold while she saw to her stocking. I held it. I have been feared for eight years, and I had no idea how tiring it was until I was holding that cup.`,
  },
};
