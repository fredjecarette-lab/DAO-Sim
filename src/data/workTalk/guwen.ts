import type { WorkWords } from "./types";

// Gu Wen at work beside you: he takes your pulse with one hand and works with the other.
export const WORK_TALK_GUWEN: WorkWords = {
  id: "guwen",
  threads: [
    {
      id: "guwen_hiccup",
      title: "Elder Qiu’s hiccups",
      parts: [
        {
          line: `Elder Qiu has the hiccups, Brother. It’s his fourth day of them. He can’t sit in council, because each time he does it they count it as a vote. I’ve tried water, vinegar, and standing him on his head.`,
          replies: [
            { say: "Give him a fright.", back: `Hm. I told him the price of his medicine. He went white, and there was a beautiful silence, and I’d just picked up my pen to write “cured”. *Hic.* It’s in the folio. With a blot.` },
            { say: "Hold his breath for him.", back: `With my own hand, over his nose. He turned a most interesting plum colour. Then he hiccuped into my palm. I’ve been a physician for thirty years, and I’ve never been answered back like that.` },
            { say: "What has he voted for?", back: `So far? Two new bridges, and a tax on geese. The goose faction won’t let me near him. They’ve been bringing him pepper.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Day seven. I followed your line of treatment, and frightened Elder Qiu with a goat. It’s a delicate thing to bring a goat upstairs. He was delighted with it. He’s kept it. So now there are two of them in there making a noise.`,
            `Day seven. I followed your line of treatment, with a bag this time, and he went off in a dead faint. He went on hiccuping. Asleep. I sat there and listened to it, Brother, and I began to feel that it was personal.`,
            `Day seven. Elder Qiu’s hiccups have now abolished Thursday’s inspection and made somebody’s nephew a captain. The goose faction has put a guard on his door. I had to go in by the window, with a spoonful of dill.`,
          ] },
          replies: [
            { say: "Perhaps he likes it.", back: `Hm? *He stops what he’s doing.* He’s eighty-nine. No one has called on him since the spring. There were fourteen people in that bedroom yesterday. I’m going to have to think about that remark.` },
            { say: "What does the book say?", back: `Every book says something else, and with complete confidence. That’s how you know that nobody has the faintest idea. I’ve got nineteen cures. An illness with one cure has ONE.` },
          ],
        },
        {
          line: `They tell the time by him now. Every eleven breaths, day and night. The dawn watch has given up its sandglass. The kitchen boils eggs by him. A woman came up from the village to ask if he could do it a little louder.`,
          replies: [
            { say: "And how is he?", back: `Worn to a thread, and happier than I’ve ever seen him. He’s receiving. He’s got his good cap on. I went in to dose him, and there were four children on the bed, learning to count.` },
            { say: "Then don’t cure it.", back: `Don’t cure it. *He tries that over.* There’s a sentence they don’t teach you. He’s lost half a stone, Brother. I’ll let him have until the eggs are done.` },
          ],
        },
        {
          line: `It stopped last night. By itself, in the middle of the fourth watch, with nobody treating it. The whole of the east wing woke up. I found him sitting on the edge of the bed in his good cap. “Well,” he said, “I suppose that’s that.”`,
          replies: [
            { say: "He’ll be lonely.", back: `Hm. I told him the case was unique, and I’d have to observe it. Every afternoon, at four. I might bring my colleagues. *He dusts his hands.* The four children are my colleagues.` },
            { say: "What did you put in the folio?", back: `“Recovered. Cause unknown. Patient inconsolable.” And underneath, in pencil, where nobody will see it, “Visit.” It’s the only cure I’ve got that’s never been in a book.` },
            { say: "And the geese?", back: `Taxed. It was all perfectly legal. *With gloomy relish.* There’s a flock of them on the council steps this minute, and I’m told that they’ve engaged a lawyer.` },
          ],
        },
      ],
    },
    {
      id: "guwen_bones",
      title: "The missing shin",
      parts: [
        {
          line: `Someone’s stolen a shin. From the skeleton in my teaching room. Left one. I came in this morning and he was standing there on his wire looking put out, with a gap in him. Who on earth wants a shin, Brother?`,
          replies: [
            { say: "A dog.", back: `I examined the kennels. Eight dogs, all clear eyes and easy consciences. One of them had a slipper. It’s Shen Lian’s, and I’ve told him to keep it.` },
            { say: "A very careful murderer.", back: `He’d be late. The gentleman’s been dead for a hundred and forty years. He was a tax collector. He left himself to science because, he said, nobody else had ever wanted him for company.` },
            { say: "One of the juniors, for a joke.", back: `That was my first thought. I lined them all up, and looked at them, and said nothing. Four of them confessed. To other things. I’ve had a most instructive morning.` },
          ],
        },
        {
          line: `The shin’s back. On its hook, wired on properly, and it’s been cleaned. And now I’m missing the right hand. All twenty-seven of them. It’s someone who brings things back, Brother. I’ve lent books to emperors who couldn’t manage that.`,
          replies: [
            { say: "Hide in the cupboard tonight.", back: `At my age? *A dignified pause.* I’d want a cushion. And a flask. And it would have to be the linen cupboard, on account of the draught. Hm. You’ve plainly seen that I’ve already done it.` },
            { say: "Leave a note on the ribs.", back: `I did. “Whoever has my hand is welcome to it, but I should like to know why.” It hadn’t been moved in the morning. It’d been dusted.` },
          ],
        },
        {
          line: `It’s the wash-house girl. Ah Sui, she’s eleven. I sat in the linen cupboard until two. She came in with her shoes in her hand, and shut her eyes, and took down his collarbone, and felt it all over. Then she said the name of it. The right name.`,
          replies: [
            { say: "Why doesn’t she read the labels?", back: `Hm. You’re quicker than I was. I sat there thinking what a devoted child, all in the dark. It took me until breakfast. *Shortly.* She can’t. Nobody’s taught her. She stands outside the lectures, and gets it by ear.` },
            { say: "Did you come out?", back: `I couldn’t. I’d gone to sleep from the knees down. She hung him up again, and patted his skull, and told him he’d been very patient. Then she locked my door. She’s got better habits than I have.` },
          ],
        },
        {
          line: `I’ve told Ah Sui that my writing’s so bad that I need somebody to learn to read it. It’s a post. It comes with a bun. She looked at me, Brother, and she said, “Is that true, or are you being kind?”`,
          replies: [
            { say: "What did you say?", back: `I showed her the folio. She turned over nine pages, and she said, “Oh, it’s TRUE.” I’ve never been so happy to be insulted. She starts with the feet. They’ve got the shortest words.` },
            { say: "She’ll run that clinic one day.", back: `She’ll have to fight Little Deng for it. *He’s threading a needle by the light of nothing whatever, very content.* I’d like to be there. I’d like to be the skeleton.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Clockwise, and as if it had bad news to digest. Good. Hold out your other hand. I’m only passing the time.`,
    `Low heat. Everything worth having is done on a low heat. My first master told me that while his sleeve was burning.`,
    `Smell it now. That’s the moment before it’s ready. Now it’s ready. Now it’s soup. You’ll get to know the middle one.`,
    `I once made this for a duke, and he asked if there was a nicer one. Hm. There is. It doesn’t work.`,
    `Leave the scum, Brother. Skim it too soon and it takes offence. I’ve known patients like that. I’ve got one here.`,
  ],
  crafts: {
    foraging: `Not the red one. Not that red one either. Hm. Let’s say that you hold the basket, and I’ll do the red.`,
    farming: `Bend at the knee. I’ve three rooms full of men who bent at the back. They all told me that it was only turnips.`,
    cooking: `Salt, yes. More. As your physician I’m looking out of the window. As your brother I’d put in the pork as well.`,
    fishing: `The only sport where I’m not wanted afterwards. No sprains, no stitches. *He settles his hat over his eyes.* Wake me if one of them’s ill.`,
    mining: `Wet cloth over your nose. I’ve listened to miners’ chests, and it’s like leaves. Hm. That’s better. You look like a bandit with prospects.`,
    logging: `Eleven axe wounds last year, and ten were from talking. So I’ll be over here, and I’ll be fascinating later.`,
    hunting: `It’s you I came to look after. The boar has my sympathy, but he hasn’t got my bandages.`,
    forging: `I’ve put the burn salve by your left hand. It’s no reflection on your skill. It’s a reflection of the last nine smiths.`,
    scribing: `Beautiful hand. You’ll never make a doctor. If people can read it, they’ll want to argue.`,
  },
  find: [
    `Hm! Don’t breathe on it. I’ve seen that in a book. The book said that it didn’t exist. I never liked that book.`,
    `Your pulse has just jumped like a trout. Oh. I see. So has mine.`,
    `Well, that’s paid for the bandages until spring. Carry on. I’ll stand here and look as though I’d advised it.`,
  ],
  level: [
    `That hand’s learned something. I felt it, Brother. There’s a sort of settling, as with a bone going home.`,
    `Improved. Hm. I’ll write it down with the date, and you can have it read out to you when you’re ill.`,
    `Better than I was at your stage. I was better-looking at it. One can’t have everything.`,
  ],
  late: [
    `It’s past the third bell. I’ll say “bed” in my professional voice, and then we can both ignore it.`,
    `Your eyes are red. Mine are red. If a third person comes in with them, I’ll have to call it a plague.`,
  ],
  early: [
    `Tongue. Hm. You’ve slept. I hardly know what to do with you. Have half of this bun.`,
    `Dawn’s when the pulse tells the truth. Yours says that it was happy where it was. So was mine.`,
  ],
};
