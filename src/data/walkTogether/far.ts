// Li walked together, past the thousand (types.ts): a daily walker passes 1,000 li with someone in days, so the
// road goes on marking it, at 3,000 and at 10,000 li. Written for the twelve most often walked with; everyone else
// has the fallback in game/walkEngine.ts (farFallback). No keepsakes here: what they gave you at 1,000 li stays the
// gift of the road.
import type { RoadMilestone } from "./types";

export const TOGETHER_FAR: Record<string, RoadMilestone[]> = {
  linyue: [
    {
      li: 3000,
      title: "A Book About Her",
      text: "Three thousand li, and the camphor in the hollow below the eastern ridge has more bandage on its branches than leaves: a strip for every time the two of you came here instead of going somewhere useful. Lin Yue sits with a second little book on her knees. She started it the day after she gave you the first. “I meant to keep your pulse again,” she says. “But I kept forgetting, and writing other things.” She turns the pages for you. Set a bone today without my hands shaking. Told an elder he was wrong, to his face. Walked the whole ridge in the dark and wasn’t afraid. “It’s me,” she says, astonished. “It turned into a book about me. I didn’t know there was enough of me to fill one.” She closes it. “That’s your fault, {name}. I want you to know it’s your fault.”",
      choices: [
        { label: "Read every page of it with her", tone: "right", r: 2, qi: 56, trust: 7, msg: "She read the best ones aloud, then the bravest ones, then hid her face in your sleeve at the last and made you read that one to her." },
        { label: "“Then I’ll make it worse”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "“Please do,” she said, not shy at all, and wrote it down on the next empty page while you watched." },
        { label: "Tie a new strip on the camphor", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "vitality", amount: 60 }, msg: "You tied it beside hers. She checked the knot like a bandage, approved it, and left her hand on yours." },
      ],
    },
    {
      li: 10000,
      title: "A Healer’s Binding",
      text: "Ten thousand li. Lin Yue does the sum on a scrap of bandage, then sits down in the road and cries, briefly and practically, the way she does everything. “That’s the Nine Provinces end to end,” she says, wiping her face. “Twice. With you. When I was small I thought I would never leave the valley, because I would never live long enough to want to.” She gets up and dusts off her knees. In the hollow she ties one more strip to the camphor; then, carefully, she binds its free end round your wrist and the other round hers, so that you are tied to the tree and to each other. “There,” she says. “A healer’s binding. It doesn’t come undone.” She looks up, not shy at all. “I’m going to live a very long time. I’ve decided. You’ll have to keep up.”",
      choices: [
        { label: "“I’ll keep up. Every li”", tone: "right", r: 2, qi: 80, trust: 8, msg: "She held you to it the way she holds a patient to a prescription: kindly, and without the least intention of letting you off." },
        { label: "Leave the binding tied all night", tone: "demon", d: 2, qi: 84, affection: 9, msg: "Neither of you untied it. In the morning she pretended to inspect the knot, and kissed your wrist where it had been." },
        { label: "Count her pulse, for once", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "vitality", amount: 80 }, msg: "It ran far too fast for a resting healer. She said that was medically sound, given the circumstances." },
      ],
    },
  ],

  sutang: [
    {
      li: 3000,
      title: "Not for Sale",
      text: "Three thousand li, which by Su Tang’s reckoning is one thousand, two hundred and nine cups of tea and four scandals, one of them yours. The Quiet Kettle has grown: a second stool, a shutter that closes, a jar of the good leaves she takes from the gate kitchen and swears she paid for. Today she pours, sits, and says nothing at all, which is so unlike her you check she is well. “I sell everybody’s secrets,” she says at last, short and flat. “It’s my trade. I’m good at it.” She turns her cup. “This one isn’t for sale. The Kettle. You and me and the kettle. Forty teahouses could beg.” Then the chatter comes back all at once, like a dam breaking: who said what at the gate, the cook’s new feud, the price of ribbon. Her foot, under the table, stays against yours the whole time.",
      choices: [
        { label: "Swear the Kettle stays secret", tone: "right", r: 2, qi: 56, trust: 7, msg: "She made you swear on the lantern ribbon, then on the teapot, then on the shutter, and was satisfied only by the third." },
        { label: "“The kettle and the girl”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "She went bright red and talked without stopping for a full li, which is how you knew you had said exactly the right thing." },
        { label: "Bring the next jar of leaves", tone: "neutral", qi: 52, affection: 4, trust: 4, stones: 60, msg: "She priced it at a glance, called it robbery, and hid it in the Kettle’s best corner where only the two of you would know." },
      ],
    },
    {
      li: 10000,
      title: "Four Thousand Cups",
      text: "Ten thousand li comes on an ordinary afternoon, and Su Tang knows before you do: she has been doing sums on her fingers since the gate. At the Quiet Kettle she sets out not two cups but a whole service, the good one, porcelain thin as eggshell, which she must have carried up a piece at a time. “Four thousand and thirty-one cups,” she announces. “Between you and me, no one in the Nine Provinces has drunk that much tea with the Sovereign. Not the Empress. Not the Queen. Not anybody.” She pours. Then she stops pretending it is about tea. “When I was a girl nobody remembered my name from one week to the next,” she says, quite quietly. “You’ve said it out loud every day for ten thousand li.” She pushes your cup across. “Keep saying it. That’s all. That’s still the whole price.”",
      choices: [
        { label: "Say her name, out loud", tone: "right", r: 2, qi: 80, trust: 8, msg: "You said it. The whole Kettle seemed to hear. Su Tang said nothing at all for once, and held your hand across the table." },
        { label: "Shout it from the ridge", tone: "demon", d: 2, qi: 84, affection: 9, msg: "Half of Cloudpeak heard. By evening the gate kitchen knew, and Su Tang, mortified and glowing, refused to deny a word." },
        { label: "Pour her the next cup", tone: "neutral", qi: 76, affection: 5, trust: 5, stones: 120, msg: "She drank it slowly, the only cup she has ever let anyone pour for her, and wrote it in the ledger in red." },
      ],
    },
  ],

  waner: [
    {
      li: 3000,
      title: "The Villain Who Walked",
      text: "Three thousand li, and the Royal Box has grown a roof, a cushion and a little lacquered table on which Wan’er keeps a script she has been writing for months and will not let you see. Today she lets you. The title page reads The Villain Who Walked. The cast list is two names long. There is no hero. “I tried to write him in,” she purrs, fan idle. “He kept being boring. I cut him in the first act~” You turn the pages: a road, a pavilion, a fan, a man who keeps not doing what the story expects of him. The last page is blank. “I haven’t written the end,” she says, and for once her voice is not a performance at all. “I don’t want to know it, {name}. I want to find out. Walking.” The fan snaps shut. “Now say something wonderful. The audience is waiting.” There is no audience. That, you understand, is the point.",
      choices: [
        { label: "Leave the last page blank", tone: "right", r: 2, qi: 56, trust: 7, msg: "“Sentimental saint,” she sighed, delighted, and tucked the script away unfinished, which she has never done with anything." },
        { label: "Write one line on it yourself", tone: "demon", d: 2, qi: 58, affection: 8, msg: "She read your line and laughed low in her throat. “Oh, that’s good. That’s far too good. I’m stealing it.”" },
        { label: "Ask for the part of the goat", tone: "neutral", qi: 52, affection: 4, trust: 4, stones: 60, msg: "She wrote you a goat, with three lines and a death scene, and performed it herself with tremendous feeling." },
      ],
    },
    {
      li: 10000,
      title: "No Curtain",
      text: "Ten thousand li. Wan’er marks it the only way she can: she stages it. The Royal Box is hung with red silk; there are lanterns, there is wine, there is, unaccountably, a goat in a paper crown. “Our oldest critic,” she explains. Then she sits beside you, not across, and lets the silence play. “When I was a girl I wanted the whole world to look at me,” she says. “I got rather good at it, my saint. Princes, sect masters, a duke who wept.” She takes your hand, palm up, and lays her fan in it, closed. “I don’t need the world any more. I have the front row and the stage, and you in both.” A low, private laugh. “Ten thousand li, and I never once grew bored. That has never happened to me, {name}. Not in any play.”",
      choices: [
        { label: "Give her the fan back, open", tone: "right", r: 2, qi: 80, trust: 8, msg: "She took it, looked at you over it, and did not use it to hide anything at all." },
        { label: "“The world can look. You’re mine”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "“Oh, say it again,” she purred. “Louder. The goat didn’t hear.” The goat, for the record, heard." },
        { label: "Toast the oldest critic", tone: "neutral", qi: 76, affection: 5, trust: 5, stones: 120, msg: "The goat ate the toast. Wan’er declared it the finest review of her career and laughed until the lanterns shook." },
      ],
    },
  ],

  huaqian: [
    {
      li: 3000,
      title: "Forty-One",
      text: "Three thousand li. Hua Qian still walks the ridge alone each dawn before you wake and checks the forty places a killer could wait; you know, because you have started finding the petals she scratches into each, fresh every morning. Today she leads you to a forty-first. It is the Watcher’s Pine. She has scratched a petal into the branch where she once sat to watch you. “Clear,” she says. A beat. “Was me. Only killer who ever sat here.” Another. “Cleared myself.” She drops from the branch beside you, close, and stays close. “Three thousand li. Not one fee.” Her mask is down. You realise she stopped wearing it on the road some while ago, and never said.",
      choices: [
        { label: "Scratch a petal beside hers", tone: "right", r: 2, qi: 56, trust: 7, msg: "Yours was crooked. She looked at it, and at you, and did not correct it, which from her is a love letter." },
        { label: "“The forty-second is me. Guard it”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "“Always have,” she said, so quietly the wind nearly took it, and walked the rest of the ridge at your shoulder." },
        { label: "Walk the forty with her at dawn", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "hunting", amount: 60 }, msg: "She showed you every one. At the last she said, “Now two of us,” and nothing else, and it was enough." },
      ],
    },
    {
      li: 10000,
      title: "The Old Count",
      text: "Ten thousand li. Hua Qian says the number once, at the summit cairn, then takes out a small black notebook you have never seen. The first pages are columns of tallies: attempts. One, the window. Two, the tea. Nine, the pine. Then, on the road, a new column in the same hand: walks. Ten thousand marks, in hundreds, neat as a ledger. She tears out the first page, the attempts, and lets the wind carry it off the summit. She keeps the rest. “Old count,” she says. “Done.” She closes the book on the walks and puts it inside her robe, over her heart. “New count. Never done.” Then she takes your hand, quick and exact and without warning, the way she does everything. “Ten thousand and one,” she murmurs. “Starting now.”",
      choices: [
        { label: "Watch the old page go", tone: "right", r: 2, qi: 80, trust: 8, msg: "It went over the edge and out of sight. She did not watch it. She was watching you." },
        { label: "“Mark the next one yourself”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "She did, there and then, with a brush from her sleeve, and then marked one on your wrist for good measure." },
        { label: "Ask her to keep counting aloud", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "hunting", amount: 80 }, msg: "She counted the whole way down, one word a li. It was the most she has ever said in a day." },
      ],
    },
  ],

  qingxue: [
    {
      li: 3000,
      title: "Point Five",
      text: "Three thousand li, and Point Four has acquired a Point Five: a second flat stone beside the first, dragged there, you suspect, by Su Qingxue herself at some dawn when no one was watching. “Point five,” she says, sitting on it, sword across her knees. “I have not counted anything on this road for two thousand li. I checked. I tried to count the li and lost the number at forty.” She sounds faintly scandalised. “My mother said count, and I will come back. I counted for her my whole life.” The frost cord is still on your wrist; her eyes go to it, and stay. “I do not have to count for you. You are already here.” Then, formally, as if delivering a verdict: “That is the most frightening thing I know, Sect Master {surname}. I would like it to go on.”",
      choices: [
        { label: "“It will. I’m not going anywhere”", tone: "right", r: 2, qi: 56, trust: 7, msg: "She nodded once, sharply, as if a treaty had been signed, and did not let go of your sleeve until the gate." },
        { label: "Sit on Point Four, beside her", tone: "demon", d: 2, qi: 58, affection: 8, msg: "The stones were a hand apart. By the time the stream had turned the corner of the evening, they were not." },
        { label: "Help her drag a Point Six", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "might", amount: 60 }, msg: "It took the two of you and a great deal of Qi. She declared it unnecessary and was visibly delighted." },
      ],
    },
    {
      li: 10000,
      title: "No Number",
      text: "Ten thousand li. Su Qingxue does not say the number. At Point Four you realise she does not know it; she has stopped counting entirely. You tell her. She stares at you, then at the stream, and then, astonishingly, she laughs: a real laugh, startled out of a woman who numbers her own heartbeats. “Ten thousand,” she repeats. “I lost it. I lost the count and did not notice.” She draws her sword and lays it across your knees, hilt toward you: the oldest gesture of her sect, which means my blade is yours, to rest or to draw. “Point one,” she says, and stops. “There are no points. There is only this.” She takes your hand, the one with her cord on it. “{name}. I would like to walk the next ten thousand without numbering a single one.”",
      choices: [
        { label: "Lay your own blade beside hers", tone: "right", r: 2, qi: 80, trust: 8, msg: "Two swords across two pairs of knees. She looked at them, and then at you, and leaned her shoulder into yours." },
        { label: "“Then I’ll do the counting”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "“You will not,” she said, and kissed you to stop you starting, and you lost count of that too." },
        { label: "Tell her the number anyway", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "might", amount: 80 }, msg: "She listened, and nodded, and forgot it on purpose before you reached the gate." },
      ],
    },
  ],

  shenlian: [
    {
      li: 3000,
      title: "Clinical Notes",
      text: "Three thousand li. At the Grandmaster’s Bench, Shen Lian unrolls a strip of paper covered in her quick, scandalous hand: every tonic she has brewed you on the road, with dates, doses and clinical notes. Tolerates bitterness poorly. Complains as a child does. Pulse steadies near the practitioner. “That last one I measured forty times,” she says. “It isn’t coincidence. I don’t believe in those.” She rolls it up. “Ling Su used to say a healer should never treat someone she wants for herself. Clouds the judgement.” She tucks the scroll into your sleeve and leaves her hand there. “My judgement’s been clouded for three thousand li, child. I find I don’t miss it in the least.” She lights the little furnace you carry for her, and does not ask permission.",
      choices: [
        { label: "Drink whatever she brews, unasked", tone: "right", r: 2, qi: 56, trust: 7, msg: "It was foul. You drank it all. She watched with the satisfaction of a woman whose patient has finally learned." },
        { label: "“Measure it a forty-first time”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "She did, at length, and with no pretence whatever of clinical detachment. The furnace boiled over unattended." },
        { label: "Ask her to teach you the tonic", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "alchemy", amount: 60 }, msg: "You were hopeless at it. She was so pleased about that you suspect she had hoped you would be." },
      ],
    },
    {
      li: 10000,
      title: "The Long Road",
      text: "Ten thousand li, and Shen Lian has finished the formula she has tinkered with since the Grandmaster’s Bench: mountain roots, pine needle and something she will not name, brewed in the little furnace every hundred li for ten thousand. She pours it into one cup, drinks half and gives you the rest. “Every alchemist names her best work,” she says. “Ling Su named hers for the Sanctuary. I named my first for a goat.” She watches you drink. “This one I’ve called the Long Road. It does nothing at all, medically. I checked.” A dry, unrepentant smile. “It only tastes like ten thousand li with you. I wanted to be able to make that again, whenever I like.” She takes the cup back. “Prescription: daily. For life, little Sovereign. Don’t argue with your physician.”",
      choices: [
        { label: "Accept the prescription", tone: "right", r: 2, qi: 80, trust: 8, msg: "“Good,” she said. “I’d have dosed you anyway.” She wrote the formula down, and gave you the only copy." },
        { label: "“Then you come with it. Daily”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "“Naturally,” she said. “I don’t let anyone else administer my best work.” She did not let go of your hand." },
        { label: "Guess the secret ingredient", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "alchemy", amount: 80 }, msg: "You guessed wrong eleven times. She laughed at every one and never told you. You suspect it was nothing at all." },
      ],
    },
  ],

  ruoxi: [
    {
      li: 3000,
      title: "The Fourth Column",
      text: "Three thousand li. At the birch clearing Bai Ruoxi has carved a fourth column beside her wins, her losses and her walks. It has no marks in it. “For the times you made me laugh,” she says flatly. “I meant to count them.” She looks at the empty bark. “I could not. They come too often. I would ruin the tree.” She sits down in the grass, glaive across her knees. “In the north they say a warrior should have one thing she will not lose. They mean a weapon.” She looks at you. “Mine is not a weapon.” The boar tusk still hangs on your chest; she reaches over and straightens it with two hard tugs. “That is all. Do not make it soft.” You do not. She is smiling anyway, and pretending she is not, and failing at that too.",
      choices: [
        { label: "Carve the first mark yourself", tone: "right", r: 2, qi: 56, trust: 7, msg: "She inspected it like a judge. “Crooked,” she said. “Keep it.” She touched it every time you passed after." },
        { label: "Make her laugh until she stops counting", tone: "demon", d: 2, qi: 58, affection: 8, msg: "It took four tries. On the fourth she laughed so hard she dropped the glaive, and did not pick it up again until dusk." },
        { label: "Spar, then sit with her", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "might", amount: 60 }, msg: "She lost. She counted it. Then she sat against your shoulder in the grass and did not count anything at all." },
      ],
    },
    {
      li: 10000,
      title: "Lesson Last",
      text: "Ten thousand li. Bai Ruoxi stands in the birch clearing with the manual she wrote, Unbowed Frost, and turns to the last page, which was blank when she bound it. It is not blank now. In her square, hard characters: Lesson last. Walk with the one who beat you. Do not count. “I added it at nine thousand,” she says. “I was wrong about the first lesson. Losing teaches where. Walking teaches why.” She closes the book and puts it in your hands. “My grandmother’s art was taken from me. This one is mine. I give it to nobody.” She holds the beat like a held strike. “Except you. You are not nobody.” She steps back, chin up, face red. “Ten thousand li. Again. I want ten thousand more.”",
      choices: [
        { label: "Keep the manual, and the lesson", tone: "right", r: 2, qi: 80, trust: 8, msg: "She nodded once, hard, the way she ends a bout, and walked home a half-step closer than she ever has." },
        { label: "“Ten thousand more. Then more”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "“Agreed,” she said, and sealed it the northern way, forehead to forehead, and held it longer than any treaty needs." },
        { label: "Read Lesson One aloud to her", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "might", amount: 80 }, msg: "Lose to someone stronger. Learn. Do not stop. She mouthed it with you, and laughed at the end, because she had." },
      ],
    },
  ],

  luchen: [
    {
      li: 3000,
      title: "The Brothers’ Ledge",
      text: "Three thousand li, and Old Hat Ledge is not only yours any more: Lu Chen has started bringing the juniors he trains up the south ridge, one at a time, to sweep it with the pine branch and hear the story of his master’s hat. “Big Brother!” he shouts as you arrive, then remembers himself and lowers his voice, which takes some doing. “I told them this is where the Sect Master and I keep our promises.” He sits beside you, legs over the drop. “Nobody’s said a thing about you I couldn’t punch away. Not in three thousand li.” He considers. “I don’t punch so much now, anyway. I tell them about the road instead. It works better. Master always said a true story is a sharper sword than a lie.”",
      choices: [
        { label: "Tell the next junior the story yourself", tone: "right", r: 2, qi: 56, trust: 7, msg: "The boy listened with his mouth open. Lu Chen listened harder, and corrected you twice, loudly, on details of the hat." },
        { label: "“And if a true story doesn’t work?”", tone: "demon", d: 2, qi: 58, awe: 4, affection: 4, msg: "“Then I punch them,” he said happily. “Master didn’t say I had to stop. Just that I should try the story first.”" },
        { label: "Sweep the ledge with him", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "might", amount: 60 }, msg: "Two brothers, one pine branch, a great deal of arguing over technique. The ledge has never been cleaner." },
      ],
    },
    {
      li: 10000,
      title: "The Same Oath",
      text: "“Ten thousand li, Big Brother!” Lu Chen roars it at the cedar on the third bend so loudly that birds lift off three ridges away. Then he goes quiet, which is rare enough to be alarming. His sword tassel has grown into a rope of blue knots as thick as your wrist, with four red ones in it now. “Four wins,” he says. “In ten thousand li. Master would say I’m slow.” He grins. “Master never had a brother like you to lose to.” Then he kneels, the formal sword-errant’s kneel, one fist to the ground, and his voice goes stiff with how much he means it. “When Master died I swore I’d never call another man master. I haven’t. I won’t.” He looks up. “But I’ll walk beside you anywhere. Ten thousand more. Any road. That’s my oath, Big Brother, and it’s the same as the first.”",
      choices: [
        { label: "Raise him up as your equal", tone: "right", r: 2, qi: 80, trust: 8, msg: "You pulled him to his feet. He clasped your forearm, hard, and did not trust his voice for half a li." },
        { label: "Kneel and swear it back", tone: "demon", d: 1, r: 1, qi: 84, affection: 8, awe: 3, msg: "He stared, then laughed and wept at once, and the two of you knelt at the cedar like fools until a carter asked if you were well." },
        { label: "Race him for the fifth red knot", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "might", amount: 80 }, msg: "He lost. He tied a blue knot, grinning, and announced it the best one yet." },
      ],
    },
  ],

  hanfeng: [
    {
      li: 3000,
      title: "New Orders",
      text: "“Three thousand li, kid.” Han Feng says it at the Quartermaster, the boulder with the spare gourd in its hollow, and then does something new: he pours out the spare, all of it, onto the ground. “Sorghum for the dead,” he says. “Thirty-one cups a month for twenty years. Haven’t poured it for a while.” He looks at the dark patch in the dust. “Not because I forgot them. Because I don’t need to drown out the counting any more. I can just count.” He refills the gourd from the stream, plain water, and puts it back in the hollow. “Officer never lost a delivery,” he says. “New orders, Commander. Water. For the walking.” He taps it twice. “Heh. Wouldn’t have believed that, the day I climbed your stair.”",
      choices: [
        { label: "Count the thirty-one with him", tone: "right", r: 2, qi: 56, trust: 7, msg: "He named them, one by one, and you said each name back. Neither of you hurried." },
        { label: "“Next jar’s on me. The good one”", tone: "demon", d: 1, qi: 58, affection: 6, awe: 2, msg: "“Water,” he said firmly. “For the walking.” Then, after a moment: “Good one for the gate, mind. Heh.”" },
        { label: "Drink the water with him", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "ironbody", amount: 60 }, msg: "Cold, plain and clean. He made a face, drank it all, and said it was the worst ration he had ever enjoyed." },
      ],
    },
    {
      li: 10000,
      title: "Commander’s Share",
      text: "“Ten thousand li, kid.” Han Feng sits with his back to the Quartermaster and his gourd unopened in his lap, and for once he does not joke. “Thirty-one names on that stone at Black Reed Pass,” he says. “I used to think there’d be thirty-two one day. Mine. Last man of the company.” He turns the gourd over in his big hands. “Somewhere on this road I stopped thinking that. Started thinking there might be a lot of years first.” He pulls the stopper and pours the road its swallow, and then, carefully, a second beside it. “That’s yours,” he says. “Not for the dead. For the living. Commander’s share.” He hands you the gourd. “Old guard’s oath, kid. Day you need a pass held, any pass, any heaven, you send me. Ten thousand li says I’ll be there.”",
      choices: [
        { label: "Drink the commander’s share", tone: "right", r: 2, qi: 80, trust: 8, msg: "He watched you drink and nodded once, the nod that from him is a speech, and the old soldier’s grief went out of his shoulders." },
        { label: "“Then you hold the first one”", tone: "demon", d: 1, qi: 84, awe: 4, affection: 5, msg: "He grinned like a man twenty years younger. “Heh. Name it, Commander. I’ve waited all my life to hear it from someone worth it.”" },
        { label: "Pour a third swallow for him", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "ironbody", amount: 80 }, msg: "“For the living,” you said. He stared at it, then laughed, rough and warm, and drank to himself for the first time in twenty years." },
      ],
    },
  ],

  mingyue: [
    {
      li: 3000,
      title: "The Second Song",
      text: "Three thousand li, and Ming Yue has started a second walking song. She plays you its opening at the Low C Hollow, and the stone answers a fifth below, as it always does. “The first one was about the road,” she says, fingers resting on the strings. “This one’s about you. It keeps going places I didn’t plan.” She plays a phrase, stops, frowns. “There. That turn. I’ve rewritten it eleven times. Every time I play it, darling, it comes out sounding as if I want you.” A lazy shrug, entirely unbothered. “I’ve decided to stop correcting it. It’s accurate.” The new tuning peg is bright against the old wood. “I’ll finish it when it finishes,” she says. “Ten thousand li, perhaps. Will you still be listening?”",
      choices: [
        { label: "“Every bar of it”", tone: "right", r: 2, qi: 56, trust: 7, msg: "She played the turn again, the accurate one, and watched you the whole time she did." },
        { label: "Ask her to play the turn slower", tone: "demon", d: 2, qi: 58, affection: 8, msg: "She did. Much slower. The stone hummed it back, and then she put the pipa down altogether." },
        { label: "Hum the low C for her to tune to", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "rites", amount: 60 }, msg: "Your note was flat. She tuned to it anyway, and swore it was the truest she had ever heard." },
      ],
    },
    {
      li: 10000,
      title: "Sent",
      text: "Ten thousand li, and the second song is finished. Ming Yue plays it at the head of the ridge with the whole range for an audience: an unhurried thing in a low key, with a turn in the middle that makes your chest ache and an ending that does not so much resolve as come home. When the last note goes, the Low C Hollow, far below, hums it back. She lowers the pipa. “I used to write songs I never sent,” she says, as plain as you have ever heard her. “Years of them, in a lacquered box. I won’t do that again.” She takes your hand and lays it flat on the pipa’s body, so you can feel the strings still humming. “This one I’m sending. Every day. To the one it’s for.” A small, lazy smile. “You’re still a low C, darling. Everything in the song comes home to you.”",
      choices: [
        { label: "Ask her to play it once more", tone: "right", r: 2, qi: 80, trust: 8, msg: "She played it again, softer, for you alone, and the range kept quiet as if it knew it wasn’t invited." },
        { label: "Answer it the only way you can", tone: "demon", d: 2, qi: 84, affection: 9, msg: "The pipa went down in the grass. She laughed against your mouth. “That,” she said, “is the correct reply.”" },
        { label: "Write the song down for her", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "scribing", amount: 80 }, msg: "Your notation was terrible. She kept it anyway, folded small, inside the pipa where the old peg used to be." },
      ],
    },
  ],

  yaoling: [
    {
      li: 3000,
      title: "A Grove of Days",
      text: "Three thousand li, and Sunlight’s Patch is not a patch any more. Under the cedar on the ridge’s northern shoulder a ring of young lingzhi stands knee-high, glossy as lacquer, and between them grow saplings Yao Ling planted from seeds she found on the road, one from every journey. “Mm-hm! Three thousand li of seeds,” she says, delighted, walking you round them by name. “This one’s from the ford. This one’s from the inn with the awful soup.” She stops at the smallest. “And this is from the day you carried me when I turned my ankle and pretended it hurt more than it did.” She giggles. “It grew fastest. I think it knew.” Then, with that sudden three-hundred-year look: “When I’m very old, Sunlight, this will be a forest. And every tree will be a day with you.”",
      choices: [
        { label: "Plant a seed of your own among them", tone: "right", r: 2, qi: 56, trust: 7, msg: "She told you exactly how deep, and how far from the cedar, and whispered something to it in the old tongue when you were done." },
        { label: "“Then plant one every day”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "“Mm-hm! That’s the plan,” she said, and kissed your cheek, and went pink to the tips of her ears." },
        { label: "Water the smallest one", tone: "neutral", qi: 52, affection: 4, trust: 4, skillXp: { skill: "foraging", amount: 60 }, msg: "She watched you do it with enormous seriousness, then pronounced you a natural, which she says to no one." },
      ],
    },
    {
      li: 10000,
      title: "Counting Days",
      text: "Ten thousand li. Yao Ling announces it to the grove, to every tree by name, and it takes most of the afternoon. Then she sits down beside you among the roots. “I used to count people in leaves,” she says. “How many I liked, how many would go before me. It was a lot of leaves, Sunlight. It made me sad.” She takes your hand, turns it over and puts a single leaf in your palm, new and bright green. “I’ve stopped counting the going ones. Now I only count days.” She closes your fingers over it. “That’s ten thousand li of days. I’m a herb spirit; we last a very, very long while.” A small, fierce smile. “So you’d better, too. I’ve decided. Mm-hm. Don’t argue with a lingzhi.”",
      choices: [
        { label: "“I won’t. I’ll last”", tone: "right", r: 2, qi: 80, trust: 8, msg: "She made you promise it to the grove as well, tree by tree, and every tree, she said, agreed." },
        { label: "Keep the leaf over your heart", tone: "demon", d: 2, qi: 84, affection: 9, msg: "She watched you tuck it away and fell entirely quiet, which for her is like a festival falling silent." },
        { label: "Count the days with her, aloud", tone: "neutral", qi: 76, affection: 5, trust: 5, skillXp: { skill: "foraging", amount: 80 }, msg: "You got to forty before she fell asleep against your shoulder, still counting in her sleep." },
      ],
    },
  ],

  meiying: [
    {
      li: 3000,
      title: "I Stayed",
      text: "Three thousand li. At the lightning-split pine Mei Ying kneels and sweeps the needles back from the Fox’s Larder, and the larder has grown: a whole hollow of small kept things now, a skipping stone from every river, your old sash entire, a cracked teacup from the inn where it rained for three days. “I have opened it two hundred times,” she says. “I counted. Foxes don’t count, darling; I had to learn.” She sets a new thing among the rest: a scrap of paper in her own elegant, lying hand. You read it upside down. It says, in plain characters, I stayed. She covers the larder again. “Don’t make a fuss,” she says, with no flourish at all. “It’s only true.”",
      choices: [
        { label: "Add something of yours to the larder", tone: "right", r: 2, qi: 56, trust: 7, msg: "She inspected it like a jeweller, approved it, and buried it next to the note. “Now you have to come back for it too.”" },
        { label: "“So did I”", tone: "demon", d: 2, qi: 58, affection: 8, msg: "She stayed quiet and plain for a whole li, which frightens her more than any blade, and held your hand through all of it." },
        { label: "Let her steal something from you", tone: "neutral", qi: 52, affection: 4, trust: 4, stones: 60, msg: "She took your hairpin with a flourish, and it went into the larder, and she was smug about it for days." },
      ],
    },
    {
      li: 10000,
      title: "Long Enough",
      text: "Ten thousand li, and Mei Ying wants to show you something. At the shrine step where the theft game ends she lets every glamour fall: no beauty, no flourish, only the woman with the scar along her jaw and the one ragged silver-violet tail. Then, slowly, as you watch, something faint and blue begins to shine beside it: the ghost of a second tail, not yet grown, the first in two hundred years. “My grandmother said tails grow from contentment,” she says, very quietly. “Everyone thinks it’s power. It never was. It’s being happy long enough.” She looks at it over her shoulder as if she does not quite believe it. “Ten thousand li, little villain. That’s how long it takes, apparently.” She tucks herself against your side. “Don’t you dare leave before it finishes growing. I’ll know.”",
      choices: [
        { label: "“I’ll be here when it does”", tone: "right", r: 2, qi: 80, trust: 8, msg: "She did not answer. She only curled the real tail and the ghost of the other round your ankle, and stayed." },
        { label: "“Then I’ll make you happier. Faster”", tone: "demon", d: 2, qi: 84, affection: 9, msg: "“Oh, darling liar,” she purred, and then, very plainly, “please do,” and laughed at herself for saying it." },
        { label: "Watch the faint tail glow", tone: "neutral", qi: 76, affection: 5, trust: 5, stones: 120, msg: "It brightened while you watched. She noticed you noticing, and hid her face in your sleeve." },
      ],
    },
  ],
};
