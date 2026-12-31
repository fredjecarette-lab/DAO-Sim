import type { WorkWords } from "./types";

// War-Queen Feng Ling at work beside you: she's carrying something in her helmet, and she's writing somebody's love letters.
export const WORK_TALK_FENGLING: WorkWords = {
  id: "fengling",
  threads: [
    {
      id: "fengling_egg",
      title: "The helmet",
      parts: [
        {
          line: `Don’t knock into me. Don’t ask why I’ve got my helmet under my arm, either, and it’s full of straw. It’s nothing. It’s an egg. I found it in the ash below the second bend, all on its own, and it was still WARM.`,
          replies: [
            { say: "What sort of egg?", back: `Round. Like a ball! Black all over. I’ve asked eleven people, and I’ve had eleven beasts. One of them was a sort of bishop. *She tucks the straw in round it with one thick finger.* I don’t mind what it is. I just want it to get there.` },
            { say: "You should put it back.", back: `I did! I put it back, and I got as far as the bend, and I looked round, and it was just sat there in all that ash, being an egg. *She’s scowling horribly.* I’ve left soldiers in worse. I went back for it at a run.` },
            { say: "Give it here. Your hands are cold.", back: `They’re not cold, they’re... Oh. Yours are like a bakehouse. *She parts with it as if it were a crown, and then stands about with nothing in her arms.* Mind its head. We don’t know which end’s its head.` },
          ],
        },
        {
          line: `I can’t SHOUT near it. Bao looked it up, he says they can hear in there. So I’ve been whispering for two days. I gave the order to charge in a whisper this morning, on the practice ground, and the lads thought I was dying. Somebody’d started a collection.`,
          replies: [
            { say: "How did the charge go?", back: `Beautiful! They all came in on TIPTOE. Sixty lancers. The other side never heard a thing, they were having their tea. *She’s stopped, with her mouth open.* Villain. We could use that.` },
            { say: "Sing to it instead.", back: `I only know the one song. *She thinks about it, and bends down to the helmet, and hums, very low.* I’m leaving out the ladder. It’s got to have something to grow up for.` },
          ],
        },
        {
          line: `Breakfast won’t have it. My horse. He’s been through nine battles, he’s bitten a general, and he took one look in that helmet and went backwards through a fence. But old Bramble came up in the dark, and she’s blind, and she put her nose down in the straw and BREATHED on it. All night.`,
          replies: [
            { say: "Then she’s in charge.", back: `That’s what I thought. I’ve put a blanket on the pair of them. *She rubs her neck.* I slept there as well. You can’t leave a blind horse in charge of an egg, it’s not fair on the horse.` },
            { say: "What’s Breakfast afraid of?", back: `Being second, I think. *She lowers her voice still further.* I told him he’s still my best lad. I gave him my apple. He ate it with his back to me.` },
            { say: "You’ve straw in your hair.", back: `Leave it. I’m in disguise as a nest. *She lets you pick it out, though, and keeps her head down for it a bit longer than there’s straw.* Is that all of it? Have another look.` },
          ],
        },
        {
          line: { by: 0, say: [
            `It KNOCKED! From the inside! And you asked what sort it was, and now Forgemaster Gang’s been up with a face like a boot, and he says round and black and warm means it’s HERS. Old Girl’s. A wyrm! Under my bed! If she wakes up and counts, villain, we’ve lost the fortress!`,
            `It KNOCKED! From the inside! And you’d said put it back, and now Forgemaster Gang’s been up with a face like a boot, and he says round and black and warm means it’s HERS. Old Girl’s. A wyrm! I’ve kidnapped a wyrm! If she wakes up and counts, we’ve lost the fortress!`,
            `It KNOCKED! From the inside! You had it in your hands, did it knock for you? Only Forgemaster Gang’s been up with a face like a boot, and he says round and black and warm means it’s HERS. Old Girl’s. A wyrm! And you’ve been tucking it up your SLEEVE!`,
          ] },
          replies: [
            { say: "Have you told her?", back: `I went right down. Lowest ledge. I said, “I’ve got one of yours, I think, it’s well, it’s had a horse on it.” *She swallows.* She turned over. The whole mountain went up and down. I don’t know if that’s “thank you”.` },
            { say: "Are you giving it up?", back: `If it’s hers, it’s hers. You don’t keep somebody’s... *She’s gripping the helmet by both ears.* I know about that. I’m only going to hold on to it till she asks. She hasn’t ASKED.` },
          ],
        },
        {
          line: `It’s out. It’s a TORTOISE. All that! Gang had the forge shift stood to with buckets! It ate a bit of its own egg, and it looked at the whole Ashen Host drawn up in ranks, and it set off. North. I walked behind it all morning. We did eleven yards.`,
          replies: [
            { say: "All morning, for eleven yards?", back: `The lads came too. In column. You’ve never heard twelve hundred men go that quiet. *She’s watching her own hands work, slower than usual.* There’s a flower by the horse lines. I’ve been past that place every day for eighteen years. It’s BLUE.` },
            { say: "What’s it called?", back: `Charger. *She has it with her. It’s asleep on the edge of the helmet with its neck out, and it’s the size of a dumpling.* They live three hundred years. I’ve had to think who to leave it to. I’ve never had to think about that before.` },
          ],
        },
      ],
    },
    {
      id: "fengling_letters",
      title: "Corporal Pi’s letters",
      parts: [
        {
          line: `Corporal Pi’s in love. Lancers, big ears, no neck. He’s after a girl in the Black Sand Riders, Rui, and he can’t write, so he’s asked ME to do him a letter. ME! I said yes. I’d said it before I heard it. What do I put?`,
          replies: [
            { say: "Something about her eyes.", back: `I asked him. He said, “She’s got two, ma’am.” *She drives her thumb into her forehead.* I’ve put that. I’ve put, “You have got two eyes, and I have been thinking about it.” It’s not bad! It’s better than “Dear Rui”.` },
            { say: "Ask her if she’s eaten.", back: `*She slaps the bench.* That’s IT. That’s what you say! I don’t know why people go on about the moon. If somebody asks me if I’ve eaten, I’m theirs. *A pause.* I’ve only just noticed you do that.` },
            { say: "Write what he’d say aloud.", back: `He doesn’t say anything. He goes past her tent and falls over the same rope. *She’s got it on her fingers.* “Dear Rui, I am the one with the rope.” Ha! She’ll know him! She’ll know him straight away!` },
          ],
        },
        {
          line: { by: 0, say: [
            `You and your eyes! She’s turned up. Rui. In my tent, twisting her hat. She’s had a letter, and SHE can’t read, and would I tell her what it says? So I’d to read out my own letter, villain, and I got stuck in the middle! I couldn’t make out a word of it!`,
            `She’s turned up. Rui. In my tent, twisting her hat. She’s had a letter, and SHE can’t read, and would I tell her what it says? So I’d to read out my own letter, villain, and it was going lovely right up to “have you eaten”, and then I couldn’t make out a word of it!`,
            `It’s that rope! She’s turned up. Rui. In my tent, twisting her hat. She’s had a letter, and SHE can’t read, and would I tell her what it says? So I’d to read out my own letter, villain, and I got stuck in the middle! I couldn’t make out a word of it!`,
          ] },
          replies: [
            { say: "What did you do?", back: `Made it up! I looked her in the face and I said, “He hopes your horse is well.” She went all quiet. She said, “Nobody’s ever asked after the horse.” So it’s true now. I’ve had to go and tell Pi that he likes horses.` },
            { say: "Did she want to answer it?", back: `*Her voice is very small, for her.* She asked if I’d write it down for her. I said yes. I’d said it before I heard it! So now I’m him, AND I’m her. I’ve had to get another chair.` },
          ],
        },
        {
          line: `I’ve had a row with myself. Pi said something daft about her goat, that was me, and Rui’s gone cold on him, that’s me as well, and I’d put, “I shall not be writing on Thursday.” And I waited for a letter all Thursday! I was in a FOUL temper!`,
          replies: [
            { say: "Somebody ought to say sorry.", back: `Well, it’s not going to be her. She’s in the right! *She glowers.* I’ve thought and thought. He’ll have to give her something. I’ve sent him out for a cabbage. For the goat. If it was me, I’d come round for a cabbage.` },
            { say: "Who are you siding with?", back: `Him, in the mornings. Then I sit in her chair, and he’s a pig. *She scratches her ear with the blunt end of whatever she’s holding.* It’s a dreadful thing, seeing it from both sides. I’d never win another battle.` },
            { say: "You’re enjoying this.", back: `I am NOT. *She works for a while with her lip stuck out.* I had an idea for one last night, and I got up. In the cold. I stood there in my shirt and wrote, “I liked it when you laughed at the bucket.” I don’t even know if they’ve got a bucket.` },
          ],
        },
        {
          line: `They’re going to MEET. It’s your turn to panic, I’ve been at it since dawn. Eleven letters each, and they’ve never said a word to one another’s faces! They’ll stand there! He’ll say something about bootlaces, and she’ll say, “Who’s THIS?”`,
          replies: [
            { say: "Stand behind him and whisper.", back: `I can’t be behind both of them! *It’s clear that she has paced it out.* I could if they stood back to back. ...No. Bao says no. He says, “Let them be, ma’am, they’ve got the rope in common.”` },
            { say: "Tell them the truth.", back: `That it’s all me? That there’s no Pi, and no Rui, it’s only a big ugly woman in a tent with two chairs? *She hits the thing in front of her three times.* I’ll tell them. After. If it goes well. If it goes badly I’ll join a monastery.` },
          ],
        },
        {
          line: `Well, they knew. They’d known from the START, the pair of them, they’d seen my spelling on the latrine rota. They met by the rope, he said, “Have you eaten?” and she said, “No,” and off they went. And they’ve given me the letters back. All of them. In a bootlace.`,
          replies: [
            { say: "Why give them back to you?", back: `Rui said... *She’s bright red. She isn’t looking at you with such force that it’s nearly a noise.* She said they’re lovely, ma’am, but whoever wrote these, it isn’t Pi she’s thinking about. That girl’s going to be on latrines till she’s forty.` },
            { say: "Can I read one?", back: `NO! *She’s clapped her hand to her coat. After a good deal of hammering, a bit of paper comes along the bench at you, folded very small, and she’s got her back turned.* That’s the bucket one. It was you. You laughed at a bucket. Shut up.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Salt it from up here. It looks like you’re showing off, but it goes on even. Ma did it from the top of a cart.`,
    `Never trust a quiet pot. That’s a pot that’s planning something. Give it a bang.`,
    `You cut the onion, I’ll do the crying. We’ll get through them in half the time.`,
    `That’s for twelve, that much. I can’t make less. I’ve tried. My hands don’t know any smaller numbers.`,
    `Burnt bit’s mine! Don’t you scrape that. I’d fight a man for the burnt bit. I have done.`,
  ],
  crafts: {
    mining: `I talk to the wall. It’s only manners, you’re about to hit it. Morning, wall. Nothing personal.`,
    logging: `Say sorry, stand clear, swing. Mildred’s never been so happy. She used to come home from work in a right state.`,
    foraging: `If you’re hungry enough, you know every weed there is. That one’s supper. That one’s supper if you boil it twice. That one’s how we lost Uncle Fan.`,
    hunting: `Get down! No, properly down, on your belly. I’ve got a buckle in a very bad place, and I’m not moving, so you’ve no excuse.`,
    fishing: `How long do we sit here? And then what? And we don’t throw ANYTHING? *She lasts about nine breaths.* I’m going in after it.`,
    farming: `I’ve burned fields. Two. I still know where they are. *She presses the soil down round a seedling with her thumbs.* Go on, then. Grow. I’ll stand guard.`,
    alchemy: `It’s cooking with a temper! Is it supposed to go green? The last thing I had in a pot that went that green, we fired it over a wall.`,
    forging: `Shift over and give me the big hammer. The little one makes me feel as if I’m knocking on somebody’s door.`,
    scribing: `Which way up’s this one? Don’t laugh. I’ve hung a treaty upside down for two years, and nobody’s ever dared to say.`,
  },
  find: [
    `HOLD EVERYTHING! What’s that? What’s THAT? Get your hand off, let me see! Oh, you jammy, jammy villain!`,
    `Ha! I’ve looted nine cities, and I never came out with one of those. You just bent down! You just BENT DOWN!`,
    `Put it in your shirt, quick, before the Gold Crows see. They’ll want to wear it.`,
  ],
  level: [
    `Did you see that? You didn’t even look! Your hands just went and did it! That’s when a recruit stops being a recruit.`,
    `Well, I’m having you. You’re on the strength. Double rations, and you can sit next to me.`,
    `*She has stopped to watch, with her chin on her fists.* No, go on. I like it. You get this little line there when you’ve got something right.`,
  ],
  late: [
    `Everyone’s in. I counted. I always feel better when I’ve counted. That makes you one, and me two. Are you warm enough?`,
    `This is when Ma used to come round with the last of the pot. I still can’t sleep before it. Here. It’s only bread, but it’s been in my shirt.`,
  ],
  early: [
    `Up! Best bit of the day! Nobody’s annoyed me yet! *She yawns until something clicks.* Have you eaten? Then what are you standing there for?`,
    `Look at that sky. That’s a sky to steal horses under. ...What? I’m only admiring it.`,
  ],
};
