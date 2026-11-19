// "Life together" conversations, part H (after the final bond scene / wedding). See docs/COMPANION_FRAMEWORK.md §10,
// docs/STORY_BIBLE.md, src/data/companions/packC.ts, talksC.ts (tier 1) and src/data/domains/courtsB.ts.
//
// Ten more talks each for Mo Qing (sworn brother), Empress Hua Qing, Saintess Xing Lan and Matriarch Chi Yue. They
// unlock after the fifth milestone (a wedded domain maiden counts as five), play in order, and rest 24–72 real hours
// between each other. Women: life as the Sovereign's Dao Partner. Mo Qing: sworn-brother life, never romance.
// Option ids are generated as `${talkId}_${stage}${a|b|c|d}`. New flags are prefixed `${id}_life_` and are checked
// by later life talks. The three domain sovereigns use `recruited: false` so their talks play whether she keeps her
// court or comes home to Cloudpeak; the text works either way.
import type { CompanionTalk, TalkStage } from "../../types/companionStory";
import type { DialogueOption, DialogueRequirement } from "../../types/game";

type Tone = DialogueOption["tone"];
type Deltas = NonNullable<DialogueOption["deltas"]>;
interface OptExtra {
  req?: DialogueRequirement;
  setFlag?: string;
  /** Cut away at the explicit moment. */
  fade?: boolean;
}
/** [tone, label, prompt, localReply, localThought, deltas, extra?] */
type Opt = [Tone, string, string, string, string, Deltas, OptExtra?];
/** [narrative, ...options] */
type StageDef = [string, ...Opt[]];

function talk(
  id: string,
  title: string,
  unlock: CompanionTalk["unlock"],
  conclusion: string,
  stages: [StageDef, StageDef, StageDef]
): CompanionTalk {
  const built = stages.map(([narrative, ...opts], si): TalkStage => ({
    narrative,
    options: opts.map(([tone, label, prompt, localReply, localThought, deltas, extra], oi): DialogueOption => ({
      id: `${id}_${si + 1}${"abcdef"[oi]}`,
      tone,
      label,
      prompt,
      localReply,
      localThought,
      deltas,
      ...(extra?.req ? { req: extra.req } : {}),
      ...(extra?.setFlag ? { setFlag: extra.setFlag } : {}),
      ...(extra?.fade ? { isFadeToBlack: true } : {}),
    })),
  }));
  return { id, title, kind: "life", unlock, conclusion, stages: [built[0], built[1], built[2]] };
}

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  // ===================================================================================
  // MO QING · Sworn Brother — the last keeper of a finished line; serene, wry, mischievous, learning to want things
  // New flags: moqing_life_new_line / moqing_life_idle (what he does now), moqing_life_pavilion_stars (the friends he
  // charted), moqing_life_xue_pupil (Dugu Xue's lessons), moqing_life_three_cups (tea with Xing Lan),
  // moqing_life_stood_trial / moqing_life_refused_trial (the astrologers' summons), moqing_life_no_secrets /
  // moqing_life_keeps_counsel (the line he hid), moqing_life_line_named (his new line).
  // ===================================================================================
  moqing: [
    talk(
      "moqing_life01",
      "Unemployed Under Heaven",
      { minMilestones: 5, restHours: 24 },
      "The last keeper of the founder's name has decided what to do with the rest of his life. The second cushion on the ridge is staying where it is.",
      [
        [
          `*Dawn, which Mo Qing has not willingly witnessed in seven hundred years. You find him in the Spirit Kitchen holding a ladle the way a man holds an unfamiliar star chart, while Tie Shan watches from the doorway with deep suspicion.* "Brother. Good morning. I'm told this is when breakfast happens." *He peers into the pot.* "My line ended the night I gave your name back. I find I have no idea what to do with my hands."`,
          ["charm", `Stir. Clockwise. Tie Shan is judging you.`, `Stir it. Clockwise. Tie Shan is judging you, brother.`, `*He stirs, counter-clockwise, with immense dignity. Tie Shan makes a sound like a small landslide.* "I read the heavens for five centuries," Mo Qing says serenely. "The heavens never had opinions about porridge."`, `A cook's disapproval. The first master of my line was a cook. Old Fang would be laughing at me.`, { affection: 3 }],
          ["noble", `Sit. Let me pour for you, for once.`, `Sit down. Let me pour for you, for once.`, `*He sits, slowly, and watches you pour, elder first, the founder's manners.* "Ten thousand years of disciples poured tea for the memory of you." *His voice catches on the steam.* "Nobody ever told us the memory would pour back."`, `He poured for me. I'll pretend the steam is why my eyes are wet.`, { trust: 2, affection: 2 }],
          ["villain", `Idle hands are a gift. Spend them on mischief.`, `Idle hands are a gift, brother. Spend them on mischief.`, `*His fingers find the table's edge and begin a quick, delighted rhythm.* "Mischief." *He sets the ladle down.* "I bent one prophecy in seven centuries, and I enjoyed it more than the five hundred straight ones." *He turns his head toward you.* "Is that a confession or a career?"`, `He'd make a rogue of me. At seven hundred. I'm not opposed.`, { awe: 2, affection: 1 }],
          ["intimate", `You're seeing a morning. How is it?`, `You're seeing a morning with your own eyes. How is it?`, `*He looks out of the kitchen window at the sun on the ridge, eyes watering, and not from the steam.* "Very bright. Very badly organised." *He smiles.* "Seven hundred years of night sky. I'd forgotten the day has colours that don't mean anything at all."`, `Colours that mean nothing. The most beautiful thing I've seen in two hundred years.`, { affection: 3, trust: 1 }, { req: { flag: "moqing_sees_again" } }],
        ],
        [
          `*Porridge, of a kind, has been eaten. He turns his cup between his fingers.* "Every master of my line spent his life teaching one pupil one thing: a surname, mouth to ear, never written. Then he died content." *His tapping slows to an uneasy beat.* "I've given the name back. I'm still alive. I'm not content, brother. I'm unemployed."`,
          ["charm", `Welcome to retirement. It's awful. You'll love it.`, `Welcome to retirement. It's dreadful. You'll love it.`, `*He laughs into his cup.* "Dreadful." *He considers.* "Xie Wuyou retired once. He lasted nine days and then started a conspiracy." *A wry tilt of the head.* "I may last eight."`, `Eight days, then mischief. He's already counting on it. So am I.`, { affection: 3 }],
          ["noble", `Your line kept faith. Now keep something for yourself.`, `Your line kept faith for ten thousand years. Now keep something for yourself.`, `*He's quiet a long while.* "For myself." *He says it like a word in the old Cloudpeak dialect, half remembered.* "I'll need practice, brother. I've only ever kept things for other people."`, `Something for myself. I don't even know what I'd choose. How strange, to get to choose.`, { trust: 3 }],
          ["villain", `Then serve me openly. As my tactician.`, `Then serve me openly this time, as my tactician, not my memory's.`, `*His head tilts.* "Astrolabe Tactician to the Sovereign. With a seal and everything." *His rhythm quickens, pleased.* "My line served a memory. Serving the living man is far more dangerous." *A small bow.* "Accepted."`, `A memory never asked anything hard of me. He will. Good.`, { awe: 2, trust: 1 }],
        ],
        [
          `*At dusk he walks you up to the star-platform. The two cushions are still there, the second one worn now from your visits.* "Brother. A question for my next seven hundred years." *He rests a hand on the empty cushion.* "Do I teach someone again? Or do I, for the first time in my life, simply sit?"`,
          ["noble", `Teach. Start a line that writes things down.`, `Teach. Start a new line, one that writes things down.`, `*His face goes very still, then very bright.* "Writes things down." *He laughs.* "Every master of my line just fainted in the afterlife." *He taps out the rhythm of the old Cloudpeak song.* "A line with no secrets. Yes. Find me someone stubborn."`, `A line that writes. Ink instead of whispers. The first new thing in ten thousand years.`, { trust: 3, affection: 2 }, { setFlag: "moqing_life_new_line" }],
          ["intimate", `Sit. With me. Let the stars do the work.`, `Sit. With me. Let the stars do the work for once.`, `*He lowers himself onto his cushion, and you sit on yours, and for an hour neither of you says anything at all.* *At the end of it he says,* "That was the first hour in seven centuries in which I wasn't waiting for something."`, `An hour of nothing. With him. I'd trade every prophecy I ever gave for another.`, { affection: 3, trust: 2 }, { setFlag: "moqing_life_idle" }],
          ["charm", `Sit until someone pesters you into teaching.`, `Sit, until someone pesters you into teaching again.`, `*He laughs.* "Until I'm pestered." *He settles back.* "That's how I came to teach Xing Lan. She was six and refused to leave the observatory." *Fondly:* "Very well. I'll sit, and wait to be annoyed."`, `Sit until pestered. He knows me. Someone always pesters.`, { affection: 3 }, { setFlag: "moqing_life_idle" }],
        ],
      ]
    ),
    talk(
      "moqing_life02",
      "A Third Cushion",
      { afterTalk: "moqing_life01", restHours: 24 },
      "Three old men played blind Go until dawn, and all of them cheated. The oracle has started charting things the stars never bothered with.",
      [
        [
          `*The pavilion at the hour of the rat. Mo Qing and Xie Wuyou sit over a Go board with no stones on it, and a third cushion has been laid out, very pointedly, for Ling Xiao, who stands at the pavilion's edge in his marshal's coat with his arms folded.* "He won't sit," Mo Qing says pleasantly. "I predicted his defection forty years early. He's decided I'll predict his moves." *He turns toward you.* "Brother. Persuade him."`,
          ["charm", `He can't foresee Go, Marshal. I've seen him lose.`, `He can't foresee Go, Marshal. I've watched him lose.`, `*Ling Xiao's eyebrow rises.* "You've seen him lose?" *Xie Wuyou fans himself grandly.* "Eleven cheats caught in one game. The oracle was humiliated." *Ling Xiao sits, slowly, like a man stepping onto ice he's been told is safe.*`, `My humiliation, used as a recruitment pamphlet. Brother has no shame. I'm proud.`, { affection: 3 }],
          ["noble", `He told you the truth early. Sit with a friend.`, `He told you the truth forty years early, Ling Xiao. Sit with a friend.`, `*Ling Xiao looks at Mo Qing a long time.* "He told me. I laughed." *He sits.* "I don't laugh now." *Mo Qing pours his tea first, elder or not, and Ling Xiao notices, and says nothing, and drinks.*`, `A friend. He used the word for me, in front of Ling Xiao. Neither of us corrected him.`, { trust: 3 }],
          ["villain", `Sit, Marshal. That's an order.`, `Sit, Marshal. That's an order.`, `*Ling Xiao's jaw tightens, and he sits.* *Mo Qing murmurs,* "That was cheating, brother." *You remind him that everyone cheats.* *Xie Wuyou laughs so hard he drops his fan.*`, `Ordered to Go. The marshal will sulk for a week. He'll also come back tomorrow.`, { awe: 2, affection: 1 }],
        ],
        [
          `*Three moves in, Ling Xiao calls a position that doesn't exist, Xie Wuyou accuses him of conjuring a stone, and Mo Qing begins to laugh and has to explain himself.* "Forty years ago I saw him defect. I didn't see this." *He gestures at the table, the three of them, the night.* "That I'd have friends at the end of it. The stars don't chart friends, brother. They're too small."`,
          ["intimate", `They're not small. They're the whole sky.`, `They're not small, brother. For most people they're the whole sky.`, `*He's quiet.* "Spoken like the founder." *He turns his cup.* "My line said you counted your outer disciples by name every winter, all six hundred." *A soft rhythm.* "I thought that was a fond exaggeration. I'm beginning to think it was an understatement."`, `The whole sky. He means it. He always means it. That's the trouble with him.`, { affection: 3, trust: 1 }],
          ["charm", `Wuyou's moving your stones while you talk.`, `Wuyou is moving your stones while you're being sentimental.`, `*Xie Wuyou's fan freezes in mid-air.* *Mo Qing, without turning:* "Four-sixteen, Wuyou. Put it back." *A pause.* "And the one on nine-three." *Another pause.* "And the one in your sleeve."`, `Three cheats at once. Wuyou's improving. So am I.`, { affection: 3 }],
          ["noble", `Chart them anyway. Someone should.`, `Then chart them anyway. Someone should.`, `*He takes a brush from his sleeve and, in the margin of an old star chart, draws three small stars close together, and a fourth a little apart.* "There. The Pavilion." *He taps the fourth.* "That one is you, brother, pretending to referee."`, `My first chart of something that wasn't destined. Four stars and a Go board. It's my best work.`, { trust: 2, affection: 2 }, { setFlag: "moqing_life_pavilion_stars" }],
        ],
        [
          `*Near dawn, Ling Xiao and Xie Wuyou are arguing over the score. Mo Qing leans toward you.* "Ling Xiao asked me, very quietly, what I see for him now." *A slow rhythm.* "I see nothing. He's off the page, like you. What should I tell him?"`,
          ["noble", `The truth. He's free, and you can't see him.`, `The truth. He's free, and even you can't see him.`, `*Mo Qing tells him.* *Ling Xiao goes very still, then lets out a breath he seems to have held for forty years.* "Good," he says. "That's the first prophecy of yours I've liked."`, `Off the page. I told him and he smiled. Prophecy's a much nicer job when the answer is "nothing".`, { trust: 3 }],
          ["charm", `Tell him he'll lose at Go for a thousand years.`, `Tell him he'll lose at Go for the next thousand years.`, `*Mo Qing delivers it in his full oracle voice, hands raised.* *Ling Xiao throws a cushion at him. It misses by a precise inch.* "Twenty-five," says Mo Qing. "Oh, no. That's Dugu Xue's count."`, `The marshal threw a cushion at an oracle. The Starfall Court would faint. I'm delighted.`, { affection: 3 }],
          ["villain", `Tell him a lie that makes him brave.`, `Tell him something useful. A lie that makes him braver.`, `*Mo Qing considers, then turns to the marshal, grave.* "Your last battle will be won on your left flank." *Ling Xiao goes pale, then fierce.* *Later, to you, softly:* "Is it a lie, brother, if he makes it true?"`, `A false prophecy, for a friend's courage. My line would disapprove. I've stopped asking them.`, { awe: 2, affection: 1 }],
        ],
      ]
    ),
    talk(
      "moqing_life03",
      "The Twenty-Fourth Attempt",
      { afterTalk: "moqing_life02", restHours: 36 },
      "Dugu Xue has stopped trying to cut the oracle's blindfold and started wearing one. The Arena has never been quieter, or more dangerous.",
      [
        [
          `*A practice sword whistles past Mo Qing's ear on the Arena steps. He tilts his head one inch.* "Twenty-four." *Dugu Xue stalks out from behind a pillar, scowling. The black silk is tied loosely at his brow today, where he wears it now on bright days, more habit than need.* "Stand still, old man," she snarls. "Just once."`,
          ["charm", `Try his teapot, Xue. It's older and slower.`, `Try his teapot, Xue. It's older and slower than he is.`, `*She actually considers the teapot.* *Mo Qing gathers it into his sleeve with great speed.* "Brother. That pot is older than your sect's current incarnation." *Dugu Xue grins for the first time all day.*`, `He defended me by endangering my teapot. A tactician to the bone.`, { affection: 3 }],
          ["noble", `Why do you want it so badly, Xue?`, `Why do you want that silk so badly, Xue?`, `*She frowns, honestly.* "Because he never looks and never misses." *She points the sword at the blindfold.* "I want to know what's under it. What he's hiding." *Mo Qing goes quiet.* "An old man's eyes, child. Nothing worth a sword."`, `She thinks I'm hiding something. I was, for two hundred years. She has better instincts than she knows.`, { trust: 2, affection: 1 }],
          ["villain", `Twenty-four failures. Want me to hold him?`, `Twenty-four failures, Xue. Want me to hold him still?`, `*Her grin goes wolfish.* *Mo Qing raises a hand.* "Brother! Ten thousand years of disciples, and this is how the founder treats the last one?" *He sounds absolutely delighted.*`, `Betrayal, from my own sworn brother. I've never felt so included.`, { awe: 1, affection: 2 }],
        ],
        [
          `*She drops onto the step, sword across her knees, sulking.* "In the Tomb they blindfolded us for the dark trials. I hated it. Fought like a drowning cat." *She glares at him.* "He wears it like a hat." *Mo Qing turns toward her.* "Would you like to learn? To fight without looking?" *Dugu Xue stares. To you, low:* "Is he serious?"`,
          ["noble", `He's serious. He's never offered that before.`, `He's serious, Xue. He's never offered that to anyone.`, `*She looks from you to him and back.* "Never?" *Mo Qing:* "I taught one girl to read the sky. That was my whole teaching career." *Dugu Xue sticks out her hand, sword-calloused.* "Fine. Teach. If you're boring, I'll cut you."`, `A second pupil. A sword-maniac who wants my blindfold. My line would never have approved. My line is finished.`, { trust: 2, affection: 2 }],
          ["charm", `He'll cheat. He cheats at everything.`, `He'll cheat, Xue. He cheats at everything, including Go with no stones.`, `*Mo Qing looks wounded.* "I've been caught exactly once." *Dugu Xue snorts.* "Good. I cheat too." *She thinks about it.* "Fine. Teach me to cheat blind."`, `"Teach me to cheat blind." Seven centuries, and I've never been asked a better question.`, { affection: 3 }],
          ["villain", `Learn it, then take the silk with his own lesson.`, `Learn it, Xue. Then take the silk off him with his own lesson.`, `*Her grin is all teeth.* *Mo Qing nods gravely.* "That is the traditional way for a pupil to repay a teacher." *He taps a pleased rhythm on the step.* "We'll begin tomorrow. Bring a blindfold. Not mine."`, `He armed her against me. Of course he did. It's the only way she'll learn properly.`, { awe: 2 }],
        ],
        [
          `*A week later. Dugu Xue stands on the Arena sand in Mo Qing's spare black silk, blind, sword raised, and Mo Qing walks a slow circle around her, tapping his rhythm on a borrowed staff.* *She cuts. The edge passes a hair from his blindfold. She cuts again, closer.* *He doesn't sound out of breath at all.* "Brother. She's going to manage it soon. Should I let her?"`,
          ["noble", `No. Make her earn it. She'd hate a gift.`, `No. Make her earn it. She'd never forgive a gift.`, `*Dugu Xue, blind, snarls,* "Don't you DARE let me." *Mo Qing laughs and steps aside again.* *It takes her eleven more days. When the silk finally parts on the twelfth, she rips her own blindfold off and whoops so loud the outer disciples hide.*`, `Earned on the thirty-sixth attempt. She'll keep the pieces. She's my pupil now. Gods help us.`, { trust: 3, affection: 1 }, { setFlag: "moqing_life_xue_pupil" }],
          ["intimate", `Let her. You've wanted someone to see your eyes.`, `Let her, brother. You've wanted someone to see your eyes.`, `*He stops circling.* *Her edge catches the silk, and it falls.* *Dugu Xue pulls off her own and stares at his eyes, pale and clear and very old.* "...They're just eyes." *A pause.* "They're kind. That's worse." *She stomps off. She comes back the next day for another lesson.*`, `"That's worse." The kindest thing anyone's said to me in a century. She'll be back. My pupil.`, { affection: 3, trust: 2 }, { setFlag: "moqing_life_xue_pupil" }],
          ["charm", `Let her, then make her wear it for a month.`, `Let her win, and then make her wear a blindfold for a month.`, `*He lets the silk go.* *Dugu Xue roars in triumph, rips off her own blindfold, and finds you both grinning.* "A month?" *She is outraged.* *She wears it for thirty-one days, out of spite, and walks into only two doors.*`, `Thirty-one days. She added one to beat my count. She'll be the death of me, slowly.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "moqing_life04",
      "The Teacher Comes to Tea",
      { afterTalk: "moqing_life03", restHours: 36 },
      "Xing Lan has come to Cloudpeak and taken the old man's cushion. A standing tea has been agreed, or threatened, depending on who tells it.",
      [
        [
          `*Mo Qing finds you on the ridge, tapping a very fast rhythm.* "Brother. A delicate matter." *He holds up a letter in a small, star-shaped hand.* "Xing Lan is coming to Cloudpeak. She has asked which rooms are mine, so that she can take them." *He sounds terrified and delighted in equal parts.* "She's forgiven me the blindfold. She has not forgiven the century. I'd like you there."`,
          ["noble", `I'll be there. You two need a referee.`, `I'll be there, brother. You two clearly need a referee.`, `*He lets out a long breath.* "A referee. Yes." *He smiles crookedly.* "You caught Wuyou and me in eleven cheats. She'll attempt at least twenty."`, `He'll stand between us. Not to keep us apart. To keep us at the same table.`, { trust: 3 }],
          ["charm", `Give her the rooms. Hide your teapot.`, `Give her the rooms. And hide your teapot.`, `*He clutches his sleeve.* "She knows about the teapot." *He considers.* "She'll take that too. She took my best astrolabe at nine. I found it in her pillowcase eleven years later."`, `My best astrolabe, in a pillowcase. She'll do it again. I'll pretend to be shocked.`, { affection: 3 }],
          ["intimate", `She's coming to see me too, old man.`, `She's coming to see her husband too, old man.`, `*He stops tapping entirely.* "...I'm aware. I wept through the entire vow." *He turns his face toward you.* "I'm still deciding whether to give you the speech." *At your look:* "The one where the teacher threatens the suitor. I've never had the chance. I've been practising."`, `My girl married my brother. Seven hundred years and the stars never once hinted. Nobody would have believed them.`, { affection: 3, awe: 1 }, { req: { flag: "bond_xinglan_complete" } }],
        ],
        [
          `*The ridge, at the hour of the rat. Xing Lan sits on Mo Qing's cushion with his teapot in her lap and speaks before he's finished sitting down on the bare stone.* "'Child, you look well.' Yes. Then you'll ask if I'm eating." *Mo Qing says, quietly,* "I was going to ask whether you'd forgiven me." *Silence.* *Xing Lan stares at him. She didn't see that one coming.*`,
          ["noble", `Answer him, Lan. He asked it plainly.`, `Answer him, Lan. He asked it plainly, for once.`, `*She looks down at the teapot.* "Not yet." *A pause.* "Ninety-one years of the hundred. I'm counting down." *Mo Qing laughs, wet and astonished.* "Nine years." *She pours him a cup without looking at him.* "Eight, if the tea's good."`, `Eight years, if the tea is good. I will make the best tea in the Nine Provinces.`, { trust: 3, affection: 1 }],
          ["charm", `Neither of you predicted that. Sit down, both.`, `Neither of you predicted that. Sit down, both of you, and pour.`, `*They both sit, both annoyed at being managed, both secretly relieved.* *Xing Lan pours for him first.* "It's because he's old," she tells you, coolly. "Not because I've forgiven anything." *Mo Qing taps a slow, happy rhythm under the table.*`, `She poured for me first. She says it's because I'm old. I'll take it.`, { affection: 3 }],
          ["intimate", `Show her the letters you wrote and never sent.`, `Show her the letters you wrote her, and never sent.`, `*He goes still.* *Then he reaches into his sleeve and sets down a bundle tied with faded blue thread: ninety-nine letters, one a year, every seal unbroken.* *Xing Lan doesn't touch them for a long time.* "You wrote." *Her voice is very small.* "You just didn't send." *She takes the bundle and doesn't give it back.*`, `Ninety-nine years of cowardice, in her hands. She kept them. She's reading them tonight. I'll never sleep again.`, { affection: 3, trust: 2 }],
        ],
        [
          `*Later, when Xing Lan has gone to bed in his rooms, he sits on the bare stone beside you.* "She called me 'old man' and stole my cushion." *He sounds perfectly content.* "Brother. I'd like to make this a habit, before one of us is too proud to come back. What shape should it take?"`,
          ["noble", `Tea, every new moon. Three cups. No excuses.`, `Tea every new moon, here. Three cups. No excuses, no letters instead.`, `*He nods slowly.* "Three cups." *He taps it out: one, two, three.* "She'll pretend she's busy. She'll come anyway. I'll pretend I didn't wait." *A small smile.* "A family custom. We've never had one."`, `A custom. My girl, my brother, and me. Three cups on a cold ridge. My line never had anything so fine.`, { trust: 3, affection: 2 }, { setFlag: "moqing_life_three_cups" }],
          ["charm", `Blind Go. She'll beat you both. Weekly.`, `Blind Go, weekly. She'll beat both of us and gloat.`, `*He laughs.* "She'll read every move I make before I make it." *He considers.* "Wuyou will cheat for me. You'll cheat for her. It'll be a war." *He sounds overjoyed.* "Yes. Weekly. Bring tea."`, `A war at a Go board, with family. Better than any custom my line ever kept.`, { affection: 3 }, { setFlag: "moqing_life_three_cups" }],
          ["villain", `Let her come when she likes. Don't chase her.`, `Let her come when she chooses. Don't chase her, brother. She hates being managed.`, `*He's quiet.* "She does." *He nods.* "She chose to come today. I'll let her choose again." *His tapping slows.* "It's harder, waiting. But it's hers to decide. You're right."`, `No custom, then. Just an open door. Harder for me. Better for her.`, { trust: 2, awe: 1 }],
        ],
      ]
    ),
    talk(
      "moqing_life05",
      "The Conclave of Dark Charts",
      { afterTalk: "moqing_life04", restHours: 48, minChapter: 10 },
      "A hundred astrologers sat in judgement on the oracle who left his post. What they decided matters far less to him than who stood in the room.",
      [
        [
          `*A summons arrives on Starfall silver, signed by forty astrologers of a hundred sects, the ones who still come daily to stare at the dark mandate charts.* *Mo Qing reads it with his fingers.* "The Conclave of Astrologers summons Mo Qing, once Chief Astrologer, to answer for abandoning his post and for 'reading the heavens for a villain'." *A dry rhythm.* "The old penalty for a false oracle is his eyes, brother. They've never once enforced it. They've never once had a reason to."`,
          ["noble", `Then go and answer. I'll stand beside you.`, `Then go and answer them. I'll stand beside you, as your brother.`, `*He nods slowly.* "Answer." *He folds the summons.* "Seven hundred years I answered to the stars. It might be good for me to answer to people." *A thin smile.* "Frightened, angry people. My favourite kind."`, `He'll stand beside me. They'll have to look at him while they judge me. Poor Conclave.`, { trust: 3 }],
          ["villain", `Tell them to come and fetch you themselves.`, `Write back that they're welcome to come to Cloudpeak and fetch you.`, `*His tapping turns quick and gleeful.* "Fetch me." *He considers.* "Forty astrologers, climbing Cloudpeak's stair, past Dugu Xue." *He sighs, regretful.* "Tempting. Very tempting. But they'd only be frightened, and frightened men learn nothing."`, `He'd make them climb. I'd love to watch. Perhaps I'll go instead and let them see me unafraid.`, { awe: 2, affection: 1 }],
          ["charm", `Your eyes? You barely use them.`, `They want your eyes? Brother, you barely use them.`, `*He laughs until he has to hold the table.* "Two hundred years in a blindfold, and now they want the eyes." *He wipes them.* "I'll point that out. Gently. It's the best defence I've heard."`, `"You barely use them." I'll open my defence with it. The Conclave has never once laughed.`, { affection: 3 }],
        ],
        [
          `*The Conclave sits in a ring of chairs under the dark charts of Starfall, forty grey-robed astrologers, and Mo Qing stands at the centre with his hands folded.* *The eldest speaks.* "Seven hundred years you read Heaven's will faithfully. Then you put on a blindfold, walked off your post, and lent your gift to the man Heaven names its enemy. Why?" *Every head turns to Mo Qing. Several turn to you.*`,
          ["noble", `Say nothing. Let him answer for himself.`, `Say nothing. Meet his eyes and let him answer for himself.`, `*He takes his time.* "Because I read the last page of every era, and every era ended the same way: with us, in this room, reading it aloud and calling it holy." *He turns his face up to the dark charts.* "I left because I'd rather be wrong beside a living man than right beside a dead sky." *The ring is silent.*`, `He let me speak. The best thing I ever said, and I said it because he was standing there not saying it for me.`, { trust: 4 }],
          ["villain", `Answer for him. Remind them whose sky this is.`, `Step forward. Remind the Conclave whose charts went dark, and why.`, `*You speak briefly. When you finish, the eldest astrologer's hands are shaking.* *Mo Qing murmurs,* "Brother, that was the most polite threat I've ever heard." *Louder, to the ring:* "What he said. With respect."`, `He threw his shadow over the whole Conclave. I'm grateful. I'm also a little sorry for them.`, { awe: 3, trust: 1 }],
          ["charm", `"He cheats at Go. Is that also on the charge?"`, `Ask whether cheating at blind Go is also on the charge sheet.`, `*Someone in the ring snorts. Then another.* *The eldest astrologer struggles visibly.* *Mo Qing, perfectly grave:* "I plead guilty to eleven counts." *By the end of the hour half the Conclave is asking him how the trick on four-sixteen works.*`, `They came to take my eyes and stayed to learn my cheats. Brother is a menace.`, { affection: 3, awe: 1 }],
        ],
        [
          `*The Conclave withdraws to deliberate and returns with its verdict.* "No penalty of the eyes." *Relief ripples through the ring.* "But the Conclave asks that you resume the post of Chief Astrologer, and read the new sky for the Nine Provinces. Officially." *Mo Qing turns toward you, very still.* "Brother. I could go back. With honour, this time."`,
          ["noble", `Take it. Read the new sky for everyone.`, `Take it, brother. Read the new sky for everyone, not only for me.`, `*He bows to the ring, very low.* "I accept, on one condition: the post moves. The Chief Astrologer reads from Cloudpeak's ridge." *A ripple of outrage, then, slowly, agreement.* *Walking out, he murmurs,* "I didn't want to leave the cushion."`, `Chief Astrologer of a sky with no Script, sitting on his ridge. My line would never believe it.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "moqing_life_stood_trial" }],
          ["intimate", `Only if you want it. Not for honour.`, `Only if you want it, brother. Not for honour, and not for me.`, `*He's quiet a long time.* "Want." *He turns to the Conclave.* "I decline, with thanks. I've found something I want more than an office." *Outside, under the stars, he laughs at himself.* "I said 'want'. Out loud. To forty astrologers."`, `I declined an honour I waited seven hundred years for. Because he asked what I wanted. Ridiculous. Wonderful.`, { affection: 4 }, { setFlag: "moqing_life_refused_trial" }],
          ["villain", `Refuse. Let them read their dark charts alone.`, `Refuse. Let them sit with their dark charts and learn to read alone.`, `*His tapping slows to something stern.* "Alone." *He bows to the ring, exactly as deep as courtesy demands and not one hair deeper.* "I decline. Learn to read without a master. It's the only lesson worth teaching now." *He leaves them in silence.*`, `They wanted someone to tell them what the sky means. I've done that for seven centuries. Let them try.`, { awe: 2, trust: 1 }, { setFlag: "moqing_life_refused_trial" }],
        ],
      ]
    ),
    talk(
      "moqing_life06",
      "Eight Holes in the Sky",
      { afterTalk: "moqing_life05", restHours: 36, minChapter: 11 },
      "The oracle has named the eight empty places where Heaven's heroes used to hang. He also admitted he was afraid, which seven centuries never made him do.",
      [
        [
          `*After the Echo War. Mo Qing sits on the ridge with a fresh chart unrolled across his knees, and in the middle of the sky, where eight young swordsmen used to shine as constellations, he has drawn eight careful empty circles.* "Gone, brother. I charted them for seven centuries. Lin Feng's ring. Chu Tianming's peach blossom. Ye Xuan's black flame." *He touches the first circle.* "What did you do with them, in the end?"`,
          ["noble", `Released them. A spring for the provinces.`, `I released them. Their destinies fell on the provinces as a spring.`, `*He smiles slowly.* "I saw it. Every field green in one night, every gold thread gone pale." *He taps a soft rhythm.* "Seven centuries of prophecy and I never once saw a spring coming. That's the best one I've missed."`, `A spring, from eight heroes. He gave the world what Heaven hoarded. The stars look friendlier for it.`, { trust: 3, righteous: 1 }, { req: { flag: "echoes_released" } }],
          ["villain", `Devoured them. Heaven's last sentence is mine.`, `I devoured them. Every Echo. Heaven's last sentence is mine now.`, `*He's quiet, then nods.* "I felt the sky get lighter, and you get heavier." *He turns his face toward you.* "Carry it carefully, brother. Eight stories is a great deal of weight for one man, even you."`, `He ate eight constellations. I won't flinch. I'll only make sure he never has to carry them alone.`, { awe: 3 }, { req: { flag: "echoes_harvested" } }],
          ["charm", `They're my guard now. They salute you.`, `They're my Echo guard now. Have you noticed they salute you?`, `*He laughs.* "Jiang Wuya's Echo bowed to me in the corridor and asked for a prophecy." *He shakes his head.* "I told it to stand up straight. It did. Perfectly." *He sighs.* "I find perfect heroes very sad, brother."`, `Heaven's heroes, bowing to an old oracle. The stars have a sense of humour after all.`, { affection: 2, awe: 1 }, { req: { flag: "echoes_exploited" } }],
          ["intimate", `Never mind them. How are you?`, `Never mind the heroes. How are you, brother?`, `*He sets the chart down.* "No one asks the oracle that." *He thinks about it honestly.* "Tired. Lighter. A little ashamed." *At your look:* "I'll explain. You won't like it."`, `He asked about me, not the sky. He always does. I'll never get used to it.`, { affection: 3, trust: 1 }],
          ["villain", `They were never heroes. Only Heaven's ink.`, `They were never heroes, brother. Only Heaven's ink, spent on my death.`, `*He nods slowly, fingers on the empty circles.* "Ink." *A dry rhythm.* "I charted them as the brightest things in the sky for seven centuries. I should have charted them as debts." *He sets the brush down.* "Something else, first. You won't like it."`, `Debts, not heroes. He sees the ledger under the stars. I only ever saw the stars.`, { awe: 2, trust: 1 }],
        ],
        [
          `*He turns the brush in his fingers.* "During the war, on the rim, I took the blindfold off and looked at the battle, and for the first time in seven hundred years I didn't know how it would end." *His voice is very quiet.* "I was afraid, brother. Not of dying. Of not knowing. My hands shook so badly I couldn't hold my astrolabe." *He looks down at them.* "Seven centuries of serenity. It was all just knowing the ending."`,
          ["noble", `That's courage. Every soldier on the rim felt it.`, `That isn't shame, brother. That's what every soldier on the rim felt. You stood there anyway.`, `*He's silent a long while.* "Every soldier." *He nods slowly.* "I always thought courage was for people who couldn't see what was coming. I was right. I simply never had to have any."`, `Courage. I had to learn it at seven hundred, on a battlefield, beside him. Late, but learned.`, { trust: 4 }],
          ["intimate", `I was afraid too. I always am.`, `I was afraid too, brother. I always am, before the end.`, `*He turns to you, astonished.* "You?" *You tell him the truth. He listens with his whole face.* *At the end he says,* "My line never said that about the founder." *A pause.* "I'm going to add it. Someone should know."`, `He's afraid too. Every time. And he climbs anyway. My line got the important part wrong.`, { affection: 4, trust: 1 }],
          ["charm", `Your hands shook? You still beat Wuyou at Go.`, `Your hands shook? You still beat Wuyou at Go the next morning.`, `*He laughs, startled.* "I did." *He holds up his hands, steady now.* "Perhaps that's the whole secret, brother. Shake during the war. Cheat at Go after." *He looks much lighter.*`, `Shake during the war, cheat at Go after. The first useful philosophy I've heard in centuries.`, { affection: 3 }],
        ],
        [
          `*He picks up the brush again, hovering over the eight empty circles.* "The Starfall Court will want them catalogued. Names for the empty places." *He taps the chart.* "They used to be called after heroes. I'd like to call them something else. You choose, brother."`,
          ["noble", `Name them for the people the heroes stepped on.`, `Name them for the people those heroes stepped on to rise.`, `*He writes, slowly: a village girl, an elder robbed in his sleep, a rival poisoned, a servant drowned.* *Eight names, small and plain, in the middle of the sky.* "The Starfall Court will hate it." *He blows on the ink.* "Good."`, `Eight nobodies, in the brightest part of the sky. The first honest chart I've drawn.`, { trust: 3, righteous: 2 }],
          ["charm", `Name them all after Old Fang.`, `Name every one of them after Old Fang, the cook who beat me at Go.`, `*He laughs so hard he smudges the chart.* "Fang the First. Fang the Second." *He writes them all.* "Eight Fangs, in the centre of Heaven." *He wipes his eyes.* "My line would be so proud. And so embarrassed."`, `Eight Fangs. The Conclave will have a collective seizure. My first master would be insufferable.`, { affection: 4 }],
          ["villain", `Leave them empty. Let Heaven see what it lost.`, `Leave them empty. Let Heaven look at what it lost every night.`, `*He sets the brush down.* "Empty." *He studies the circles.* "Eight holes in the sky, and everyone on the ground able to see them." *A slow, approving rhythm.* "A warning chart. Yes. The best kind of monument is a gap."`, `Eight holes, left open. Heaven will have to look at them for ever. He's very good at warnings.`, { awe: 2, trust: 1 }],
        ],
      ]
    ),
    talk(
      "moqing_life07",
      "What the Oracle Didn't Say",
      { afterTalk: "moqing_life06", restHours: 48 },
      "Brothers quarrelled on the ridge for the first time, about a line one of them read and kept. They have settled what an oracle owes his brother.",
      [
        [
          `*A note from Xing Lan, in her small star-shaped hand: "The old man saw something about you in the stars and hasn't told you. Ask him. He did this to me for a century. I won't watch him do it to you."* *You find Mo Qing on the ridge. His rhythm is fast and has been for a week. He doesn't turn around.* "She wrote to you." *Not a question.*`,
          ["villain", `You hid a prophecy about me. Explain. Now.`, `You hid a prophecy about me, brother. Explain it. Now.`, `*He flinches, very slightly, the first time you've seen him do it.* "Yes." *He doesn't make excuses.* "I hid it. I'm good at hiding things. I've had practice." *His hands are still for once.* "Sit, please. If you're going to be angry, I'd like you comfortable."`, `Cold. He's never been cold with me. I earned it. I'll sit in it.`, { awe: 2, affection: -1 }],
          ["noble", `She says you saw something. I'd rather hear it from you.`, `Xing Lan says you saw something. I'd rather hear it from you.`, `*His shoulders loosen a fraction.* "From me." *He nods.* "That's fair. That's more than fair." *He pats the cushion beside him.* "You won't like it, brother. Neither did I."`, `He came to hear it from me instead of storming. Of course he did. That makes it worse.`, { trust: 2 }],
          ["charm", `Your rhythm's been fast for a week. Out with it.`, `Your rhythm has been fast for a week. The whole sect's nervous. Out with it.`, `*He stops tapping, sheepish.* "The whole sect." *He sighs.* "I forget I have a tell. Seven hundred years with a blindfold, and my fingers gave me away." *He folds his hands.* "Very well."`, `My own fingers betrayed me. I should cut them off. Dugu Xue would help.`, { affection: 2 }],
        ],
        [
          `*He turns his face to the sky.* "I looked, the night after the war. With my eyes. Far up, past the tear, there's a desk, and a book on it with a scraped cover." *His voice is level.* "Its last page is already written. 'And the villain, having come at last to the Pen's door, fell there, and was written.'" *He turns to you.* "I told Xing Lan about her cage, and it broke her heart for a century. I wasn't going to break yours."`,
          ["villain", `You don't get to decide what I can bear.`, `You don't get to decide what I can bear, brother. Not you. Not anyone.`, `*He takes it without moving.* "No." *A long pause.* "No, I don't. I decided that for Xing Lan once, and she paid for it with a century of my silence." *Very quietly:* "I've made the same mistake twice. I'm old, not wise. Those are different things."`, `He's right. He's furious and he's right. I'd rather he were furious than broken. I still chose for him.`, { trust: 2, awe: 1 }],
          ["noble", `You were protecting me. Don't. Not from this.`, `You were protecting me. Don't, brother. Not from this, not from anything.`, `*He bows his head.* "Xing Lan's pet peeve is being protected." *A wry, unhappy smile.* "I gave it to her. Apparently I'm still giving it to people." *He looks up.* "I'm sorry. Truly. That's the first time I've said it to you."`, `Sorry. To my brother. My line never apologised to the founder for anything. I've started.`, { trust: 3, affection: 1 }],
          ["charm", `Heaven's written my death for ten thousand years.`, `Heaven's been writing my death for ten thousand years. It's very bad at it.`, `*He stares, then laughs despite himself.* "Very bad at it." *He shakes his head.* "One line, and I lost a week of sleep." *He sobers.* "I should have trusted you to laugh. You always do. That's what I should have foreseen."`, `He laughed at his own death. I'm the one who couldn't. Seven centuries of serenity, and he's the calm one.`, { affection: 3, trust: 1 }],
        ],
        [
          `*The anger has gone out of the night. He pours two cups of the midnight blend and holds one out, the way he did when you swore.* "Brother. What does an oracle owe the man he's sworn to? I thought I knew. I was wrong. Tell me, and I'll keep it."`,
          ["noble", `Everything you see. No more secrets. Swear on tea.`, `Everything you see, the moment you see it. No more secrets. Swear it on tea.`, `*He lifts the cup.* "On tea, then. Everything I see, the hour I see it." *He drinks.* "Even the boring ones. You'll regret this. I see a great many boring things."`, `No more secrets. My whole line was built on one. I'll build the rest of my life without any.`, { trust: 4, affection: 1 }, { setFlag: "moqing_life_no_secrets" }],
          ["intimate", `Keep counsel when you must. Just never alone.`, `Keep your counsel when you must, brother. Just never carry it alone again.`, `*He holds the cup a long time.* "Never alone." *His eyes are wet.* "That's harder than 'no secrets'. A secret you share isn't a secret, it's a burden for two." *He drinks.* "Yes. I'll bring you the heavy ones."`, `Not no secrets. Shared ones. He knows I'm an oracle; some things must be kept. He only asks to help carry them.`, { affection: 3, trust: 3 }, { setFlag: "moqing_life_keeps_counsel" }],
          ["villain", `Tell me first. Then we lie to Heaven together.`, `Tell me first, always. Then we decide together how to lie to Heaven about it.`, `*His rhythm comes back, quick and wicked.* "Lie to Heaven together." *He clinks his cup against yours.* "That's not an oracle's oath. That's a conspirator's." *He drinks.* "Much better."`, `A conspirator's oath, on tea. Wuyou will be jealous. My line will be appalled. Perfect.`, { awe: 2, trust: 2 }, { setFlag: "moqing_life_no_secrets" }],
        ],
      ]
    ),
    talk(
      "moqing_life08",
      "The Girl on the Second Cushion",
      { afterTalk: "moqing_life07", restHours: 48 },
      "The oracle has a new pupil and his new line has a name. The second cushion on the ridge has needed replacing; a third has been added.",
      [
        [
          `*On the ridge at the hour of the rat, a young woman is sitting on the second cushion: Hu Lin, an outer disciple of nineteen with ink on her fingers and a star chart she drew herself, very badly.* *She scrambles up as you arrive.* *Mo Qing doesn't move.* "Brother. This is Hu Lin. She's been sitting on your cushion every night for a month, asking why Orion's belt is crooked." *A pause.* "It isn't. Her chart is."`,
          ["noble", `Your line that writes things down. Give her a brush.`, `Your new line, the one that writes things down. Give her a brush.`, `*He turns his face toward the girl.* "Did you hear that? The founder says I have to teach you to write it down." *Hu Lin's eyes go round.* *Mo Qing, dry:* "I asked him to find me someone stubborn. I found her myself. She doesn't leave."`, `My new line. Its first pupil chose me. That's the opposite of how the old one worked. Good.`, { trust: 3, affection: 1 }, { req: { flag: "moqing_life_new_line" } }],
          ["charm", `You said you'd sit until pestered. Well?`, `You said you'd sit until someone pestered you. Well?`, `*He sighs at the sky.* "A month. Every night. She brought her own tea." *Hu Lin, mortified:* "It's bad tea." *Mo Qing:* "It's dreadful tea." *He pats the cushion.* "Sit down, child. Apparently I'm pestered."`, `I sat, I waited, and the stars sent me a girl with dreadful tea. I'm a teacher again. Damn.`, { affection: 3 }, { req: { flag: "moqing_life_idle" } }],
          ["villain", `Make her Dugu Xue's junior. Then watch.`, `Make her Dugu Xue's junior. Then sit back and watch.`, `*He winces with pure delight.* "Xue would eat her." *Hu Lin pales.* *Mo Qing considers.* "Or teach her to fight blind, with a sword, at midnight, while reciting star positions." *He nods slowly.* "A senior sister. Yes. Character-building."`, `My first pupil as her senior. The new line is going to be terrifying. I'm thrilled.`, { awe: 2, affection: 1 }, { req: { flag: "moqing_life_xue_pupil" } }],
          ["noble", `She came every night for a month. That's a pupil.`, `She came every night for a month, brother. That's a pupil, whatever you call it.`, `*He's quiet a moment.* "Xing Lan came every night for a month, at six." *He turns toward the girl.* "Very well, Hu Lin. I won't tell you your fate. I'll teach you to read your own." *She bows so fast she nearly falls off the ridge.*`, `Another child on the ridge, asking the wrong questions. I'll teach her better than I taught the first.`, { trust: 3 }],
          ["intimate", `You want to teach her. I can hear it.`, `You want to teach her, brother. I can hear it in your fingers.`, `*His tapping stops.* "Can you." *A wry smile.* "Then I'm caught again." *He turns to Hu Lin.* "Tomorrow. Bring paper. And better tea."`, `He hears my fingers. He always will. I'll stop trying to hide them.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Later, Hu Lin asleep on the second cushion with her chart over her face, Mo Qing pours for you.* "My line taught one lesson, by mouth, for ten thousand years: a surname." *He turns his cup.* "The new line needs a first lesson. Everything else grows from the first one. What should hers be?"`,
          ["noble", `That the stars can be wrong.`, `That the stars can be wrong, and that she's allowed to say so.`, `*He nods slowly.* "That the stars can be wrong." *He smiles.* "Seven centuries before I learned it. She can start with it." *He writes it on the corner of her chart, very small, so she'll find it in the morning.*`, `"The stars can be wrong." The first lesson. My old masters would call it heresy. They'd also be wrong.`, { trust: 3, righteous: 1 }],
          ["charm", `How to cheat at blind Go.`, `How to cheat at blind Go. Start with the trick on four-sixteen.`, `*He laughs into his tea.* "Four-sixteen." *He considers the sleeping girl.* "It does teach you to hold a whole board in your head." *A pause.* "And to lie with a straight face. Both essential to astrology." *He sounds entirely serious.*`, `Cheating, as foundation. It's honest about what we do. More honest than the Conclave.`, { affection: 3 }],
          ["villain", `How to read a man's thread and use it.`, `How to read a man's thread, and how to use what she reads.`, `*His rhythm slows.* "Use it." *He's quiet.* "That's what you taught me, brother. With Jiang Wuya." *He nods.* "Yes. Eyes without hands are only a library. I'll teach her both. Carefully."`, `Reading and using. A dangerous first lesson. She'll need a careful teacher. Fortunately she has one.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*Near dawn, he lays a fresh sheet of paper across his knees.* "The old line had no name. We were 'the ones who kept it'." *He holds the brush out to you.* "The new line should have a name, written down, the very first thing it writes. Name it, brother."`,
          ["noble", `"The Second Cushion."`, `Call it the Line of the Second Cushion.`, `*He writes it, then laughs until he has to put the brush down.* "The Second Cushion. Every master who ever sits on it will have to explain it." *He wipes his eyes.* "Perfect. A name that begins with a story."`, `The Second Cushion. Named for him, without his name. My line was always good at that.`, { trust: 2, affection: 3 }, { setFlag: "moqing_life_line_named" }],
          ["intimate", `"Mo." Again. Freely given this time.`, `Mo. Again. This time freely given, not kept in secret.`, `*His hand stops over the paper.* *Then he writes it, a single character, slowly, as if it might break.* "Mo." *He looks at it a long time.* "Ten thousand years we hid it. Now it's on paper. Anyone can read it." *His voice cracks.* "Thank you, brother."`, `The surname, given back, given again. Out loud and in ink. My line's whole life was for this.`, { affection: 4, trust: 2 }, { setFlag: "moqing_life_line_named" }],
          ["charm", `Let Hu Lin name it. She's the line now.`, `Let Hu Lin name it when she wakes. She's the line now.`, `*He laughs.* "She'll call it something dreadful." *In the morning she does: the Line of the Crooked Belt, after her terrible chart.* *Mo Qing writes it down without changing a stroke, very gravely, and taps a delighted rhythm all through breakfast.*`, `The Crooked Belt. Named for a mistake. Exactly right for a line that admits the stars can be wrong.`, { affection: 3, trust: 1 }, { setFlag: "moqing_life_line_named" }],
        ],
      ]
    ),
    talk(
      "moqing_life09",
      "The Shelf of Minor Characters",
      { afterTalk: "moqing_life08", restHours: 36, minChapter: 12 },
      "In the library beyond the sky the oracle found the books of his whole line, every one marked minor. He has decided what to do about his own.",
      [
        [
          `*The library beyond the sky. Deep in its aisles you find Mo Qing standing before a long, low shelf of thin grey books, running his fingers along their spines.* "My line, brother. Every master and pupil who ever kept your name." *He pulls one out.* "Old Fang, the cook. Four pages. It says 'minor'. They all do." *He holds up the next.* "The girl with the scroll case. Two pages. 'Minor'." *His voice is very even.* "Ten thousand years of faith, filed under 'minor'."`,
          ["noble", `They kept the founder's name. Nothing was bigger.`, `They kept my name alive for ten thousand years. Nothing in this library is bigger.`, `*He looks down at Old Fang's four pages.* "He beat you at Go three times in an evening." *He laughs, unsteadily.* "Four pages, and the Script didn't mention it." *He tucks the book under his arm.* "I'm taking these home. All of them. Let it file that."`, `"Nothing bigger." My whole line, in his voice. We were never minor. We were waiting.`, { trust: 3, affection: 2 }],
          ["villain", `Then we rewrite the shelf. Every one.`, `Then we rewrite the shelf. Every spine, every word.`, `*His fingers stop on the spines.* "Rewrite." *A slow, fierce rhythm on the wood.* "The Scribe filed them. It doesn't get the last word on them." *He pulls out the whole row and stacks it in your arms.* "Carry these, brother. I'm taking them as evidence."`, `Evidence. Every master of my line, carried out of Heaven's library by the founder himself. Let it try to stop us.`, { awe: 3 }],
          ["intimate", `Read me Old Fang's four pages.`, `Read me Old Fang's four pages, brother. Out loud.`, `*He reads them, standing in the aisle: a cook's life, a Go board, a boy found in the snow, a name whispered on a deathbed.* *When he finishes, his eyes are wet.* "It doesn't say he laughed every time he lost to himself." *He closes it.* "I'll write that in. In ink. On the cover."`, `Four pages, read aloud by the man they kept faith with. Fang would never have believed it. I barely do.`, { affection: 4, trust: 1 }],
        ],
        [
          `*At the end of the shelf, a little apart, is one more grey book, thicker than the rest.* *Mo Qing doesn't touch it.* "Mine." *His fingers hover over it.* "I could read my last page. I've read the last page of every era. I've never read my own."`,
          ["noble", `Read it with me, if you want. Or don't.`, `Read it with me, if you want to. Or leave it shut. Your choice, brother.`, `*He stands a long time.* *Then he takes it down and opens it to the last page, and reads, and laughs, startled.* "It's blank." *He turns it toward you.* "From the night I swore to you. Blank." *He closes it, gently.* "Off the page. Like Ling Xiao. Like you."`, `Blank since the oath. I didn't even feel it happen. I just stopped being written.`, { trust: 3, affection: 2 }],
          ["villain", `Burn it. No one reads your ending. Not even you.`, `Burn it. No one reads your ending, brother, not even you.`, `*His head tilts, slowly.* *Then he takes it from the shelf and holds it out over the lamp at the end of the aisle until the corner catches.* "Seven hundred years of being read." *He watches it burn.* "That was very satisfying. Don't tell the Conclave."`, `I burned my own book in Heaven's library. My hands didn't shake once.`, { awe: 3, corruption: 1 }],
          ["charm", `Check whether it says you cheat at Go.`, `Check whether it mentions you cheat at Go.`, `*He opens it, flips, and snorts.* "Two hundred and eleven entries." *He reads one aloud.* "'He moved a stone that did not exist.' Of course it was there; I placed it with great feeling." *He shuts the book.* "Libel. I'm taking it home to argue with."`, `Two hundred and eleven counts. Heaven kept score. I'm strangely flattered.`, { affection: 3 }],
          ["noble", `You stood before the Conclave. That's in it.`, `You stood before the Conclave and answered for yourself. Read that page.`, `*He finds it, and reads.* "'And the oracle stood before the dark charts and was not afraid.'" *He touches the line.* "The Scribe wrote that? With my name?" *A soft laugh.* "It must have hated writing it."`, `The Scribe wrote my courage down. Grudgingly, I'm sure. I'll frame the page.`, { trust: 3, awe: 1 }, { req: { flag: "moqing_life_stood_trial" } }],
        ],
        [
          `*On the way back through the aisles he walks close beside you, the books of his line in his arms.* "Brother. You told me once the stars don't chart friends. They're too small." *He taps the stack.* "This whole library is small things, written by one tired hand." *He turns to you.* "What should happen to it? I'd like to know before you do it."`,
          ["noble", `Every book goes home to whoever it's about.`, `Every book goes home to the person it's about. Their story, in their hands.`, `*He's quiet a long time.* "Every book home." *He looks down the endless aisles.* "That would take a thousand years." *He smiles.* "I'll help. I have time now. And a pupil who needs practice reading."`, `A library given away, book by book. My brother's idea of a legacy. I couldn't think of a better one.`, { trust: 3, righteous: 1 }],
          ["villain", `I keep it. All of it. Every life, on my shelves.`, `I keep it. Every life ever written, on my shelves, under my seal.`, `*He nods slowly.* "Your shelves." *He looks at the endless aisles.* "Then I'm asking for one shelf. Mine. My line." *Firmly:* "That one, you give back. Brother's privilege."`, `He'll keep the library. He'll give me my shelf. I'd follow him into worse bargains.`, { awe: 2, trust: 1 }],
          ["intimate", `You told me first. That's what I wanted.`, `You asked before I did it. That's all I wanted from you, brother.`, `*He stops in the aisle.* "I asked first." *A slow smile.* "No secrets. I swore it on tea." *He shifts the books in his arms.* "It's much easier than I thought. Telling you things before they happen."`, `I told him first. I keep my oath. The stars never once got that from me.`, { affection: 3, trust: 2 }, { req: { flag: "moqing_life_no_secrets" } }],
          ["intimate", `Whatever you see, I'll carry it with you.`, `Whatever you see in here, brother, I'll carry it with you.`, `*He holds the books closer.* "Not alone." *He nods.* "That was the oath." *He leans against you, very slightly, as you walk.* "Then carry this: I'm tired, and I'm happy, and I'm afraid of what you'll do with the pen. All three." *He smiles.* "There. Shared."`, `Three things I couldn't have said a year ago. He carried them without breaking stride.`, { affection: 3, trust: 2 }, { req: { flag: "moqing_life_keeps_counsel" } }],
        ],
      ]
    ),
    talk(
      "moqing_life10",
      "A Chart for After",
      { afterTalk: "moqing_life09", restHours: 48, minChapter: 12 },
      "Two brothers drew a chart of the years to come on Cloudpeak's ridge, badly, with improvements. The oracle has finally stopped being the last of anything.",
      [
        [
          `*The night after the Pen. Cloudpeak's ridge, two cushions and a third, and Mo Qing with his eyes uncovered, spreading a fresh, blank chart across the stone.* "Brother. The last one I drew was of what might happen." *He hands you the brush.* "Let's draw what will. Everything we know comes next. It'll be very short. That's the joy of it."`,
          ["noble", `The pen's broken. Draw every thread pale.`, `The pen is broken. Draw every thread in the provinces pale and free.`, `*He looks up at the real sky, every star loose and unarranged.* "No more endings in the stars." *He laughs, breathless.* "Seven hundred years of reading, and now there's nothing to read." *He takes the brush.* "I'll have to look at them for pleasure. How appalling. How wonderful."`, `Nothing written. Not even for me. I'll look at stars for their own sake, like a boy.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I am the Dao now. Draw me, brother.`, `I devoured the Script, brother. I am the Dao. Draw me.`, `*He's quiet, then draws a single star in the centre of the chart, larger than the rest.* "The Dao." *He looks at you, steady.* "My line kept your name ten thousand years. I'll keep your conscience, if you'll let me. Someone ought to."`, `My brother is the sky now. I'll sit beside it and tell it the truth. That's the only job worth having.`, { awe: 3, trust: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I kept the pen. Want your Go record cleaned?`, `I kept the pen. Shall I clean up your Go record?`, `*He laughs until he coughs.* "Two hundred and eleven counts. Erased." *He considers.* "No. Leave them. Add one: 'and he was never caught again.'" *He grins.* "A modest forgery, brother. Between conspirators."`, `My brother writes every story now, secretly. He offered me a cheat. I took a smaller one. Restraint.`, { affection: 3, awe: 1 }, { req: { flag: "ending_pen_kept" } }],
          ["intimate", `Draw the ridge. Three cushions. That's next.`, `Draw this ridge, and three cushions. That's what comes next.`, `*He draws it, carefully: a ridge, three small squares, a teapot.* "That's the whole chart?" *He looks at it, and something in his face goes very soft.* "Yes. That's the whole of it. I can't imagine a better ending to read."`, `Three cushions and a teapot. Seven centuries of prophecy, and that's the one I'd stake my eyes on.`, { affection: 4 }],
          ["charm", `Draw Hu Lin's crooked belt. For accuracy.`, `Draw Hu Lin's crooked version of Orion's belt. For accuracy.`, `*He laughs and draws it, crooked, in the corner.* "The first error of the new sky." *He admires it.* "Seven hundred years from now some astrologer will find this chart and spend a decade trying to explain it." *He sounds delighted.*`, `A deliberate mistake, for some future scholar to agonise over. My line's revenge on astrology.`, { affection: 3 }],
        ],
        [
          `*He sets the brush down.* "My line ended when I gave your name back. I was the last." *He looks at the chart, at the small things in it.* "I don't feel like the last of anything tonight. Tell me what I am instead, brother. I've never had to ask."`,
          ["noble", `The first of the Second Cushion.`, `The first master of the Line of the Second Cushion. That's what you are.`, `*He laughs, wet.* "The first." *He touches the chart.* "Hu Lin asked me yesterday what the line is for, now that there's no Script to read." *A pause.* "I said, 'To argue with the stars.' She wrote it down." *He beams.* "In ink."`, `The first of something. Not the last. My whole life turned the right way round.`, { trust: 3, affection: 2 }, { req: { flag: "moqing_life_line_named" } }],
          ["charm", `Third in the Pavilion. Behind Wuyou and the marshal.`, `Third in the Pavilion Constellation. Behind Wuyou and Ling Xiao, alphabetically.`, `*He snorts.* "Third." *He finds the old chart in his sleeve, the four small stars, and lays it beside the new one.* "Wuyou will insist on being first. Ling Xiao won't care. I'll cheat." *He taps it.* "Yes. That's who I am."`, `A friend among friends. Four stars. My best chart and my worst handwriting.`, { affection: 4 }, { req: { flag: "moqing_life_pavilion_stars" } }],
          ["intimate", `Xing Lan's old man. Every new moon.`, `Xing Lan's old man, with tea every new moon. Three cups.`, `*He goes quiet.* "She came this month. Early." *He smiles, slow.* "She said the hundred years are up. Eight years early." *His voice cracks.* "Because the tea was good." *He looks down at his hands.* "I'm her old man. Yes. I'll be that."`, `Forgiven, early. Three cups. I'll never miss a new moon as long as I live.`, { affection: 4, trust: 2 }, { req: { flag: "moqing_life_three_cups" } }],
          ["noble", `My brother. That's enough, and it's everything.`, `My brother. That's enough, and it's everything.`, `*He's quiet a long time.* "Brother." *He nods slowly.* "My line served you. I swore to you. Now I just sit beside you." *He smiles.* "That's the best of the three."`, `Brother. No title, no duty. Just the word. It's enough.`, { trust: 3, affection: 3 }],
          ["villain", `The man who tells me when I'm wrong.`, `The one man alive who tells me to my face when I'm wrong.`, `*He considers it with great seriousness.* "Not a post the Conclave offers." *A slow, pleased rhythm.* "Conscience to the Sovereign. Unpaid. Unwelcome. Indispensable." *He bows from his cushion.* "Accepted. I'll start tomorrow. You were wrong about the tea."`, `The man who says no to him. Nobody else dares. I've had seven hundred years to stop being afraid.`, { awe: 2, trust: 2 }],
        ],
        [
          `*He pours two cups of the midnight blend, then, after a moment, a third, which he sets on the empty cushion.* "For whoever comes next." *He holds his own cup out to you.* "A toast, brother. The last one I gave was to my line. This one should be forward. You choose."`,
          ["noble", `To the stars being wrong. Often.`, `To the stars being wrong. Often, and gloriously.`, `*He laughs and touches his cup to yours.* "To being wrong." *He drinks.* "I spent seven centuries being right. It was very lonely." *He looks up.* "I intend to be wrong for at least seven more, with company."`, `Wrong, with company. The happiest prophecy I'll never make.`, { trust: 3, affection: 3 }],
          ["intimate", `To the cushion that's never empty again.`, `To the third cushion. May it never be empty again.`, `*He looks at the third cup steaming on the empty cushion.* "Never empty." *He drinks.* *Then he laughs, because Hu Lin is coming up the ridge in the dark with a teapot and Dugu Xue behind her with a sword.* "Ah," he says. "Already."`, `Never empty. Not even for one night. I've never had a prophecy come true so fast.`, { affection: 4, trust: 1 }],
          ["charm", `To Old Fang. He'd still beat us both.`, `To Old Fang. He'd still beat both of us at Go.`, `*He raises his cup to the sky.* "To Fang, who'd beat us both." *He drinks.* "Somewhere, he's insufferable about it." *He sets the cup down and taps a quick, happy rhythm on the stone.* "I'll learn his opening. Then I'll beat you."`, `To Fang. My line, toasted forward. He'd have liked that better than any eulogy.`, { affection: 4 }],
          ["villain", `To mischief. Seven hundred more years of it.`, `To mischief, brother. Seven hundred more years of it, minimum.`, `*His grin is pure rogue.* "Minimum." *He clinks.* "I bent one prophecy and found my calling. Imagine what I'll do with no prophecies left at all." *He drinks.* "The Conclave should be very afraid."`, `Seven hundred years of mischief beside the man who taught me how. The stars won't know what hit them.`, { awe: 2, affection: 2 }],
        ],
      ]
    ),
  ],
};
