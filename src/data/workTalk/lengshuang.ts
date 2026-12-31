import type { WorkWords } from "./types";

// Queen Leng Shuang at work beside you: she reports on the day, in order, and the thing that matters is generally item four.
export const WORK_TALK_LENGSHUANG: WorkWords = {
  id: "lengshuang",
  threads: [
    {
      id: "lengshuang_hen",
      title: "The hen",
      parts: [
        {
          line: `There is a matter. A hen has entered the throne hall. She went up the steps during the grain reports, and she is now beneath the throne. No one has mentioned it. They all suppose that We must have ordered it.`,
          replies: [
            { say: "Have her taken out.", back: `One would have to approach. *Her tool has stopped in the air.* We considered giving the order. We found that We did not wish to be asked why Our voice was like that.` },
            { say: "Why’s she come in?", back: `I do not know. She has not submitted anything. She looks at my boots, and says a word. It is always the same word. I have asked Tao to find out if it means something.` },
            { say: "Where are you sitting?", back: `Upon the third step. We have told the court that it is for the light. *A pause.* There is no light upon the third step. Four ministers have since remarked on how good it is.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I gave the order about the hen. I said, “Somebody might remove that.” The Minister of War put his arm in under the throne, up to the shoulder. He has been bandaged. She has got eggs. That is what it is. She is sitting upon seven eggs.`,
              `Tao has found out what the hen’s word means. It means “Go away.” He asked the poultry woman, and she lay down on her stomach and looked. There are eggs, under there. There are seven. She is sitting on them.`,
              `I have been a week upon the third step. The Minister of Roads has begun to sit on it as well. And today We learned what she is doing up there, that hen, in Our place. She has eggs. There are seven. She is sitting on them.`,
            ],
          },
          replies: [
            { say: "Then she won’t shift.", back: `Not for three weeks. The poultry woman says that you could burn the hall down round her. *She works on for some time.* I had not thought of a hen as a person with a post. I have some sympathy with it.` },
            { say: "It’s a cold place to hatch.", back: `That is what I said. It is a hall of ICE. She might have had the stable. The poultry woman shrugged at me. She said, “She’ll have thought it was safe.” In there. I went and stood in the corridor.` },
          ],
        },
        {
          line: `The eggs must not freeze. When We are displeased, the hall freezes. You see the difficulty. I have had to be calm for nine days. The Salt League came with a false seal, and I said, “How interesting.” Two of them wept.`,
          replies: [
            { say: "How warm is it in there?", back: `The petitioners have taken off their hats. *She’s still turning that over.* One old man said that he had been coming for forty years, and he had never before seen the colour of the floor. It is blue. It is quite a nice blue.` },
            { say: "What do you do when you’re angry?", back: `I go out on the steps, and I freeze the fountain. Then I come back in. Captain Ruan brings a chisel. *With dignity.* It has been struck off four times this week. It is a very good system.` },
          ],
        },
        {
          line: `At night it is so cold in there that the ink breaks. So I took down my winter mantle, the state one, with the ermine. I pushed it in under the throne with a broom. And she looked at me. I have never been so close to one. They have orange eyes.`,
          replies: [
            { say: "Did she bite?", back: `She thought about it. I was on my knees. I said, “You need not get up.” *She’s gone slightly pink.* She got hold of the ermine and pulled it in round her. She did it very crossly. I have seen Old Dou do that, with a shawl.` },
            { say: "You went near her by yourself?", back: `It was the middle of the night, and nobody else was cold on her behalf. *She frowns at that, as at a sum that has come out.* I was still afraid. I had supposed that one had to stop first.` },
          ],
        },
        {
          line: `They hatched. It was during the treaty with the River Clans. There was a sort of tapping. Then a wet thing came out from under the throne, and walked across the third step in front of six ambassadors, and got into my gauntlet, and went to sleep.`,
          replies: [
            { say: "What did you do?", back: `I signed with the other hand. It took me most of an hour. *She holds out her palm, and looks into it, as if there were still something there.* It weighed nothing. It was going like a small drum. I would have gone to war for it, and it had been alive for ten minutes.` },
            { say: "And the hen?", back: `She came out to fetch it, and she pecked me. Here. *There’s a mark. She’s rather proud of it.* One pecked me when I was seven. I have been thinking. No one ever told me whether that one had eggs.` },
            { say: "You’ll miss having her there.", back: `I have my throne back. It is very high up. *She lays down another, and squares it off.* I kept the ermine where it was. It might be wanted. The Minister of Roads still comes and sits on the third step, and yesterday I went and sat there too.` },
          ],
        },
      ],
    },
    {
      id: "lengshuang_mitten",
      title: "A red mitten",
      parts: [
        {
          line: `The gardeners found something this morning, in the raked garden, where my uncles are. It was upon First Uncle’s stone. On top, like a hat. It is a mitten. It is red, and it is for a left hand, and it is this long. *She shows you: the length of her finger.*`,
          replies: [
            { say: "Ask whose it is.", back: `A proclamation. *She likes that; it’s a thing with a form.* “To whom it may be cold.” I shall have it read at the wells. Somebody is going about with one hand in her sleeve, and too frightened to say so.` },
            { say: "Leave it where it is.", back: `It is not regulation. *She considers the matter for a long time.* The snow there is to have no mark on it. That is the whole of the order. I wrote it. I shall have them rake round it, and We shall see.` },
            { say: "Keep it warm for them.", back: `I have it here. *It’s inside her breastplate.* It was frozen stiff. It has thawed, and it is now making a wet place. I had not planned further than that.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `The proclamation has been answered. Forty-three children came for that mitten. They all said that it was theirs. They held up the hand. It was like standing inside a bell. I have ordered forty-three mittens. But it was none of them.`,
              `I had them leave the mitten upon the stone, and rake round it. Today there is a scarf. It is on Second Uncle. It has been tied, in a bow, under where the chin would be. There are no footprints. Somebody has raked them out again. Rather badly.`,
              `I had the mitten dried, and I put it back where it had been, before it was light. Today it is still on First Uncle. But there is a scarf upon Second Uncle. It has been tied under where the chin would be. She must think that it worked.`,
            ],
          },
          replies: [
            { say: "Who’d dress a stone?", back: `Someone who thinks that they are cold. *She says it before she has looked at it, and then she does look at it, and doesn’t say anything else until the lamp wants trimming.*` },
            { say: "How do they get in?", back: `Over the south wall. There is a place there with no ice on the top. It has been worn. *Very level.* Another person used to come in by it, for a different reason. I had ordered the gardeners not to see. It seems that they are still not seeing.` },
          ],
        },
        {
          line: `I have seen her. I was in the tea house, behind the screen, before dawn. I had a report. She is six or so, and has a front tooth out. She went round and patted them. She has named them. They are Big, and Cross, and the Lumpy One.`,
          replies: [
            { say: "Which one’s Cross?", back: `Third Uncle. *Instantly.* He WAS. I do not know how she could tell. She told him to cheer up. I had my hand over my mouth. I could not have said which way it was going to go.` },
            { say: "Did you speak to her?", back: `I had three men executed, and she has given one of them a scarf. I looked for a sentence that began there. *She picks up her tool, and sets it down again.* I read my report four times. It was about drains.` },
          ],
        },
        {
          line: `She found me. She put her head round the screen, and she said, “Are you hiding?” I said that I was the Queen. She said, “You can still be hiding.” Then she asked me who they were. I do not lie. I said, “They are my uncles.”`,
          replies: [
            { say: "What did she say to that?", back: `“Are they cold?” I said, “Yes.” She said, “What did they do?” *It takes her a moment.* I said, “They were unkind to a girl.” She thought about it. She went back out, and she took the scarf off Second Uncle, and she came and put it on me.` },
            { say: "You could have said “stones”.", back: `It would have been true. It would have rung all the same. *Her hands are quite still.* She asked if they had said sorry. I said that they had not had time. I had never put it like that. I did not care for how it sounded.` },
          ],
        },
        {
          line: `It is Bao’er who does it, the under-gardener’s girl. She came again today. She has thought it over, she says. She asked for the scarf back. She said that he had had long enough without. “You can still be cross with him,” she told me. “He’ll just be warm.”`,
          replies: [
            { say: "Did you give it back?", back: `I tied it on him. I had to be shown the bow. *For some time there’s just the work.* I am not certain that he has had long enough. I said to her that I would leave it on for one night, and look again. This morning I looked. I have left it for another.` },
            { say: "And what about Cross?", back: `He has got the mitten now. It would not go on. So she has stood it up, on the top, and it looks as if he were asking a question. *Her mouth gives up; it’s quite a small smile, and crooked.* Ten years, and he has finally put his hand up.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Do not talk to it. It knows that you are there. It is making up its mind. I have had ambassadors like that.`,
    `The line is slack. That is not failure. That is a fish thinking.`,
    `Old Lin says that one must never count them. I have not counted them. There are seven.`,
    `It is looking at me. Put it back. No. It has a small face. I said, put it back.`,
    `My feet are cold. That was not a complaint. It was a measurement. You may move closer, if you wish to check it.`,
  ],
  crafts: {
    mining: `Han says that one should let the rock speak first. We have been standing here for some time. We believe that it is shy.`,
    logging: `It has taken a hundred years to be that tall. We shall do it in one stroke, so that it is not kept waiting. Stand behind Us.`,
    foraging: `You said, “Pick the ones that look happy.” I have been comparing them. I do not think that any of them has been told.`,
    hunting: `Downwind. Lower. You breathe like a bellows. No, continue. I have grown used to it. I only wished it noted.`,
    farming: `It is four days since We planted it. We went to look, and it had done nothing. We told it that this was adequate. One must begin somewhere.`,
    alchemy: `It is to simmer, and I am to stand further off. It froze, last time. You said that it was “rather pretty”. I have kept it.`,
    forging: `You hammer, and We quench. It is quick. One merely looks at it. *There’s a hiss, and a cloud of steam.* You see? We are told that it is rude to do that to people.`,
    scribing: `Your “seven” has a tail on it. I do not object. I could pick it out from a hundred. I have, as it happens. It was a long meeting.`,
    cooking: `I have cut the carrots. They are each one thumb long. That one is not. I have put it to the side, and I do not know what one does with it now. *You eat it.* Ah.`,
  },
  find: [
    `That is not on the list. *She goes over the list again, back and front.* There is no space for it. I shall have to rule a line. You see what you do to Our administration.`,
    `Hold it to the light. Hm. It is of no practical use whatever. *She hasn’t given it back.*`,
    `Fortune has favoured us. We mistrust it. We shall take the thing, however, and be mistrustful indoors.`,
  ],
  level: [
    `That was better than yesterday. By a good deal. I was going to say “adequate”. I have been practising others. It was... good. There.`,
    `You have improved. I saw at which stroke. I shall not tell you. You would look at it, and it would run away.`,
    `Captain Ruan has a face for that. You have not seen it. It is the same as his other one, but it lasts longer.`,
  ],
  late: [
    `The bell has gone for the third watch. Somebody ought to order us to bed. I am the only one who can, and I do not feel inclined.`,
    `It is quiet. You are here, and it is still quiet. I had thought that one had to choose.`,
  ],
  early: [
    `I have been awake since the fourth bell. I have ruled for two hours. Now I would like some porridge, and not to be asked anything by a man with a scroll.`,
    `Your hair is standing up on the left. *She looks at it with deep attention.* No. Leave it. I have only this one hour in which to see it.`,
  ],
};
