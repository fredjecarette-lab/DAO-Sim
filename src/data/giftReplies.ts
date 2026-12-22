// What a companion does and says when given a gift: the gift itself (each has its own feel), her own words for how
// much she likes it, and, now and then, a line from the shared pool of her register (terse, formal, playful, warm;
// for the men terse, formal, hearty), so a terse ranger never gushes and a sworn brother never sounds like another.
// Playtest: shared pools let Tie Shan say “You know my tastes better than my own kin, Brother!”, so every companion
// now has three lines of her own per taste, a few of them for after her first kiss or first night.
// Placeholders in the actions and pools: {name} her name · {gift} the gift · {short} its short name ·
// {her}/{she} her pronouns · {fav} one of her favourite things. In her own lines, {name}/{surname} are the
// Sovereign's (game/playerName.ts) and {short} the gift.

import type { TailoredGiftKey } from "./guidedDialogue";
import { personalize } from "../game/playerName";

/** What she does with each gift (the action). */
export const GIFT_ACTIONS: Record<TailoredGiftKey, string[]> = {
  qiPill: [
    `*{name} rolls the {short} between two fingers, feeling the Qi hum against {her} skin.*`,
    `*{name} holds the {short} up to the light as if checking it for flaws, and finds none.*`,
    `*{name} sniffs the {short} the way an alchemist would, and nods at whoever rolled it.*`,
    `*{name} tips the {short} into {her} palm and holds it to {her} ear; old alchemists swear a pill rolled at the right heat rings, very faintly, like a struck cup.*`,
    `*The {short} has nine cloud-whorls on its skin, the mark of a master’s furnace. {name} counts all nine, slowly, and does not hide being impressed.*`,
  ],
  lotusIncense: [
    `*{name} lifts the {short} to {her} face and breathes in the lotus smoke before it is even lit.*`,
    `*{name} turns the incense cone in {her} palm, and the room already smells faintly of velvet lotus.*`,
    `*{name} sets the {short} on the sill, where the ridge wind will carry the smoke down toward the Spirit Vein.*`,
    `*{name} turns the {short} over to read the temple stamp pressed into its base, and raises an eyebrow at what it must have cost.*`,
    `*{name} breaks a sliver from the {short} and drops it on the brazier coals to test it. A thread of smoke climbs straight as a plumb line: good incense, rolled by someone patient.*`,
  ],
  lotus: [
    `*{name} cups the {short} carefully; its petals are still cool from the snowline.*`,
    `*{name} brushes a fingertip over the white petals of the {short}, very gently.*`,
    `*{name} floats the {short} in a cup of water, as the snowline shrines do, so it keeps another week.*`,
    `*{name} counts the petals of the {short} under {her} breath. The high-shrine lotuses grow in nines; this one has nine, and {she} looks pleased about it.*`,
    `*{name} moves the {short} away from the brazier at once, so the warmth will not open it before its time.*`,
  ],
  orchid: [
    `*{name} takes the {short} by its dark stem, and the crimson petals catch the lamplight like blood in water.*`,
    `*{name} tucks the {short} behind {her} ear without asking whether {she} should.*`,
    `*{name} stands the {short} in an empty ink pot, the only vase in reach, and turns it until it faces {her}.*`,
    `*{name} lays the {short} across {her} open palm, and the red runs along the lines there like ink soaking into paper.*`,
    `*Gardeners say a blood orchid wants to see the sky. {name} turns the {short} until its throat faces the window.*`,
  ],
  ginseng: [
    `*{name} weighs the {short} in {her} hand, the gnarled root heavy and warm with old Qi.*`,
    `*{name} sniffs the {short} and raises an eyebrow at its age.*`,
    `*{name} counts the rings on the {short}’s neck with a thumbnail, as herb-sellers do, and whistles softly at the number.*`,
    `*{name} brushes the earth from the {short}’s little limbs with a thumb, carefully, as if waking it.*`,
    `*Herb-sellers say a root this old has spent a century running from diggers. {name} holds the {short} up by its leaves and tells it, gravely, that it has lost.*`,
  ],
  dewflower: [
    `*{name} holds the {short} up, and its petals glow faintly, as if they still remembered the moon.*`,
    `*{name} watches a drop of night dew roll from the {short} onto {her} wrist.*`,
    `*{name} shades the {short} with {her} sleeve; dewflowers close in strong sun, and {she} wants this one open a little longer.*`,
    `*{name} cups the {short} in both hands so the dew will not spill, and carries it into the shade like a bowl of water.*`,
    `*{name} touches one drop from the {short} to {her} tongue. Moon-dew is said to taste of nothing at all. It does, and {she} laughs.*`,
  ],
  flameberry: [
    `*{name} pops one {short} into {her} mouth before you can stop {him}, and {her} eyes water at the heat.*`,
    `*{name} rolls the {short} across {her} palm; it is warm as a coal.*`,
    `*{name} holds the {short} by its stem at arm’s length like a live coal, and laughs at {her} own caution.*`,
    `*{name} drops the {short} into a cup of cold tea and watches the tea begin, very gently, to steam.*`,
    `*The skin of the {short} splits under {name}’s thumbnail, and the room fills with the smell of pepper and high summer.*`,
  ],
  grass: [
    `*{name} takes the bundle of {short} and, without thinking, begins braiding two of the blades.*`,
    `*{name} breathes in the green smell of the {short}.*`,
    `*{name} sets a blade of the {short} between {her} lips and blows, and it shrills like a reed pipe across the courtyard.*`,
    `*{name} draws one blade of the {short} through {her} fingers and bends it. Good spirit grass rings when it bends; this rings.*`,
    `*{name} ties the {short} into a bundle with one of its own blades and hangs it to dry where the morning light comes in.*`,
  ],
};

type Pace = "eager" | "slow" | "even";
type Taste = "loved" | "liked" | "neutral";
/** How she talks: the shared pool a companion falls back on. */
type Register = "terse" | "formal" | "playful" | "warm" | "hearty";

/** A line of her own; `after` = the bond scenes it waits for (2: her first kiss, 4: her first night). */
type OwnLine = string | { t: string; after: number };

// ------------------------------------------------------------------------------------------------ her own words

const OWN: Record<string, Record<Taste, OwnLine[]>> = {
  linyue: {
    loved: [
      `“You remembered... I only said it once, and I was half asleep. I’m going to keep it by the window, where the light’s good.”`,
      `“Senior Brother, this is... sorry, give me a moment. My pulse is doing something I’d scold a patient for.”`,
      { t: `“{name}.” *She manages it without stammering.* “Thank you. Stay for tea? Stay for longer than tea.”`, after: 4 },
    ],
    liked: [
      `“Oh, this is useful! I mean lovely. It’s lovely and useful. Sorry, healers can’t help it.”`,
      `“I’ll put it with the good jars. If anyone asks, I’ll say a grateful patient left it. ...You are a grateful patient, aren’t you?”`,
      `“Thank you, Senior Brother. You look tired. Sit a moment while I find somewhere to put it?”`,
    ],
    neutral: [
      `“I... don’t know what it’s for. Sorry! I’ll find out. I’ll find a use for it, I promise.”`,
      `“That’s kind of you. You didn’t have to. ...Did you eat today?”`,
      `“I’ll keep it safe. It’s the bringing that matters. Isn’t it?”`,
    ],
  },
  sutang: {
    loved: [
      `“For me? Between you and me that’s worth forty cups at least, fifty with honey, and I’m not selling it, so don’t ask.”`,
      `“They say a man who remembers a maid’s favourite things is either a spy or in love, and you’re a terrible spy, so.”`,
      { t: `“You didn’t hear it from me, but I bet the whole kitchen you’d bring me this, so now I win the bet and the kiss. Both. Pay up.”`, after: 2 },
    ],
    liked: [
      `“Nice! Twelve cups. Fifteen if you wrap it next time. I’m not complaining, I’m pricing.”`,
      `“They say, between you and me, the Sect Master gives good gifts. They say it because I say it. Loudly.”`,
      `“Into the apron it goes. Nobody searches the maid’s apron. Best vault on the mountain.”`,
    ],
    neutral: [
      `“Huh. Three cups, maybe. Four if somebody’s desperate. I’m keeping it anyway, it’s from you.”`,
      `“I don’t know what it’s for. I’ll find out who does. Then I’ll know something they don’t.”`,
      `“Between you and me, I’d have liked tea more. Five cups of it. I’ll keep this anyway. Thank you. Really.”`,
    ],
  },
  waner: {
    loved: [
      `“Oh, my saint~ A perfect prop for a perfect scene. I shall build the whole second act around it.”`,
      `“You knew. Of course you knew. How dreadful of you, reading your audience so well~”`,
      { t: `“Bring me gifts like this and I might forget to be wicked tonight. Might. Come and find out~”`, after: 4 },
    ],
    liked: [
      `“Mm, tasteful~ The critic approves, with only minor notes.”`,
      `“A pleasant little prop, my saint. I’ll find it a scene worthy of it.”`,
      `“You’re learning my tastes~ Should I be flattered or worried? Both, I think.”`,
    ],
    neutral: [
      `“How... earnest~ I’ll keep it in the wings. Every play needs a prop nobody understands.”`,
      `“Not quite my colour, my saint. But you chose it, and that part I’ll keep~”`,
      `“An odd little gift. I’ll have it painted red. Everything improves in red.”`,
    ],
  },
  qingxue: {
    loved: [
      `“Point one: this is exactly right. Point two: I do not know how you knew. Point three: thank you, Sect Master {surname}.”`,
      `“I will keep it beside my sword. That is not a small place.”`,
      { t: `“{name}.” *Quietly.* “I have stopped counting the points. Thank you.”`, after: 4 },
    ],
    liked: [
      `“A sensible gift. I approve. That is a compliment, Sect Master {surname}; I do not give many.”`,
      `“Acceptable. More than acceptable. I will use it well.”`,
      `“You chose with care. I noticed. I notice most things.”`,
    ],
    neutral: [
      `“I am not certain what I am meant to do with this. I will determine it.”`,
      `“Thank you. The thought I will keep. The object I will store neatly.”`,
      `“Point one: this is not what I would have chosen. Point two: I am keeping it.”`,
    ],
  },
  luchen: {
    loved: [
      `“Big Brother {surname}! This is the best thing anyone’s given me since Master’s sword! I mean it! I’m telling everyone!”`,
      `“Master always said a true brother knows what you need before you do! You knew! You actually knew!”`,
      `“I’ll treasure it! I’ll train twice as hard to deserve it! Three times!”`,
    ],
    liked: [
      `“Thank you, Big Brother! I’ll put it to good use, I swear it!”`,
      `“This is great! Really great! You’re always thinking of everyone, aren’t you?”`,
      `“Master would have liked you, Big Brother. He liked people who give useful things.”`,
    ],
    neutral: [
      `“Oh! Thank you! I... what does it do? Never mind, I’ll work it out!”`,
      `“I don’t know what it’s for yet, but it’s from you, so it’s important!”`,
      `“Master always said never refuse a gift from a brother! So I won’t! Thank you!”`,
    ],
  },
  hanfeng: {
    loved: [
      `“Now that’s a proper gift, Sect Master. Haven’t had one this good since the guard. Heh.”`,
      `“Well, look at that. You remembered an old drunk’s tastes. Don’t let it get around; I’ve a reputation.”`,
      `“A full belly holds the line, and this’ll hold it a week. Much obliged. Heh.”`,
    ],
    liked: [
      `“Good. Useful. I’ll not waste it.”`,
      `“Not bad at all. You’re learning, kid. Sect Master. Whichever.”`,
      `“That’ll do nicely. I’ll pour you one for it later.”`,
    ],
    neutral: [
      `“Hm. Not my usual. I’ll find a use. Or a buyer. Heh.”`,
      `“Kind of you. Old soldiers don’t say no to anything they can carry.”`,
      `“No idea what this is. Thanks all the same.”`,
    ],
  },
  yunxi: {
    loved: [
      `“You have a gift for pleasing a woman who has outlived most of the people who ever brought her gifts. It is a little unsettling, Sect Master. I will keep it.”`,
      `“I had forgotten anyone still brought me these. A century is long enough to forget a great many kindnesses; this one I shall not.”`,
      { t: `“If you keep this up I shall have to stop pretending to be serene about you. Thank you. Truly.”`, after: 2 },
    ],
    liked: [
      `“How thoughtful. The valley will smell of it for a week, and I shall think of who brought it every time.”`,
      `“You choose with older manners than your years, Sect Master. I have stopped asking how.”`,
      `“Thank you. I shall put it somewhere the mist cannot reach.”`,
    ],
    neutral: [
      `“A curious choice. I have lived long enough to be curious about it rather than disappointed.”`,
      `“I am not quite sure what this is for. I suspect you are not either. Thank you all the same.”`,
      `“It will find its use. Most things do, given a century or so.”`,
    ],
  },
  shenlian: {
    loved: [
      `“Trying to raise my pulse, little Sovereign? It’s working. Clinically speaking, your timing is excellent.”`,
      `“Mm. Exactly the right dose. Did you take my history behind my back, child?”`,
      { t: `“Bring me this again and I’ll have to examine you thoroughly. Teacher’s orders. Tonight.”`, after: 4 },
    ],
    liked: [
      `“Good quality. You’re a better apothecary’s boy than you look.”`,
      `“Thank you, child. I’ll put it to work, and you after it.”`,
      `“Not bad. My circulation approves.”`,
    ],
    neutral: [
      `“Hm. I can grind it into something. I can grind most things into something.”`,
      `“Not my prescription, little Sovereign, but the bedside manner is excellent.”`,
      `“I’ll find a use. I always do. Ask anyone who testified against me.”`,
    ],
  },
  ruoxi: {
    loved: [`“Good. Very good. One point to you.”`, `“Exactly right. I will not say it twice.”`, { t: `“Winner chooses. I choose you keep doing this.”`, after: 4 }],
    liked: [`“Useful. I will use it.”`, `“Fair choice. Not perfect. Fair.”`, `“Thank you. Two words. Do not expect more.”`],
    neutral: [`“I do not know what this is for.”`, `“Wrong guess. I will keep it. Next one, aim better.”`, `“Zero points. You tried. That counts for half.”`],
  },
  mingyue: {
    loved: [
      `“Oh, darling. A perfect fifth. Hum it with me; I want to hear how it sounds in your voice.”`,
      `“You’ve been listening. Most men only wait for their turn to talk. You listen.”`,
      { t: `“Keep giving me things like this and I’ll write you a song nobody else is allowed to hear.”`, after: 4 },
    ],
    liked: [
      `“Sweet, darling. A pleasant little melody. I’ll find it a harmony.”`,
      `“Mm. Pretty. Not quite the song in my head, but close enough to hum.”`,
      `“You’re a low C, darling: steady and kind. This sounds like you.”`,
    ],
    neutral: [
      `“A sour note, darling, but played with feeling. I forgive the note for the feeling.”`,
      `“Hm. It goes on the shelf with the broken strings. I keep those too.”`,
      `“Not my key. But gifts are a music of their own sort.”`,
    ],
  },
  huaqian: {
    loved: [`“Right one. Noted.”`, `“Kept. Close.”`, { t: `“Stay tonight. Payment.”`, after: 4 }],
    liked: [`“Useful.”`, `“Fine. Keeping it.”`, `“You learn.”`],
    neutral: [`“Odd.”`, `“Wrong. Kept anyway.”`, `“Don’t know it. Will.”`],
  },
  xiewuyou: {
    loved: [
      `“The Annals of Ash say a lord who knows his strategist’s tastes has already won half the war. You have won it, my lord.”`,
      `“Exquisite. I shall have to think of a scheme worthy of it.”`,
      `“You have read me as I read a board, my lord. I am flattered, and a little alarmed.”`,
    ],
    liked: [
      `“A thoughtful move, my lord. I shall answer it in kind.”`,
      `“Most kind. The Annals of Ash would call this a good opening.”`,
      `“I will put it to excellent use. Possibly against someone.”`,
    ],
    neutral: [
      `“An unexpected move, my lord. I shall study it.”`,
      `“The Annals of Ash say a gift is never wasted, only misplaced. I shall find its place.”`,
      `“Not my usual, but I have learned to treasure what I do not understand. Usually.”`,
    ],
  },
  chilian: {
    loved: [
      `“Well, well, boy. Bribing a demoness? It worked. Don’t tell anyone it was that easy.”`,
      `“Mm. Warm. Just how I like things. Come closer and see how warm.”`,
      { t: `“You’ve learned what I like, boy. In more ways than one. Kneel and I’ll thank you properly.”`, after: 4 },
    ],
    liked: [
      `“Not bad, boy. The spring approves. So do I, slightly.”`,
      `“Pleasant. I’ll let you watch me use it.”`,
      `“You look away first when you give gifts. Charming. I’ll keep it.”`,
    ],
    neutral: [
      `“Three centuries of gifts and this is a new one. Not a good one. A new one.”`,
      `“Hm. I’ll drop it in the spring and see if it boils.”`,
      `“Boy. Next time, ask my nightingale what I like.”`,
    ],
  },
  qingcheng: {
    loved: [
      `“An excellent investment, Sect Master. Expect the returns to be personal.”`,
      `“You priced this perfectly. I am almost offended I could not outbid you.”`,
      { t: `“Entered in the private ledger, my lord. Under assets, and under clause three.”`, after: 4 },
    ],
    liked: [`“A sound purchase. I approve of the terms.”`, `“Thank you. I will note it, with interest.”`, `“Fair value. Fairer than most men offer me.”`],
    neutral: [
      `“An odd asset. I will hold it until it appreciates.”`,
      `“Not a purchase I would have made. I will record the thought, not the item.”`,
      `“The market for this is thin, Sect Master. I will keep it for sentimental reasons. Do not tell my clients I have any.”`,
    ],
  },
  zhaolinyu: {
    loved: [
      `“Noted. And... no. I’m not counting this one. Thank you.”`,
      `“Let’s call it priceless. I never say that. I’m saying it.”`,
      { t: `“I’ve stopped keeping your account. You’re overpaid. Come and collect.”`, after: 4 },
    ],
    liked: [`“Noted. Fair value, well chosen.”`, `“Let’s call it a good trade. You get my smile. Don’t waste it.”`, `*Click.* “Acceptable return. Filed under pleasant.”`],
    neutral: [`“Noted. Resale value: modest. Sentimental value: pending.”`, `“Let’s call it a loss leader. I’ll keep it anyway.”`, `*Click, click.* “Odd purchase. I’ll find out who buys these.”`],
  },
  liuqing: {
    loved: [
      `“Shall we say... someone has been reading my private ledgers, my dear? How flattering. How dangerous. How lovely.”`,
      `“Mm. You remembered. Men remember prices, routes and grudges. You remembered this.”`,
      { t: `“No guests tonight, patron. Only you, and this, and whatever we decide.”`, after: 4 },
    ],
    liked: [`“How thoughtful, patron. Shall we call it a down payment?”`, `“Pretty, useful and well chosen. Mm. I’ll take all three.”`, `“Is this a gift or a question? Either way, the answer is yes.”`],
    neutral: [
      `“Shall we say it’s... interesting? I’ll find someone who wants it.”`,
      `“Not quite my taste, patron. The gesture is, and I keep those.”`,
      `“What a curious thing. Do you know what it’s for? No? Then we’ll find out together.”`,
    ],
  },
  baizhan: {
    loved: [`“Good root for a long road. Thank you.”`, `*A nod first.* “Right one. Didn’t expect that.”`, `“Never boast. Won’t start. But this is good.”`],
    liked: [`“Useful. Thanks.”`, `*A nod.* “It’ll travel.”`, `“Road’s long. This helps.”`],
    neutral: [`“Not sure what it’s for. I’ll carry it.”`, `*A nod, slower.* “Thanks.”`, `“Not mine. Someone on the road will want it.”`],
  },
  fengzhi: {
    loved: [
      `“It is decreed that your taste is dangerously sound. We are delighted.” *The seal stops.* “I am delighted.”`,
      `“You read me like a weiqi board. Few can. Fewer dare.”`,
      { t: `“We shall keep this in Our chambers. I shall keep you there too, tonight.”`, after: 4 },
    ],
    liked: [
      `“A considered move. We approve.”`,
      `“Thank you. Sit with Us a while; the stones are already laid.”`,
      `“Elegant enough for a princess, practical enough for an exile. Well chosen.”`,
    ],
    neutral: [`“An unusual tribute. We shall find it a place.”`, `“It is decreed... that I do not know what this is. Thank you nonetheless.”`, `“Not Our taste. Yours, apparently. I find that interesting.”`],
  },
  yaoling: {
    loved: [
      `“Sunlight! Oh, smell it! My leaves are all standing up! Mm-hm!”`,
      `“I love it! I love it more than rain! Don’t tell the rain.”`,
      { t: `“You’re going to make me bloom out of season, Sunlight. Come and see.”`, after: 4 },
    ],
    liked: [`“Ooh, nice! Can I plant it? I’ll try anyway!”`, `“Thank you! When I was a sprout nobody brought me anything but beetles.”`, `“Mm-hm! The terrace moss will be so jealous.”`],
    neutral: [`“What is it? I don’t know! That’s exciting!”`, `“Hmm. It doesn’t smell of anything I know. I’ll ask the plants.”`, `“Thank you, Sunlight! I’ll find it a sunny spot. Everything needs a sunny spot.”`],
  },
  xiuyin: {
    loved: [`“It is... perfect. Pleasant, I mean. Perfect. …mm.”`, `“You measured me exactly. I don’t know how. I would like to.”`, { t: `“Stay. For the duet. I mean... stay.”`, after: 4 }],
    liked: [`“Thank you. It fits. The proportions are lovely. Efficient. Lovely.”`, `“A good choice. I will note it. In the margin.”`, `“…mm. Yes. I like it.”`],
    neutral: [`“I am not sure of its function. I will work it out. Mm.”`, `“Thank you. It is... unexpected. Unexpected is not bad.”`, `“I will keep it on the desk, beside the arrays. Where I can see it.”`],
  },
  guwen: {
    loved: [
      `“Hm. Pure. Unadulterated. You’re a better pharmacist than half my students.”`,
      `“Exactly what I’d have prescribed myself. I’m slightly worried you’ve read my folio.”`,
      `“Hm. My thanks. That’s the right dose of kindness.”`,
    ],
    liked: [`“Hm. Useful. It goes on the good shelf.”`, `“Good quality. Your pulse is steady when you give gifts. Noted.”`, `“Thank you. I’ll find a patient who needs it. Probably you.”`],
    neutral: [`“Hm. Diagnosis: unclear. I’ll keep it under observation.”`, `“Not in my folio. Yet.”`, `“I’ll find a use for it. Eventually. Possibly as a paperweight.”`],
  },
  xuanji: {
    loved: [
      `“Mm. You’ve a dangerous instinct for what pleases an old widow, young man. Sit. I’ll pour.”`,
      `“Two centuries, and I still like being remembered. Thank you.”`,
      { t: `“Live loudly, someone once told me. Stay for tea, young man. And after.”`, after: 4 },
    ],
    liked: [`“Mm. Nice. I’ll pour a cup to it.”`, `“Thoughtful. Like good water: you don’t notice it till you need it.”`, `“Thank you, young man. We’ll see if you can keep this up.”`],
    neutral: [`“Mm. We’ll see what it’s good for.”`, `“An odd thing. I’ve seen odder. I married odder.”`, `“Thank you. The kettle’s on; that’s better than anything you could bring.”`],
  },
  qinshuang: {
    loved: [
      `“That... that counts as a point! Don’t grin like that!”`,
      `“How did you KNOW? Who told you? I’ll fight them!” *Then, scarlet:* “...Thank you.”`,
      { t: `“That’s one to you. I’ll even the tally tonight. Don’t argue!”`, after: 4 },
    ],
    liked: [`“Good! Useful! That’s a point!”`, `“Fine! That’s fine! Better than fine! Don’t make it weird!”`, `“Ha! I’m keeping score of gifts now too. You’re winning. For now!”`],
    neutral: [`“What is this? Is it for fighting? It’s not for fighting.”`, `“That doesn’t count. Try again.” *She keeps it.*`, `“Hmph. Zero points. It can sit next to my sabre and feel useful.”`],
  },
  yingxue: {
    loved: [`“Good spoor, Big Cat. You tracked this well.”`, `“Keeping it. Pheasant tomorrow. Fat one.”`, { t: `“Under the pelt tonight. That’s the payment.”`, after: 4 }],
    liked: [`“Useful. Hare tomorrow.”`, `*Sniff.* “Fine. Wind’s fair.”`, `“You’re learning my tracks, Big Cat.”`],
    neutral: [`*Sniff.* “Don’t know the scent.”`, `“Odd. I’ll carry it. Might be bait.”`, `“Huh. Not mine. Keeping it anyway.”`],
  },
  yanfeiyan: {
    loved: [`“Good stock. Have you eaten? Noted. Carry on.” *A beat.* “Thank you.”`, `“That would feed a squad. I’ll share it. Most of it.”`, `“Right choice. Better than any quartermaster ever made.”`],
    liked: [`“Noted. Useful. Carry on.”`, `“Good. Have you eaten?”`, `“It’ll keep. Things that keep are worth something.”`],
    neutral: [`“Noted.” *A pause.* “What is it?”`, `“Not standard issue. I’ll find a use.”`, `“Thanks. Have you eaten? Eat before you give things away.”`],
  },
  lengshuang: {
    loved: [
      `“We are pleased.” *A silence she lets stand.* “I am pleased. That is all.”`,
      `“You have uncommon judgement. We will keep this close.”`,
      { t: `“Come to the hearth tonight. We will look at it together.”`, after: 4 },
    ],
    liked: [`“Acceptable. More than acceptable. That is all.”`, `“A considered gift. We approve.”`, `“Thank you, Sovereign. We do not say that often.”`],
    neutral: [`“We do not know its purpose. We will learn it.”`, `“An unusual tribute. It is accepted.”`, `“Kneel... no.” *She stops herself.* “Thank you. That is all.”`],
  },
  duguxue: {
    loved: [`“By the Tomb, that’s the one! Sit. You earned a drink.”`, `“Ha! Clean cut. Right through my guard.”`, { t: `“Good edge. Come here and I’ll show you what I do with good edges.”`, after: 4 }],
    liked: [`“Ha. Useful. Sharp enough.”`, `“Not bad. Keeps an edge.”`, `“Good. I’ll carry it.”`],
    neutral: [`“Ha! What is this? Can I hit something with it?”`, `“Blunt. Still yours. Keeping it.”`, `“Wrong guard. You’re open.” *She laughs.* “Thanks anyway.”`],
  },
  yanming: {
    loved: [
      `“Oh, Sovereign, you smooth devil! Right into the heart of the coals.”`,
      `“Ha! Perfect temper. Where did you learn to read me like a fresh blade?”`,
      { t: `“Keep this up and I’ll bank the fires early tonight. You know what that means.”`, after: 4 },
    ],
    liked: [`“Ha! Good metal in this one. Thank you!”`, `“That’ll quench nicely. You’re sweet, you know that?”`, `“Nice fold. I’d have chosen it myself.”`],
    neutral: [`“Ha! No idea what this is. I love it. It’s going over the anvil.”`, `“Bit of a flaw in the choice, Sovereign. Flaws make the best stories.”`, `“Hm! Not my alloy. I’ll melt it into something. Joking. Mostly.”`],
  },
  tieshan: {
    loved: [`“Good. Some goes in tonight’s pot.”`, `*A slow nod.* “You remembered. I’ll cook.”`, `“That’s a good one. Sit. Eat first.”`],
    liked: [`“Useful. Thank you.”`, `“It’ll keep in the stores.”`, `“Good. Have some stew.”`],
    neutral: [`“Hm. Don’t know it. Can it go in the pot?”`, `“Thank you.” *That is all he says.*`, `“Not for eating. Pity.”`],
  },
  fengling: {
    loved: [
      `“Ha! Now THAT is how you court a war-queen! Pour two cups!”`,
      `“You’ve scouted me well, villain. Better than my own spies.”`,
      { t: `“Drums tonight, villain. My tent. Bring nothing; you’ve brought enough.”`, after: 4 },
    ],
    liked: [`“Good haul! I’ll split it with the banners. Or not.”`, `“Ha! Not bad, villain. Not bad at all.”`, `“Practical. I like practical. I like you slightly more.”`],
    neutral: [`“What in the Wastes is this? Ha! It’s going in the tent.”`, `“Not my sort of spoils, villain. I’ll take it anyway. I take everything.”`, `“Hm! Odd tribute. Is it a trap? It’s a trap. I like traps.”`],
  },
  meiying: {
    loved: [
      `“Oh, little villain, nine hundred years and you still found something I didn’t already have~”`,
      `“You’ve been watching me. Good. Keep watching.”`,
      { t: `“Shall I thank you with this face, or the real one? You choose. Tonight.”`, after: 4 },
    ],
    liked: [`“How sweet, darling liar. I’ll steal it from myself later.”`, `“Pretty. Almost as pretty as me. Almost.”`, `“Mm~ a fair offering. The fox is placated.”`],
    neutral: [
      `“What a peculiar trinket, darling. It joins the hoard of peculiar trinkets.”`,
      `“I’ve seen better. I’ve stolen better. But you gave it, and that part is new.”`,
      `“A little dull, little villain. I’ll glamour it into something interesting.”`,
    ],
  },
  shuyao: {
    loved: [
      `“If it please you, this one will keep it in the lantern hall, where nothing fades.”`,
      `“Four centuries, and this is the first gift chosen for this one, not for the bride.”`,
      { t: `“This one would like you to stay until the lantern burns low. If it please you.”`, after: 4 },
    ],
    liked: [`“Thank you. This one is grateful.”`, `“It is kind. This one will keep it near.”`, `“If it please you, this one will use it well.”`],
    neutral: [`“This one does not know its use. This one will learn.”`, `“A curious gift. This one thanks you for the thought.”`, `“Ghosts have little need of things. This one will keep it anyway.”`],
  },
  yanluo: {
    loved: [
      `“Entered in the ledger, in the column of rare things. That column is short.”`,
      `“I have been given many things. Bribes, mostly. This is a gift. The difference is noted.”`,
      `“Sentence: gratitude. To be served immediately.”`,
    ],
    liked: [`“Acceptable evidence of goodwill. Noted.”`, `“Thank you. It will be recorded.”`, `“A fair offering. The court is satisfied.”`],
    neutral: [`“Evidence inconclusive. I’ll keep it on file.”`, `“I don’t know what this is. I will not pretend to.”`, `“Odd. Not a crime, though. Accepted.”`],
  },
  yemo: {
    loved: [
      `“Twelve centuries of tribute, and I find I want this one. How inconvenient.”`,
      `“You know what I like. That is either flattery or a threat. I shall enjoy both.”`,
      { t: `“Dismiss the court, villain. I want to thank you without witnesses.”`, after: 4 },
    ],
    liked: [`“We are mildly delighted. I am rather more than mildly.”`, `“A thoughtful tribute. We accept.”`, `“Pleasant. Pleasant is rare in the Abyss.”`],
    neutral: [`“We are... intrigued. That is not the same as pleased.”`, `“An odd tribute. Our ministers have brought worse. We kept the ministers. Mostly.”`, `“Thrones are only chairs, and gifts are only things. This is a thing. I’ll keep it.”`],
  },
  shenyi: {
    loved: [
      `“By the Pavilion’s rites this one should decline. This one does not wish to. Thank you.”`,
      `“This is... exactly right. This one is mortified by how happy that makes her.”`,
      { t: `“This one requests that you stay. Not by any rite. Because she wants you to.”`, after: 4 },
    ],
    liked: [`“This one is grateful. It is well chosen.”`, `“Thank you, Sect Master. This one will use it with care.”`, `“A proper gift, properly given. This one approves.”`],
    neutral: [`“This one does not know its purpose. This one will find out.”`, `“By the rites, a gift is honoured whatever it is. This one honours it.”`, `“Thank you. It is unusual. This one finds she likes unusual.”`],
  },
  qingmo: {
    loved: [
      `“The record suggests you have been studying me. The record is flattered.”`,
      `“I shall enter this in the annals. The private annals. Very private.”`,
      { t: `“Footnote: unrecorded. Tonight, also unrecorded.”`, after: 4 },
    ],
    liked: [`“A well-sourced gift. Approved.”`, `“The record suggests good taste. I concur.”`, `“Thank you. I shall cite it.”`],
    neutral: [`“Strictly speaking, I am not sure what this is. I shall research it.”`, `“Provenance unclear. Accepted pending review.”`, `“An odd primary source. I shall keep it.”`],
  },
  lingxiao: {
    loved: [`“Report: the gift is exactly right. Gratitude: considerable.”`, `“I am not given to sentiment. This comes close.”`, `“Thank you, Sect Master. I will remember it.”`],
    liked: [`“Useful. Noted.”`, `“Thank you. It will serve.”`, `“A sound gift. Well chosen.”`],
    neutral: [`“Purpose unclear. I will determine it.”`, `“Not standard issue. Accepted.”`, `“Thank you. I will find it a post.”`],
  },
  moqing: {
    loved: [
      `“The stars said nothing about this, young master. I like it best when they’re wrong.”`,
      `“A gift for the season. How did you know the season?”`,
      `“I have read a great many skies. This is kinder than most of them.”`,
    ],
    liked: [`“Thank you, young master. A good omen.”`, `“Pleasant. The kind of gift a spring brings.”`, `“It was written that I would like it. Was.”`],
    neutral: [`“Hm. I can’t read this one. How refreshing.”`, `“An odd star in the sky, young master. I’ll keep watching it.”`, `“Thank you. The unforeseen is a pleasure at my age.”`],
  },
  huaqing: {
    loved: [
      `“I shall put this on my desk, where I can see it during audiences. That is a compliment.”`,
      `“The court will ask who sent it. I will not tell them.”`,
      { t: `“Sit down. Stay longer than protocol allows.”`, after: 4 },
    ],
    liked: [`“Well chosen. Sit.”`, `“Thank you. I shall use it.”`, `“Acceptable. I have dismissed ministers for less.”`],
    neutral: [`“I do not know what this is. I shall have someone find out.”`, `“An interesting choice. Interesting is rarer than good.”`, `“Three thousand years of gifts, and this is a new one. That counts for something.”`],
  },
  xinglan: {
    loved: [
      `“I read ahead and still didn’t see this. Don’t look so pleased.” *She is pleased.* “Thank you.”`,
      `“Good. Unscripted. I like unscripted.”`,
      { t: `“Tonight’s page is blank. Fill it with me.”`, after: 4 },
    ],
    liked: [`“Fine choice. A decent paragraph.”`, `“Thank you. It goes in the margin.”`, `“I knew you’d bring this. I like it anyway.”`],
    neutral: [`“I saw this coming. I still don’t know what it’s for.”`, `“A strange footnote. I’ll keep it.”`, `“Not in any draft I’ve read. That’s something.”`],
  },
  chiyue: {
    loved: [
      `“Thirty thousand years, and you found something I still want. Pull up a cushion, boy.”`,
      `“Mm. Delightful. I’d tear a small hole in the sky for you. A small one.”`,
      { t: `“Stay the night, boy. The world can end in the morning; it has before.”`, after: 4 },
    ],
    liked: [`“Pleasant. The last man who brought me one of these was an Immortal Monarch. You’re better company.”`, `“Nice, boy. I’ll keep it till the next apocalypse.”`, `“Hm. Not bad at all.”`],
    neutral: [`“Three Immortal Monarchs outlived, and never one of these. Congratulations.”`, `“Odd. I like odd. I’ve had thirty thousand years of normal.”`, `“Thank you, boy. I’ll find it a use. Or a grave.”`],
  },
};

/** Each companion's register, for the shared pool she falls back on now and then. */
const REGISTER: Record<string, Register> = {
  huaqian: "terse", yingxue: "terse", ruoxi: "terse", duguxue: "terse", qinshuang: "terse",
  baizhan: "terse", tieshan: "terse", yanfeiyan: "terse", lingxiao: "terse",
  qingxue: "formal", lengshuang: "formal", shenyi: "formal", huaqing: "formal", fengzhi: "formal", shuyao: "formal",
  qingmo: "formal", xinglan: "formal", xiuyin: "formal", yunxi: "formal", xiewuyou: "formal", yanluo: "formal",
  guwen: "formal", moqing: "formal",
  waner: "playful", meiying: "playful", chilian: "playful", liuqing: "playful", mingyue: "playful", shenlian: "playful",
  sutang: "playful", chiyue: "playful", yemo: "playful", qingcheng: "playful", zhaolinyu: "playful", fengling: "playful",
  yanming: "playful",
  linyue: "warm", yaoling: "warm", xuanji: "warm",
  luchen: "hearty", hanfeng: "hearty",
};

// ------------------------------------------------------------------------------------------------ the shared pools

/** What she says, by register and taste (women). */
const SPOKEN: Record<Exclude<Register, "hearty">, Record<Taste, string[]>> = {
  terse: {
    loved: [`“Right one.”`, `“Keeping it. Don’t ask where.”`, `“You looked. Not guessed. Looked.” *A nod.* “Fine.”`],
    liked: [`“Useful.”`, `“Fine. Thank you.”`, `“It’ll do. Better than do.”`],
    neutral: [`“Odd.”`, `“Not mine. Kept anyway.”`, `“Hm. Something will need it.”`],
  },
  formal: {
    loved: [`“This is exactly right. I am grateful.”`, `“You chose with uncommon care. I noticed.”`, `“I will keep this close. That is not said lightly.”`, `“You could not have known. And yet.”`],
    liked: [`“A considered gift. Thank you.”`, `“Well chosen. I shall use it.”`, `“Acceptable. More than acceptable.”`],
    neutral: [`“An unusual choice. It is accepted.”`, `“I do not know its purpose. I will learn it.”`, `“Thank you. The thought is what I shall keep.”`],
  },
  playful: {
    loved: [`“You remembered. How dangerous of you.”`, `“My favourite. You’re spoiling me, and I refuse to make you stop.”`, `“Careful. Keep this up and I’ll have to thank you properly.”`],
    liked: [`“Pretty. Almost as pretty as the giver.”`, `“You’re getting good at this. Should I be worried?”`, `“Mm. A {short}. I can think of three uses already, and only one is proper.”`],
    neutral: [`“How curious. I’ll keep it for the story.”`, `“Not quite my taste. You are, though.”`, `“An odd little thing. I’ll make it interesting.”`],
  },
  warm: {
    loved: [`“You remembered! It’s going where I can see it every day.”`, `“Oh... this is perfect. Thank you. Truly.”`, `“Nearly as good as {fav}. Nearly.”`],
    liked: [`“That’s lovely. I’ll think of you when I use it.”`, `“Thank you! Just what I needed today.”`, `“You’re sweet. Sweeter than this, even.”`],
    neutral: [`“I’m not sure what it’s for, but I love that you thought of me.”`, `“A {short}! I’ll ask the old herb books what it’s good for.”`, `“I’ll find it a good home.”`],
  },
};

/** His words (sworn brothers), by register and taste. */
const SPOKEN_MALE: Record<"terse" | "formal" | "hearty", Record<Taste, string[]>> = {
  terse: {
    loved: [`“Good. Right one.”`, `“Didn’t expect that. Thank you.”`, `“That’s a good one. I’ll carry it.”`],
    liked: [`“Useful. Thanks.”`, `“It’ll serve.”`, `“Good.”`],
    neutral: [`“Not sure what it’s for. I’ll keep it.”`, `“Thanks.”`, `“Odd. The road’ll find it a use.”`],
  },
  formal: {
    loved: [`“A gift well chosen. I am in your debt.”`, `“You read my tastes better than I do. I am grateful.”`, `“Exquisite. I shall not forget it.”`],
    liked: [`“Thoughtful. Thank you.”`, `“A sound choice. It will be put to use.”`, `“My thanks. It is well chosen.”`],
    neutral: [`“An unexpected gift. I shall study it.”`, `“Not my usual, but I am grateful for the thought.”`, `“I shall find its place.”`],
  },
  hearty: {
    loved: [`“Now this is a gift! I owe you a drink. Several.”`, `“Ha! You know me too well.”`, `“A {short}! I’ll be insufferable about this all week.”`],
    liked: [`“Good stuff! I’ll put it to work.”`, `“Practical. I like that.”`, `“Thanks! That’ll come in handy.”`],
    neutral: [`“Not my usual, but I won’t say no.”`, `“Huh! I’ll work out what it’s for. Probably.”`, `“Thanks all the same!”`],
  },
};

/** Her unspoken thought, by register and taste (every gift draws one, so each cell holds several). */
const THOUGHTS: Record<Register, Record<Taste, string[]>> = {
  terse: {
    loved: [`Right gift. Right man. Dangerous.`, `He got it right. I won’t forget that.`, `{short}. He didn’t ask. He knew.`, `Kept the {short} in my sleeve all day. Checked it was there. Twice.`, `Nobody gives presents to a blade. He did.`],
    liked: [`He pays attention. I noticed.`, `Small thing. Kept it anyway. Don’t think about why.`, `Checked it for a hook. No hook. Just a gift. Strange.`, `{short}. He’s seen what I use. When did he look?`],
    neutral: [`Wrong gift, right thought. Fine.`, `He doesn’t know me yet. He’s learning faster than most.`, `No idea what the {short} is for. Won’t ask. Will find out.`],
  },
  formal: {
    loved: [`He knew. I did not tell him, and he knew.`, `Every time he gets it right, it is harder to pretend I am not keeping count.`, `I shall put the {short} where I see it at dawn. That is the whole of my ceremony.`, `In my house a gift was weighed before it was thanked. I did not weigh this one.`],
    liked: [`His care is steady. I am beginning to rely on it.`, `Where I was raised, gifts were moves in a game. This one is only a gift. I keep checking.`, `I keep a record of small kindnesses. For years it was very short. It is getting longer.`],
    neutral: [`An odd choice, but he chose it for me, which is not nothing.`, `I do not understand the {short}. I understand the hand that held it out.`, `Somewhere a scholar could tell me what the {short} is for. I find I would rather ask him.`],
  },
  playful: {
    loved: [`He remembers everything I like. I’m going to be impossible about this.`, `I will not smile. I will not smile. ...I smiled.`, `I’ll pretend to forget who gave me the {short}. For about an hour.`, `If he keeps choosing this well I’ll have to stop calling it luck.`],
    liked: [`He’s sweet. Dangerous, but sweet.`, `Not my favourite. Close. He’s getting warmer, and he knows it.`, `Nearly perfect. I’ll tell him it was perfect and let him be smug all evening.`],
    neutral: [`It’s not the gift. It’s that he thought of me at all.`, `A {short}. I’ll turn it into a story he regrets.`, `Wrong flower, right man. I can work with that.`],
  },
  warm: {
    loved: [`I want to tell everyone. I won’t. I’ll just smile until they ask.`, `He listens. Not many people do.`, `I’ll write today down: the day, the {short}, and his face when he held it out.`, `The {short} is going where I see it first thing, so the morning starts with him.`],
    liked: [`His kindness is so steady I keep forgetting to be surprised by it.`, `I’ll use the {short} tomorrow and think of the hand it came from.`, `Mother used to say people hide how much they care in the little things. He hides it badly.`],
    neutral: [`Even a small thing from him warms the day.`, `I don’t know what the {short} is for. I’ll ask the books. Then I’ll ask him.`, `It’s a strange gift, and I like that he wasn’t afraid to give me a strange gift.`],
  },
  hearty: {
    loved: [`Following him makes every fight worth it.`, `A {short}! The training yard will be sick with envy.`, `Saving the {short} for the night before a hard fight. For luck. He doesn’t need to know it’s for luck.`],
    liked: [`He looks after his people. That’s why we’d follow him anywhere.`, `Practical. A man who gives practical gifts means to keep you alive.`, `He gives like a good quartermaster: what you’ll need before you know you need it.`],
    neutral: [`Odd gift. Still, he thought of me. That counts.`, `No idea what a {short} is for. I’ll find out by using it wrong.`, `Going on the shelf with the strange things. It’s a good shelf. Best things I own are on it.`],
  },
};
const THOUGHTS_MALE: Record<"terse" | "formal" | "hearty", Record<Taste, string[]>> = {
  terse: {
    loved: [`He looks after his own. That’s why we follow.`, `Right one. Won’t forget it.`, `In the ranks we traded tobacco and called it friendship. This is better than tobacco.`],
    liked: [`Good man. Good gift.`, `He noticed what I use. Most don’t look.`, `He watches what I carry. I’ll carry this.`],
    neutral: [`Odd gift. Still, he thought of me.`, `Don’t know what it’s for. Know who it’s from. Enough.`, `Goes in the kit. Kit is where I keep what matters.`],
  },
  formal: {
    loved: [`A lord who knows his people’s tastes knows their hearts. I am known.`, `I have served men who gave gold to be thanked. He gave a {short} and did not wait to be.`, `My old masters gave rewards. He gives gifts. I had forgotten there was a difference.`],
    liked: [`He looks after his people. That is rarer than power.`, `Well chosen. I shall note it, as I note everything worth keeping.`, `A sensible gift. I have known emperors who could not manage one.`],
    neutral: [`An odd choice. The thought behind it is not.`, `I shall find the {short} a purpose. He found one for me.`, `I cannot place the {short}. I can place the courtesy, and that is enough.`],
  },
  hearty: THOUGHTS.hearty,
};

/** A well-mixed index, so neighbouring days and gifts don't land on the same line. */
const mix = (n: number, salt: number) => {
  let h = (n * 2654435761 + salt * 40503) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
};
const pick = <T,>(xs: T[], n: number, salt: number): T => xs[mix(n, salt) % xs.length];

/** Her own lines for this taste that her bond allows now. */
export function ownGiftLines(id: string, taste: Taste, milestones: number): string[] {
  return (OWN[id]?.[taste] ?? []).flatMap((l) => (typeof l === "string" ? [l] : milestones >= l.after ? [l.t] : []));
}

/** Her register; a companion with none falls back on her pace. */
function registerOf(id: string | undefined, male: boolean, pace: Pace): Register {
  const r = id ? REGISTER[id] : undefined;
  if (r) return r;
  if (male) return "hearty";
  return pace === "slow" ? "formal" : "warm";
}

/** A reply composed from the gift, her own words (most of the time) or her register's, varied by `seed`. */
export function composeGiftReply(
  opts: {
    name: string;
    male: boolean;
    pace: Pace;
    taste: Taste;
    gift: TailoredGiftKey;
    giftName: string;
    short: string;
    fav?: string;
    /** Her id: her own lines and her register. */
    id?: string;
    /** Her bond scenes done (for the lines that wait for her first kiss or night). */
    milestones?: number;
  },
  seed: number
): { text: string; thought: string } {
  const her = opts.male ? "his" : "her";
  const she = opts.male ? "he" : "she";
  const fill = (s: string) =>
    s
      .replace(/\{name\}/g, opts.name)
      .replace(/\{gift\}/g, opts.giftName)
      .replace(/\{short\}/g, opts.short)
      .replace(/\{her\}/g, her)
      .replace(/\{him\}/g, opts.male ? "him" : "her")
      .replace(/\{She\}/g, she.charAt(0).toUpperCase() + she.slice(1))
      .replace(/\{she\}/g, she)
      .replace(/\{fav\}/g, opts.fav ? opts.fav.charAt(0).toLowerCase() + opts.fav.slice(1) : "the things I love");
  const reg = registerOf(opts.id, opts.male, opts.pace);
  // A sworn brother doesn't tuck flowers behind his ear.
  const actions = (GIFT_ACTIONS[opts.gift] ?? [`*{name} accepts the {gift}.*`]).filter((a) => !(opts.male && /behind \{her\} ear/.test(a)));
  const action = fill(pick(actions.length ? actions : [`*{name} accepts the {gift} with a nod.*`], seed, 1));
  // Her own words first; the shared pool of her register only now and then (one time in six).
  const own = opts.id ? ownGiftLines(opts.id, opts.taste, opts.milestones ?? 0) : [];
  let spoken: string;
  if (own.length && mix(seed, 4) % 6 !== 0) {
    // Her own lines speak of the Sovereign by his name variables, so they are filled with his name, not hers.
    spoken = personalize(pick(own, seed, 2).replace(/\{short\}/g, opts.short).replace(/\{gift\}/g, opts.giftName));
  } else {
    const pool = opts.male
      ? SPOKEN_MALE[reg === "terse" || reg === "formal" ? reg : "hearty"][opts.taste]
      : SPOKEN[reg === "hearty" ? "warm" : reg][opts.taste].filter((l) => opts.fav || !l.includes("{fav}"));
    spoken = fill(pick(pool, seed, 2));
  }
  const thoughts = opts.male ? THOUGHTS_MALE[reg === "terse" || reg === "formal" ? reg : "hearty"] : THOUGHTS[reg];
  const thought = fill(pick(thoughts[opts.taste], seed, 3));
  return { text: `${action} ${spoken}`, thought };
}
