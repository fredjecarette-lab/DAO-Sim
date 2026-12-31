import type { FriendWords } from "./types";

/** Yan Ming: laughs before she arrives, everything's metal to her, soft as butter underneath. This season: forty cowbells, and a gifted girl at the small anvil. */
export const FRIEND_YANMING: FriendWords = {
  id: "yanming",
  game: "four",
  pick: `Four in a Row! Oh, good, it clonks. I can’t be doing with a game that doesn’t make a noise.`,
  plays: {
    pitch: {
      in: [`Plonk! Right in the belly! That’s a lovely sound, a full pot.`, `Ha! Two! You’ve been practising on my scrap bucket!`, `In she goes. Sweet as a rivet.`],
      inHers: [`Did you see? Right down the spout! I’m wasted on hammers!`, `Two for the big girl! Thank you! Thank you!`, `In! And I had my eyes screwed shut! I always do!`],
      ear: [`Through the ear! That gap’s no wider than my thumb, and I’ve measured it, I MADE it!`, `Three! Well, I’ll go to the foot of our stairs!`, `Oh, you smooth beggar. Straight through the handle.`],
      earHers: [`THE EAR! I got the ear! Somebody hold me up!`, `Three points! That’s going on the shop sign!`, `Ha! Like threading a needle with a drainpipe!`],
      miss: [`Ooh. That’s the lamp. It’s all right, I’ve got another lamp.`, `Missed, love. You gave it too much shoulder. I like the shoulder. The pot didn’t.`, `Clang! Wrong clang, though.`],
      missHers: [`Oh, you useless great lump! Me, not you!`, `Went off sideways! Bent arrow! Look at it! …It’s not bent, is it.`, `That’s the fourth wall I’ve hit this week. I was only aiming at two of them.`],
      plan: [`It’s shuffled over a bit, look. Get your feet square before you worry about your arm.`, `Little gap’s worth three, but the big one’s worth having. Never turn your nose up at two! Ha!`, `Don’t chuck it. Pour it. Your arm’s the spout.`],
    },
    four: {
      three: [`Hang on. One, two, three... you crafty devil, that’s nearly a fence!`, `You’ve three in a row and a face like butter. I SEE it!`],
      threeHers: [`Three! They’re all lined up like horseshoes on my wall! One more and I’m singing!`, `That’s three of mine, love, and the end’s wide open. Oh, I can’t sit still!`],
      block: [`Oh, you’ve stuck a lid on it! I was just about to boil!`, `Blocked! That was the best column I had! That was my BABY!`],
      blockHers: [`Clonk. There. That’s a plug in your bucket.`, `Not in my shop, sunshine. Column’s shut.`],
      slip: [`You had it! It was right THERE, you were a stone away, and you went and did the garden! Ha!`, `Oh, love. No. You’d won that. I’m going to laugh, and then I’m going to tell you where.`],
      plan: [`Start in the middle column. Everything leans on the middle. It’s the same with roofs.`, `Before you drop one, see what’ll sit on top of it. You might be building me a step.`, `Get two threes going at once, and I’ve only the one stone to plug them with. You didn’t hear it from me.`],
    },
  },
  claims: {
    day: [
      { line: `I win! Up you get. Arms out. Hold still, I’m measuring you, and no, I’m not saying what for. *She’s already got a string round your chest and a nail in her teeth.* Breathe out. More. Ha!`, pay: ["Is it armour?", "That tickles, Ming"], back: `Can’t say! It’s a secret! *She writes a number on her own wrist and beams at it.* I’ll tell you this much. It’s got a pocket. And you’re bigger round the back than you let on.` },
      { line: `My prize! There’s a new hammer on the bench, and it needs a name, and I’ve been calling it “you”. You can’t shout “you” in a forge. Three men drop things. Go on. Christen it.`, pay: ["Call it Patience", "Name it after me"], back: `Ha! Oh, I can’t wait to hit something with that! It’s going on the haft tonight, in proper letters. You’ll hear me yelling it right up at the hall, and you’ll know I’m having a good day.` },
    ],
    night: [
      { line: `I’ve won, so you’re getting spoiled. *She hangs her leather apron on the door, and turns round, very gently for her.* I’ve had this on under it all day at the forge. I’d nothing on my mind but supper. And you. Mostly you.`, pay: ["I can feel that fire", "Your hair, Ming"], back: `It’s all singed at the ends! You weren’t meant to look at that! *She pulls the pins out, one, two, and drops them in your cup.* There. Now it’s down. And you’re allowed to touch.` },
      { line: `Right. Prize. I want to watch your face. *She shrugs off her coat, claps both hands over her eyes, and looks through the fingers.* It’s new. You can see all my freckles. ALL of them. Say something nice!`, pay: ["I’ve lost count of them", "I’d like to check the back"], back: `Oh, you would, would you! *She’s laughing, and pink all the way down.* Start again from the top, then. Take your time. I’ve told the lads there’s no forge till noon.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "yanming_g_hinges",
        about: ["fengling", "duguxue"],
        line: `Feng Ling ordered a door off me, for Dugu Xue. I said, for what house? No house, she says, it’s for kicking. So I hung it so light a kitten could walk through. Nobody tells me anything, Sovereign, but I’m not daft.`,
        replies: [
          { say: "Whose idea was no lock?", back: `She sent me a drawing. A box with a knob on it. And underneath, “NO LOCK”, so hard she’d gone through the paper. *She has to blow her nose.* Only drawing she’s ever sent me the right way up.`, later: `Dugu Xue’s had the hinges off that door! Not from kicking. SWINGING on it. With her students. I charged her double, and had a little cry in the coal hole.` },
          { say: "What did you charge for it?", back: `Feng Ling paid me in a cow! I don’t know anything about cows! It’s in the yard. It looks at me while I’m working. I think it’s got views on my temper colours.` },
        ],
      },
      {
        id: "yanming_g_patient",
        about: ["duguxue"],
        when: { arc: "b_temper_and_edge" },
        line: `That sword I made for Dugu Xue’s had a cough, a chill and “a funny look about it”. That’s just this week! It’s the best blade I ever forged! I’ve started it a chart. It hangs by the bellows. It’s got a temperature on it.`,
        replies: [
          { say: "She could simply visit", back: `And stop making them up? Never! She must have been up half the night on “a funny look”. She stands there with her chin out, frightened to death I’ll say it’s cured. I’ve put “chronic”. She was so relieved.`, later: `The sword’s had a relapse! On pie night! What ARE the odds? Dugu Xue carried it in wrapped in a blanket.` },
          { say: "What’s the treatment?", back: `A stool in the warm, and me talking about nothing. The sword goes on the rack. Its owner has two helpings, and tells me about her day as if I’d dragged it out of her with tongs.` },
        ],
      },
      {
        id: "yanming_g_worm",
        about: ["tieshan"],
        when: { flag: ["duan_lie_released"] },
        line: `That hoe I made for Duan Lie’s come home bent double. He’s been CHARGING the beans! So Tie Shan’s written to show him how it’s done. It’s one word, ever so big. “SLOW.” And then he’s drawn a worm.`,
        replies: [
          { say: "Why the worm?", back: `I asked! He says you go at the speed that doesn’t bother it. *She puts her hand flat on her chest.* I’ve been twenty years making things go faster, and that great lump’s got it all in one worm.` },
          { say: "Make him a stronger hoe", back: `No, a weaker one! If he charges, it breaks, and he’s to walk all the way back for another. That’ll cool him. I’m making him a dozen, all rotten. It’s the hardest thing I’ve ever had to do!`, later: `Duan Lie’s through nine rotten hoes, and he’s sent me a carrot! Look at it! It’s got LEGS! I’ve never been so proud of a carrot.` },
        ],
      },
      {
        id: "yanming_g_hairs",
        about: ["xiuyin"],
        when: { office: { id: "works", by: "yanming" } },
        line: `You made me Master of Works, so I’ve to build off Xiu Yin’s drawings. She wants a gap of three hairs. I said, whose hairs? Off she goes, not a word, and back she comes with three hairs. In an envelope. LABELLED.`,
        replies: [
          { say: "Did they fit?", back: `Like a dream! I stood there with my tongue out, sliding hairs down a crack, and it was perfect. I kissed her! On the head! She said “oh” and walked into a pillar.`, later: `I sent Xiu Yin a cast of my thumb, so she’d have MY measure. It’s in all the drawings now. The new granary’s four hundred and six Mings long!` },
          { say: "You two should never meet", back: `Oh, we get on like anything! I make a racket, and she stands there with her eyes shut, and when I’ve done, she points. And that’s where the crack is. Every time. I’ve stopped asking how.` },
        ],
      },
      {
        id: "yanming_g_thimble",
        about: ["tieshan"],
        line: `Tie Shan came in with his hat in his hands and studied my floor for a bit, and then he asked if I could make him a thimble. For that thumb! It’d do me for an egg cup! I said, what’s it for? He said, “Buttons.” He was the colour of a brick.`,
        replies: [
          { say: "Buttons on what?", back: `Little coats. Twenty-six, for the Redcinder kids, for the winter. He’d been pushing the needle through with a NAIL. *She’s laughing, and wiping her eyes with a sooty wrist, and it’s going everywhere.* Red ones. He’d matched them.`, later: `That thimble’s gone missing already! One of the little ones is wearing it for a hat. Tie Shan won’t ask for it back. He says it suits her.` },
          { say: "What did you charge him?", back: `He tried to pay! I said, get away with you. So he came back with stew. A pot for nine. I ate six. He sat there and counted, and he’d never looked so happy.` },
        ],
      },
      {
        id: "yanming_g_n_salve",
        night: true,
        about: ["shenlian"],
        line: `Shen Lian’s made me a salve for my hands. It smells of almonds. Rub it in last thing at night, she says, and then have somebody hold them for an hour, so it takes. *She holds them out, all shiny.* I think she made up the last bit.`,
        replies: [
          { say: "Never argue with a doctor", back: `That’s what I thought! *Her fingers slide in between yours, warm and slippery and very sure of themselves.* Oh, that’s nice. They’ve gone all soft, feel. I dropped a hammer on my foot today, and I didn’t even mind.`, later: `Shen Lian asked how the hands were. I said we’d done four hours, to be safe. She said, “And the patient?” I said he’d been very brave.` },
          { say: "Only an hour?", back: `It didn’t say ONLY. It said at least. *She’s in your lap before the pot’s got its lid back on.* And it didn’t say where you’d to hold them, either. I read that label ever so carefully. Twice.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}! You’ve gone and got {realm}! I heard the horns and I ran out with my apron on fire. I’m not joking. The lads put me out with the mop bucket. What’s the iron like there?`, replies: [{ say: "I didn’t look at the iron", back: `Didn’t LOOK? Oh, you great warlord. It’s all right. I’ve sent a boy with a sack and a list. He’s to lick everything.` }, { say: "Your steel held up well", back: `Did it? All of it? *She goes ever so quiet, and nods, and nods.* I count them out, you know. The blades. I count them back in as well. Well! That’s me sleeping tonight.` }] }],
      arrival: [{ line: `So {who}’s one of us! I went round with a pair of door hooks and a poker, for the new room. Everybody brings their treasures, and nobody ever thinks of a poker. I got a cup of tea, too.`, replies: [{ say: "And what do you make of them?", back: `Turned my kettle upside down to look at the join before pouring! That’s a proper person. I’m doing the shelves next. You can’t know somebody till you’ve seen what goes on their shelf.` }, { say: "You make it a home", back: `*She bats at the air as if there were a wasp in it.* It’s only hooks! …I hang them a bit low, so nobody has to stretch. I’m glad you noticed. Don’t notice too loudly.` }] }],
      wedding: [{ line: `You’ve wed {who}! Did you see the lanterns? I did all the lantern hooks! Two hundred, with a little heart hidden in each one, round the back. Nobody’s spotted them. I’ve been bursting for days! ASK me about the hooks!`, replies: [{ say: "Tell me about the hooks", back: `I thought you’d NEVER...! *It takes her a quarter of an hour, with gestures.* And {who} found one! On the night! Just reached up, rubbed it with a thumb, and winked at me. I howled.` }, { say: "You didn’t mind, Ming?", back: `I had a wobble. In the scullery, for as long as it takes to dry a ladle. Then somebody laughed out there, and it was you. So I went back in. I’m not one for sculleries.` }] }],
      office: [{ line: `You’ve given {who} an office! And have you seen what they put the seal in? A BOX. With a wobbly lid! I’ve taken it home. It’ll have a proper clasp by tonight. You can’t run a country like that.`, replies: [{ say: "Does the clasp matter?", back: `First thing you touch, every day, before you’ve done anything clever! It ought to go click. You’ve no idea what a good click does for a person.` }, { say: "They’ll do a fine job", back: `Course they will. I had a good look at the hands. Hands tell you. I looked at yours, first day. I went back in and told the anvil.` }] }],
      realm: [{ line: `{realm}! I knew it! The fire went blue at the bottom and stood up straight, like it was somebody’s birthday. I took your blade out of the rack to look, and it’s gone and changed colour. I never touched it!`, replies: [{ say: "Is that a good colour?", back: `I haven’t got a WORD for it! It’s sort of... You know when you bite a plum and look at it? I’ve been trying to mix it all day. I’ve ruined two aprons.` }, { say: "Will I break your work now?", back: `Course you will! Ha! That’s how I’ll know where I’m up to! You go up, you snap it, I make a better one. I’ve been waiting all my life for a customer who’d outgrow things.` }] }],
      shadow: [{ line: `They’re saying somebody was throwing their weight about in one of our villages, and in walks the Sovereign, on foot. You’d the old boots on! I was mending the good ones! You went and frightened somebody in the OLD BOOTS!`, replies: [{ say: "He never looked at my boots", back: `They always look at the boots, love. Last thing they see’s the boots! *She thumps the good pair down on the table.* There. New nails. They’ll hear you coming now. It saves time.` }, { say: "Is everyone there all right?", back: `Bless you, that’s what I asked. One gate off, one cart wheel, and a pot. I sent a lad down with tools before I’d my own breakfast. It’s all shut and shining. You can rest.` }] }],
      ruling: [{ line: `I heard you ruled on that business at the audience. I was up a ladder, doing the big hinge, and I stopped hammering to listen. I never stop hammering! The hinge didn’t know what to think.`, replies: [{ say: "And what did you think?", back: `I thought, he’s let them both finish. You can hear it when somebody’s been let finish. They ring different, going out. I gave that hinge one more tap, in your honour.` }, { say: "You were eavesdropping", back: `From up a LADDER? In front of eighty people? Ha! That’s not eavesdropping, that’s the gallery! You want to charge for those seats.` }] }],
    },
    tables: {
      lost: [
        { line: `Never! {who} beat you at {game}? Oh, come here, you poor squashed thing. Have a bit of toffee. It’s got a filing in it, mind. Chew on the left.`, replies: [{ say: "I was robbed", back: `Course you were! Daylight robbery! *A pause.* I went and shook {who} by the hand. I couldn’t help it. I’d never tell you. Oh, I’ve told you.` }, { say: "I got what I deserved", back: `Get away! You got a lesson and a biscuit. I’ve had whole years that weren’t as good as that.` }] },
        { line: `The lads are on about you losing to {who} at {game}. I said, he’s allowed to be bad at something! Then we couldn’t think what else. Took us all dinner.`, replies: [{ say: "What did you come up with?", back: `Whistling. And you fold a towel like you’re strangling it. That’s all we could find, between nine of us! It was quite annoying!` }, { say: "I’m good at {game}!", back: `Ha! There he goes, up like a kettle! Go on, then. Get the board. I’ll put a cushion on the floor, in case one of us falls off.` }] },
      ],
      won: [
        { line: `You flattened {who} at {game}! I’d have given my good tongs to see it! Did you do the face? All calm, with one eyebrow having a party.`, replies: [{ say: "I may have done the face", back: `I KNEW it! *She does it, very badly, with the wrong eyebrow, and has to hold on to the table.* Oh, it hurts. How d’you do that all day?` }, { say: "What face?", back: `THAT one! There! Don’t move! Somebody fetch me a mould!` }] },
        { line: `I heard you won! {game}, and against {who}, too! I’ve brought you a medal. It’s a washer. But I polished it, and it’s got a bit of ribbon.`, replies: [{ say: "I’ll wear it to court", back: `You daft... *She pins it on you, and has to do it twice, because her hands aren’t behaving.* You would, too. You’d stand there before three ambassadors in a washer.` }, { say: "It’s off the pump, isn’t it?", back: `…The pump doesn’t need all of them. Listen! It’s hardly dripping! Take the medal, go on, and don’t walk past the pump.` }] },
      ],
    },
    views: {
      duguxue: `She came in out of the rain at fifteen, all elbows, holding four bits of sword, and I thought, that’s mine, that one. You don’t say that to a stray, you put a bowl down and look the other way. She’s thirty now. She still stands in the same puddle on my floor.`,
      tieshan: `He brings me his shield when it’s a bit knocked about, and he waits, on his feet, like somebody at a sickbed. He says “thank you” to it when it’s done, not me! Then he goes red and says it to me as well. If I’d made anything that solid I’d have retired.`,
      fengling: `We’re not to share a bench any more, after the last one. She’d sat on one end, and I sat on the other, and an ambassador went up in the air! I’ve never had a friend I didn’t have to be careful of. I didn’t know how much I’d been holding back till I didn’t.`,
      qingmo: `She put me in the Annals with a FOOTNOTE. We’ve been at war ever since, her with the ink and me with the soot. But I’ll tell you what. She came down when I’d a fever, and read me the dullest book in the world till I slept. I’ve still got to pretend I’m furious.`,
      xiuyin: `You know how some people walk into a forge and flinch? She shut her eyes and SMILED. She says I hammer in sevens when I’m happy. I’d no idea! I went and asked the lads, and they said, “Oh, aye, mistress. We just say you’re skipping.”`,
      shenlian: `She sells me borax and tells me off. She’s been over a fire a hundred years longer than me, so I listen. She got hold of my chin and said, “You laugh so nobody’ll ask.” Well! I didn’t laugh then. She gave me a barley sugar. I think about that a lot.`,
      chilian: `Shouting across a feast at Chi Lian’s the best fun you can have in clothes! She’d never been slapped on the back before me, and now she stands with it turned to me, waiting. A great fire demon, three hundred years old, going, “Well? Go ON, then!”`,
      hanfeng: `He’s slept under my quench trough so often I’ve put a pillow there. He asks after everybody’s mams! He’ll be face down on the floor, and up comes a finger, and it’s, “How’s young Bo’s mam’s hip?” I’d never known Bo HAD a mam. I’d had him two years.`,
    },
  },
  pastime: {
    kind: "forge",
    title: "Forty Cowbells",
    place: "Her forge, doors open",
    start: [
      `I’ve an order in for forty cowbells! You’re on the furnace. In they go as I show you, and don’t dawdle, or she’ll cool.`,
      `Sleeves up! Hair back! This goes in, and that, and then the shiny one. Mix them up and we’ll have forty doorknobs!`,
      `Every cow’s to have her own note, so they know who’s come home. Come round here where I can bump into you.`,
    ],
    mid: [
      `In! In! She’s hungry! What’s next?`,
      `Mind your eyebrows! I speak as one who knows!`,
      `Ooh, look at that colour. Like an egg yolk.`,
      `Not that one yet! That one! There’s my lad!`,
      `Quick, love, she’s going off the boil!`,
    ],
    splendid: [
      `Listen. *She flicks the first bell, and it goes on, and on, and a cow somewhere down the valley answers.* Oh! Did you HEAR that? She thinks it’s her sister!`,
      `Not one bubble! Not a one! Look at it, you could shave in it! I’m putting your thumbprint on the inside, where only the cow’ll know.`,
      `Everything in its turn, and never hurried. Da would’ve given you a leather apron and called you “our kid”. I’ll just call you that myself.`,
    ],
    fair: [
      `It’s a good honest bell, that. A bit flat. So’s the cow it’s for. I’ve met her. They’ll be very happy.`,
      `You got a touch out of step there in the middle, but she’s forgiven you. Metal does, if you stay close and say sorry with the bellows.`,
      `That’ll do nicely! It’s got a little wobble in the note, hear it? I like that. You’d know that one was yours in the dark.`,
    ],
    poor: [
      `*She taps it. It says “thunk”. She has to sit down on the floor.* Oh, no. Oh, love. We’ve made a potato. Again! Do it again!`,
      `Well, that’s gone to porridge! It doesn’t matter a bit, it’ll all melt. You can’t ever break it so badly you’re not let start again.`,
    ],
    talks: [
      {
        id: "yanming_p_flat",
        line: `Do me a favour while the lads are out. I’m going to ring these two, and you tell me which one’s flat. My left ear’s been lazy lately, and my right one covers for it. I’ll not have a cow going about off-key because I’m too proud to ask.`,
        replies: [
          { say: "The second. A hair flat", back: `…The second. I’d have sworn it was the first. *She files it, twice, softly, and rings it again, and watches your face and not the bell.* There. That’s what I’d a mind to see. That’s as good as hearing it.`, later: `All forty bells passed! You did the listening, I did the filing. I’ve put both our marks on them. I thought I’d mind that. I don’t.` },
          { say: "Would you teach me to hear it?", back: `You want to LEARN it? So there’d be two of us who... *She turns away and moves some tongs that were perfectly happy where they were.* Right. Shut your eyes. Give me your hand. You start with your hand.` },
        ],
      },
      {
        id: "yanming_p_girl",
        line: `See that little horseshoe? That’s our Ruo’s. She’s twelve. She’s only been on the small anvil since the thaw, and it’s better than mine was at sixteen. I took it off her to have a look, and I’d to go outside. I wasn’t upset! I was so happy I didn’t know where to put it.`,
        replies: [
          { say: "Did you tell her so?", back: `I said, “That’s not bad.” Like Da used to. *She groans, and drops her forehead on your shoulder.* I’ve waited all my life to say something better than “not bad” to somebody, and I went and said “not bad”!`, later: `I told her! Our Ruo! I said, “That’s better than mine.” She went white, and she said, “Can I tell my mam?” I’m putting money by for a second hearth.` },
          { say: "Keep that horseshoe", back: `It’s going over my bed! And when she’s a grand master with her name up in brass, I’ll turn up at the back and wave it, and show her up in front of everybody.` },
        ],
      },
      {
        id: "yanming_p_duchess",
        line: `A farmer’s written about his bell. It’s his cow. Duchess. She won’t wear it. She’ll only have it on if it’s the same as the cow next door’s, and next door’s won’t have it if it’s the same as hers! He says, “Dear Mistress, what shall I do?” I’m a SMITH!`,
        replies: [
          { say: "Give Duchess two bells", back: `TWO! Oh, that’s wicked. Next door’ll be sick! *She’s already hunting for a strap.* That farmer’s going to want three by harvest. I’ll be able to do the roof!`, later: `Duchess has got FIVE bells. You can hear her in the next county. Next door’s cow’s gone off bells altogether, and taken up with a ribbon.` },
          { say: "Go and talk to the cow", back: `You know, I nearly did! I’d got my hat on! I thought, Ming, you’re thirty-six, you’re a master of your trade. *She hiccups.* I’m going up there on market day. Come with me. You’re good with difficult ladies.` },
        ],
      },
    ],
  },
};
