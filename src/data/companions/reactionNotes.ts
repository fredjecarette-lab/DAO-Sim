// More reaction notes per companion: a failed breakthrough, coming home after days away and a
// guardian beaten (written with Gemini, Nov 2026; rewritten Dec 2026 so each note carries one piece of
// her life or the world, no two sharing an opening or punchline). Chosen in game/livingTogether.ts (queueReactions).

import type { StoryGate } from "../../game/storyGate";

export type ReactionVariantEvent = "breakthroughFailed" | "welcomeBack" | "guardianWon";

export interface ReactionNote extends StoryGate {
  event: ReactionVariantEvent;
  /** 1–3 sentences. *Actions in asterisks*, speech in “curly quotes”. */
  text: string;
  /** Private thought, one sentence, no quotes or asterisks. */
  thought: string;
}

export const REACTION_NOTES: Record<string, ReactionNote[]> = {

  linyue: [
    {
      event: "breakthroughFailed",
      text: "*A folded remedy slip waits under your cup, in Lin Yue’s small careful hand:* “Willow bark, two pinches. Lotus root, one slice, boiled soft... Fairy Yun Xi’s herbal says a recoil bruise sits in the lower channels for three nights, so I wrote three nights. Sorry, it’s a lot of paper.” *At the bottom, smaller:* “Please don’t skip the third night, Senior Brother.”",
      thought: "Gentle Dew can knit a bone in an hour but it can’t reach a channel slammed shut, so I write remedies instead and hate every one of them.",
    },
    {
      event: "breakthroughFailed",
      text: "“When my brother’s channels kicked back, I used to sit up with him... he was fourteen, and he threw the bowl at the wall.” *Lin Yue sets a fresh bowl down, carefully, just out of throwing range.* “You can throw this one if you like, Senior Brother. I made two.”",
      thought: "Feng-ge made me pay for every night I nursed him; this one only lets me stay, and says thank you, which is somehow harder.",
    },
    {
      event: "welcomeBack",
      text: "*Left on the desk: a pressed sprig of terrace mint, and a letter to Azure Mist she never sent.* “Dear Fairy, the new moon came and Senior Brother didn’t, and there’s nothing else to report except the mint, which bolted...” *Lin Yue snatches it back the moment she sees you holding it.* “That’s, um. That isn’t for you. Welcome home.”",
      thought: "I write to her every new moon, and this month every line came out about him, so I couldn’t send it.",
    },
    {
      event: "welcomeBack",
      text: "“Su Tang says I’ve been a little mushroom in a cellar all week... pale and damp and not talking.” *Lin Yue rubs her cheeks as if she could scrub the colour back into them.* “She’s wrong, Senior Brother. I talked. Mostly to your empty stool in the sickroom, but I talked.”",
      thought: "She only calls me Little Mushroom when she’s worried, and she said it nine times this week.",
    },
    {
      event: "guardianWon",
      text: "*Lin Yue ties a white thread around your wrist before she says a word, and knots it twice.* “In Azure Mist the healers do this for anyone who comes back from a beast-hunt... it means counted home. The Fairy tied one on me the winter I was nine, the day she took us in.” *Her fingers stay on the knot.* “There. You’re counted.”",
      thought: "I tied it loose enough to slip off, so he’d never feel bound by me, and then I watched to see whether he would take it off.",
    },
    {
      event: "guardianWon",
      text: "“Fairy Yun Xi taught me how to sit with someone who isn’t going to wake, Senior Brother.” *Lin Yue presses two fingers to your pulse and keeps them there.* “She never taught me what to say when he walks in whole. So... welcome back. That’s all I have. I’m sorry it’s so small.”",
      thought: "Today I learned the lesson she skipped: the hands shake afterwards, when the news is good.",
    },
  ],

  waner: [
    {
      event: "breakthroughFailed",
      text: "*Ye Wan'er has drawn the curtains and left one candle burning, the way a theatre dims for the interval.* “In my father the marquis’s house, a man who stumbled was finished by supper, my saint; his heirs could smell a limp through three doors.” *She sets the candle by your hand.* “Here the interval lasts as long as I say. I say all night.”",
      thought: "I learned to hide every bruise before I could read, and now I am guarding his as if they were mine.",
    },
    {
      event: "breakthroughFailed",
      text: "“I poisoned two suitors before I was twenty, {name}, and both of them looked healthier than you do now.” *Wan'er tips the plum wine back into its jar untouched and hands you a cup of water.* “No wine tonight. I only drink with men who can keep up.”",
      thought: "I watched two men die by my hand and felt nothing, and I cannot bear to watch this one wince.",
    },
    {
      event: "welcomeBack",
      text: "*Ye Wan'er is lounging on the gate steps, a scroll unrolled to its full length.* “My review of the season without you, my saint: the plot sagged, the lead was absent, and the only entertainment was Su Qingxue’s dawn sword forms, which I attended purely to criticise.” *She rolls it up with a snap.* “Every dawn. My notes are extensive.”",
      thought: "I did not go for the sword forms and I did not watch the road for him, and I am a splendid liar.",
    },
    {
      event: "welcomeBack",
      text: "“Did you know your east wall has a loose stone, three courses from the top, exactly where a lady’s foot would want it?” *Wan'er brushes moss from her slipper as if she used it an hour ago.* “I climbed in every night of your absence to make sure no one else had found it. Welcome home, {name}. I’m keeping the stone.”",
      thought: "The first night I climbed that wall I meant to ruin him, and now I climb it to make sure the room is still his.",
    },
    {
      event: "guardianWon",
      text: "“Elder Zhou of Azure Peak bet his best horse that the guardian would eat you, my saint; I know, because I took the bet in a veil and a borrowed name.” *Ye Wan'er jingles a bridle at you.* “The horse is in your stable. He doesn’t know who to be angry with yet. I intend to tell him at the worst possible moment.”",
      thought: "I bet on him under a borrowed name, and it is the first wager of my life I would have signed with my own.",
    },
    {
      event: "guardianWon",
      text: "*She dabs one fingertip of crimson rouge on your cheekbone before you can step away.* “Crimson Moon hunters wear the guardian’s blood there for a month, my saint, so the whole province knows whose kill it was.” *She steps back to admire it.* “Mine lasts until morning. Wear it to council and watch the elders count.”",
      thought: "Let them stare at the mark and know whose hand put it there; the kill was his, the mark is mine.",
    },
  ],

  qingxue: [
    {
      event: "breakthroughFailed",
      text: "“At Azure Peak every failed crossing is written in the Red Register, where the whole sect may read it.” *Su Qingxue lays her own brush on your desk, uncapped.* “I have four entries. You will have none. I have informed the outer disciples that tonight did not occur, Sect Master {surname}, and they believed me, because I do not lie.”",
      thought: "I have lied over soup and over a junior’s poetry, but never before in the Saintess’s voice, and I did it for him without a moment’s hesitation.",
    },
    {
      event: "breakthroughFailed",
      text: "*Su Qingxue speaks through your closed door, standing, by the sound of it, at full attention.* “I was six when I hid under the well-lid. My mother told me to count to a thousand and not come up until I heard her. I counted it nine times before the Azure Peak elders lifted the lid.” *A breath.* “I am good at waiting in the cold. Sleep. I will count.”",
      thought: "Sixteen years I kept that number to myself; it seemed a fair thing to give him on a bad night.",
    },
    {
      event: "welcomeBack",
      text: "“Snow-petal jasmine must steep in water that has only just stopped boiling, Sect Master {surname}. I made it every morning you were away, to practise.” *She pours. Her wrist is perfectly steady.* “It is now correct. I would like that noted, since there was no one here to note it.”",
      thought: "Nine pots poured into the herb beds, and the terrace keepers have asked why the jasmine is thriving out of season.",
    },
    {
      event: "welcomeBack",
      text: "*Su Qingxue is practising the mist-step on the gate stair and misses the last stone when she sees you.* “The Fairy of Azure Mist taught me that step when I was eight. I have not missed that stone since I was nine.” *She recovers her footing with great dignity.* “Welcome back. We will not discuss the stone.”",
      thought: "Thirteen years without missing it, and one glimpse of his travelling cloak undid it.",
    },
    {
      event: "guardianWon",
      text: "“The Azure Peak bestiary gives every guardian a page, and lists the disciples it killed beneath.” *Su Qingxue has copied this beast’s page in her own hand, and draws one clean line through its name.* “The elders keep those lists to frighten us into obedience, Sect Master {surname}. I am keeping this copy for another reason.”",
      thought: "I copied it so that somewhere there would be a record of him that no elder wrote.",
    },
    {
      event: "guardianWon",
      text: "“Bai Ruoxi and I watched from the arena wall. Neither of us spoke; we never do.” *Su Qingxue bows a fraction deeper than courtesy requires.* “Afterwards she said, ‘Clean.’ I said, ‘Yes.’ Between the two of us, Sect Master {surname}, that was a speech.”",
      thought: "Ruoxi caught me smiling, and for once she did not challenge me over it.",
    },
  ],

  shenlian: [
    {
      event: "breakthroughFailed",
      text: "“My master, Ling Su, said a recoil is the furnace telling you the fire was honest and the vessel wasn’t ready.” *Shen Lian works a warm salve into the hollow under your ribs, slower than any salve requires.* “She also said patients who scowl heal crooked, child. So stop it. I can feel it through the skin.”",
      thought: "Since he came I quote Ling Su the way other women hum, and today it was over his ribs.",
    },
    {
      event: "breakthroughFailed",
      text: "*A tray arrives with three phials, labelled in Shen Lian’s quick, scandalous hand: ‘Drink.’ ‘Drink after.’ ‘Do NOT drink. Rub in, slowly, and think of me.’* *Under the tray:* “Every border village in the south taught me that headmen take their medicine better with instructions they can laugh at, little Sovereign. You’re no headman. Laugh anyway.”",
      thought: "I wrote the third label to make him smile, and then spent an hour wishing I were the one doing the rubbing.",
    },
    {
      event: "welcomeBack",
      text: "“I sent Gu Wen my best pill and my worst insult while you were gone, child; it’s what I do when I’m bored.” *Shen Lian takes your chin and turns your face to the window light, unhurried.* “He sent the pill back with a note that said ‘Hm.’ All those letters, and that man still won’t fight properly. You will, won’t you?”",
      thought: "Two men on this mountain answer me back, and he’s the one who colours when I take his chin.",
    },
    {
      event: "welcomeBack",
      text: "*Shen Lian is sitting on your desk with a ledger titled, in large letters, HAN FENG’S LIVER: A TRAGEDY.* “Your absence left me nothing to study but an old soldier’s drinking, little Sovereign, and I have filled forty pages.” *She tosses it aside.* “Sit. I want a better subject.”",
      thought: "Forty pages on a liver, because every time I put the brush down I started a page on him instead.",
    },
    {
      event: "guardianWon",
      text: "“A guardian’s core is wasted in a furnace with one pair of hands, child. My master and I proved it: two breaths, one fire, triple the yield.” *Shen Lian turns the cold core over in her palm and looks at you across it.* “The Sanctuary burned my notes for that. I remember every line. Bring me the next one, and we’ll discuss who breathes first.”",
      thought: "They called it indecent; I call it the only honest way to share a fire, and I would very much like to show him.",
    },
    {
      event: "guardianWon",
      text: "*Propped against a jar of bruise salve, in Shen Lian’s quick hand:* “Yao Ling ran in shrieking that you’d killed a guardian, then cried because it was old. She’s older than it was, the hypocrite.” *Under it:* “I’ve put her to bed. The salve is for you. The scolding is for later, when I can do it properly, with my hands.”",
      thought: "My disciple wept for the beast and I kept my eyes dry until the door shut, which is the only real difference between a teacher and a student.",
    },
  ],

  ruoxi: [
    {
      event: "breakthroughFailed",
      text: "“My grandmother failed her crossing at forty. She went out to the glacier and broke it with her bare palm, one crack a day, for ninety days.” *Bai Ruoxi drops a dry cloth on your knee.* “That is how the Shattered Glacier art began. You get one night. Then you start cracking.”",
      thought: "Grandmother is the one thing I say more about than I mean to, and only ever to him.",
    },
    {
      event: "breakthroughFailed",
      text: "*A slip of paper is wedged in your door, in Bai Ruoxi’s square hand:* “Losses this year. Me: two. You: one. Qin Shuang: eleven, if she is honest, which she is not.” *Below:* “Do not make it two. I will not spar a man who is ahead of me in losses.”",
      thought: "I wrote her name only so the list would look like a joke and he would not see I was counting his.",
    },
    {
      event: "welcomeBack",
      text: "*Bai Ruoxi sends a junior up instead of coming herself; the boy recites it from memory, sweating.* “Senior Sister says: the arena floor is resanded, the old guard owes her three bouts, and you are late by nine mornings.” *He swallows.* “She also said, ‘Tell him I said nothing else,’ Sect Master. So. She said nothing else.”",
      thought: "Sending the boy meant I did not have to choose my face.",
    },
    {
      event: "welcomeBack",
      text: "“Frostveil smiths quench a blade in snowmelt twice, then leave it a night in the cold to see whether it cracks.” *Bai Ruoxi hands back your sword, cleaned and oiled past what you left it.* “Yours sat in the cold all week. It did not crack.” *Her mouth almost moves.* “Good steel. I checked. Daily.”",
      thought: "Daily, because the oiling was the only part of the morning that was his.",
    },
    {
      event: "guardianWon",
      text: "“Fourteen duels in Frostveil since I was a girl, seven won, seven lost. I never once wanted to be the one watching.” *Bai Ruoxi frowns at you as if you have cheated.* “Today I watched. It was worse than losing. Next guardian, I stand on your left.”",
      thought: "Watching him fight taught me something no duel did, and I am not going to tell him what it was.",
    },
    {
      event: "guardianWon",
      text: "*Bai Ruoxi chalks a tally on the arena wall, then turns.* “Three exchanges. One feint. No wasted step.” *She rubs the tally out with her sleeve.* “The Bai elders would have written that down and given it to a stranger. I am keeping it.”",
      thought: "Some strengths should belong to the people who earned them, and his will, while I am alive to guard it.",
    },
  ],

  qingcheng: [
    {
      event: "breakthroughFailed",
      text: "“For nine years I copied the Patriarch’s ledgers by one low lamp, Sect Master, and the one rule I learned is that a column which won’t balance tonight is only a column you haven’t finished.” *Gu Qingcheng rolls back her phoenix sleeves like a clerk settling in.* “I’ll sit up with it. I know the hour well.”",
      thought: "I swore I would never sit up under a clerk’s lamp again, and here I am doing it for him by choice.",
    },
    {
      event: "breakthroughFailed",
      text: "*A note sealed in plain wax, not red silk:* “The morning after my sixteenth birthday I was given away to buy someone a decade of peace. The Empress still celebrates the wrong day.” *Below:* “I tell you so that you know I can tell a bad night from a lost life, Sect Master. This is a bad night.”",
      thought: "I have sold every secret I own except that one, and I gave it to him for nothing.",
    },
    {
      event: "welcomeBack",
      text: "“Su Tang had her first lesson in pricing secrets while you were away: by the fear of the man who wants one kept.” *Gu Qingcheng taps her red-silk ledger.* “She asked what yours would fetch. I told her I had no figure. She wrote that down, Sect Master. She’s learning.”",
      thought: "No figure, because any figure I wrote would be the price at which I’d part with him.",
    },
    {
      event: "welcomeBack",
      text: "“In the Metropolis a trading house keeps an absent partner’s chair empty, Sect Master. If anyone sits in it, his credit is called in by morning.” *Gu Qingcheng nods to the empty chair beside hers, its cushion uncreased.* “Three men tried to sit there this week. I called in all three.”",
      thought: "I have never kept a chair for anyone before, not even for myself.",
    },
    {
      event: "guardianWon",
      text: "“The Tribunal’s oldest ledgers priced a guardian’s death in years of lifespan, Sect Master; I copied the rate myself, eleven years a beast.” *Gu Qingcheng makes the entry in red silk thread rather than ink.* “Heaven paid them for every one. You did it for nothing and gave the valley its road back. I prefer your accounts.”",
      thought: "Nine years of copying what killing earned Heaven, and here is a man who never sends it the bill.",
    },
    {
      event: "guardianWon",
      text: "*A Phoenix Pavilion cipher arrives which decodes, after some work, to:* “Bought: every rumour of your guardian in the lower city. Resold: the true version, at a premium. Profit: considerable.” *A second line, not in cipher at all:* “Unhurt? Answer this one plainly. I won’t sell it.”",
      thought: "I can price anything in that city except the quarter-hour I spent waiting for the runner to say he was whole.",
    },
  ],

  sutang: [
    {
      event: "breakthroughFailed",
      text: "“The aunties at the teahouse where I was left as a baby swore a bad night takes three cups: one to warm you, one to cry into, one to sleep on.” *Su Tang sets all three in a row by your hand.* “I’m not keeping track of which one you use for what. That part’s free. Everything else costs.”",
      thought: "First time in my life I’ve poured three cups and not wanted to know the secret behind them.",
    },
    {
      event: "breakthroughFailed",
      text: "*Overheard at the Spirit Kitchen hatch, Su Tang to a knot of outer disciples:* “Recoil? What recoil? The Sect Master was rearranging his meridians on purpose, the way you move furniture. You’ve never heard of that?” *A pause.* “Then you don’t know much. Shoo.”",
      thought: "Half the mountain will be rearranging its meridians by the next market day, and not one of them will know he was hurt.",
    },
    {
      event: "welcomeBack",
      text: "“Three cups a whisper, five for an elder’s: that was my rate for years, and the rate never once went down.” *Su Tang tucks her arm through yours on the stair, chattering.* “All week people asked me where you’d gone, and I could’ve made a fortune, and I didn’t know. Worst week of business I’ve ever had.”",
      thought: "The one week the truth would have sold, I didn’t have it, and not having it was worse than being poor.",
    },
    {
      event: "welcomeBack",
      text: "*Su Tang’s ribbon today is a violent shade of persimmon, and she points at it as you come through the gate.* “I wore the ugliest one I own every day you were away, so the gate watch would ask, so I could say it’s for luck, so they’d stop asking where you were.” *She beams.* “It worked. Mostly. Can I take it off now?”",
      thought: "It was the ribbon Lin Yue gave me when I turned sixteen, and I’d have worn it a month.",
    },
    {
      event: "guardianWon",
      text: "“Han Feng tipped me a whole silver bit when the news came down, Sect Master. A whole one! He tips well, but not that well.” *Su Tang shows it to you, then presses it into your palm.* “It’s yours really. He was drinking to you. I just happened to be holding the jug.”",
      thought: "I’m keeping the jug, though; the jug’s mine, and he drank from it after.",
    },
    {
      event: "guardianWon",
      text: "*A sheet of gossip in Su Tang’s round hand, headed WHAT QINGYUN BORDER MARKET IS SAYING:* “One: you killed it with one hand. Two: you killed it with no hands. Three: it surrendered and you made it tea.” *At the bottom:* “I started number three. It’s my favourite. Come home and tell me which one is true.”",
      thought: "I don’t want to know which one is true; I want him at my table long enough to tell me.",
    },
  ],

  luchen: [
    {
      event: "breakthroughFailed",
      text: "*Lu Chen stands guard outside your door with a scruffy yellow dog sitting beside him at perfect attention.* “Master always fed a stray on bad nights, Big Brother. He said a dog at the door keeps the worst dreams out.” *The dog sneezes.* “This is Gate Lion. I named him myself, not Lucky; we don’t say lucky up here. He’s on watch too!”",
      thought: "Master would have liked Big Brother, and Big Brother would have let Master feed every stray on the mountain.",
    },
    {
      event: "breakthroughFailed",
      text: "“Master lost a duel to a boy who needed a famous first kill, Big Brother. He never got up from that one.” *Lu Chen’s voice is quiet for once, and very formal.* “You got up from this one. I only wanted to say that I saw it. That’s all. I’ll go now.”",
      thought: "I have never been so glad to watch someone fall, because he fell and stayed with us.",
    },
    {
      event: "welcomeBack",
      text: "“Han Feng made me carry the training stones up the gate stair the whole time you were gone, Big Brother! He said it was so I’d learn how heavy the mountain gets when you’re not on it!” *Lu Chen flexes, delighted.* “I think he was joking. My arms think he wasn’t.”",
      thought: "He said it gruffly, but he walked down to meet the road every evening too.",
    },
    {
      event: "welcomeBack",
      text: "*There is a fresh notch cut into the frame of your hall door, at about shoulder height.* “Sword-errants mark the door of any house that keeps them safe, Big Brother {surname}!” *Lu Chen beams at it.* “Master left notches in half the inns of the Nine Provinces. I waited all week to cut one here. I hope that’s all right. It’s quite a deep one.”",
      thought: "Master’s notches were all in other people’s doors; mine is in a door I mean to keep.",
    },
    {
      event: "guardianWon",
      text: "“The farmers below the ridge came up to thank you, Big Brother, with eggs!” *Lu Chen holds out the basket like a trophy.* “Master always said a real hero gets paid in eggs. I never believed him. There are twenty-two. I counted twice!”",
      thought: "Master was right about the eggs, and about everything else, and I wish he could see who proved it.",
    },
    {
      event: "guardianWon",
      text: "*Lu Chen has carved a crude wooden guardian and set it on the arena rail, a tiny wooden sword stuck in its side.* “For the juniors, Big Brother! So they know what it looked like!” *He hesitates.* “I made its face meaner than it probably was. Is that cheating? Master said heroes shouldn’t exaggerate. It’s only a little mean.”",
      thought: "I want the juniors to grow up believing every beast can be beaten, the way Master made me believe it.",
    },
  ],

  hanfeng: [
    {
      event: "breakthroughFailed",
      text: "“Imperial guard rule, Commander: a man who takes a bad fall gets told a story with no dead in it.” *Han Feng settles on your doorstep with the gourd corked.* “I only got the one. The prince’s warhorse ate a general’s tent, flaps and all, the week before Black Reed Pass. We laughed till we wept. Heh. Go to sleep before I tell you the rest.”",
      thought: "That was the last week all thirty-one of them laughed, and it’s still the best story I own.",
    },
    {
      event: "breakthroughFailed",
      text: "*A message in Han Feng’s cramped soldier’s hand, mostly crossed out:* “Kid. Asked the little healer what you need. She said rest, no wine. Asked again. Same answer.” *Below:* “So no wine. Drinking your share for you, out of loyalty. Heh.”",
      thought: "I asked her three times, hoping one answer would give me something to fix, and when none did I sat by his door instead.",
    },
    {
      event: "welcomeBack",
      text: "“Had ribs on the spit three nights running waiting on you, kid. Third night I gave ’em to Lu Chen.” *Han Feng thumps a fresh rack down on the table between you.* “Fourth night’s yours. Boy near cried over the third, he was that grateful. Don’t you cry. Heh.”",
      thought: "Old habit from the guard: you keep a man’s portion hot until you know he isn’t coming, and I wasn’t ready to know.",
    },
    {
      event: "welcomeBack",
      text: "*You find Han Feng at the Grand Mountain Gate, scratching at the post with his knife.* “Cut thirty-one marks into a post at Black Reed Pass once, Sect Master, one for every man who didn’t walk back.” *He shows you the gate post: a single mark, freshly crossed through.* “Started one for you, just in case. Crossing it out. Feels good.”",
      thought: "Thirty-one marks I could never cross out, and this one I could, and I nearly laughed out loud at the gate.",
    },
    {
      event: "guardianWon",
      text: "“Saw a prince take the credit once for a fight thirty-one men died winning. I broke his jaw for it.” *Han Feng sets a full jug down beside you, cork already pulled.* “You took a guardian yourself and sent the valley folk home first. Nobody’s jaw needs breaking tonight. Drink, Commander. That’s rare.”",
      thought: "Twenty years of wanting a commander worth the guard I used to be, and he turned up looking like a boy.",
    },
    {
      event: "guardianWon",
      text: "*Han Feng’s idea of a speech: a whole roast leg on a spear, planted upright in the arena sand.* “Full belly holds the line, Sect Master. Old guard saying.” *He saws off the first cut for you.* “Bai Ruoxi wanted the first slice. Told her the man who held the line eats first. She sulked. She’s learning.”",
      thought: "That girl will be the best of us one day, and I want her to learn it from watching him eat first.",
    },
  ],

  yunxi: [
    {
      event: "breakthroughFailed",
      text: "*A letter folded around a single dried lotus seed, in her unhurried hand.* “When the boy I raised drained my lotus spring, Sect Master, it lay dry a whole year, and I believed it would never run again.” *Further down the ink is paler, as if she paused to brew tea:* “It runs. Plant the seed if you like. It is from the first flower after.”",
      thought: "I have never told anyone how long I sat beside that dry spring, and I almost wrote down the number of days.",
    },
    {
      event: "breakthroughFailed",
      text: "*The mist arrives before the letter, and her voice in it, close as a cool hand at your temple.* “Every generation in the valley calls me the Fairy and asks me for rain. None of them ask how I am.” *A gentle irony.* “So I shall not ask how you are, Sect Master. I shall simply tell you that I know, and that I am staying until the mist lifts.”",
      thought: "I have spent a century being asked for things, and it is strange how much I want to be asked for this.",
    },
    {
      event: "welcomeBack",
      needs: ["linyue"], text: "*Fairy Yun Xi has already gone back to the valley by the time you reach the gate; she has left a letter pinned beneath a tortoiseshell comb.* “I came to braid Little Yue’s hair, as I do each season, and we did it on your gate step, both of us watching the road and neither saying so.” *Below:* “Next season, be home. I braid better sitting down.”",
      thought: "I raised her to be braver than I am, and today she watched the road openly while I pretended to watch her hair.",
    },
    {
      event: "welcomeBack",
      text: "“In the valley we roast lotus seeds in the shell for travellers, Sect Master, and they crack one open on the day they come home; if it is sweet, the road was kind.” *A paper twist of them comes with the letter.* “I roasted these the day you left. Tell me whether they are still sweet. I have been wondering for days.”",
      thought: "Any traveller could tell me whether the road was kind; his answer is the only one I want.",
    },
    {
      event: "guardianWon",
      text: "*A mist-courier from the valley brings a short letter and a longer postscript.* “The guardian is dead, the passes are quiet, and I thank you on behalf of every terrace I keep.” *The postscript:* “Chi Lian has written to tell me she taught you everything you know. I have written back that it must have been a very short lesson. Please do not correct either of us.”",
      thought: "She will be furious, she will answer within the hour, and I find I am looking forward to it.",
    },
    {
      event: "guardianWon",
      text: "“For a hundred years I have walked the passes at dusk, Sect Master, counting the beasts that came down.” *The brushwork of her letter is unusually loose.* “Tonight I walked them and counted none, and turned back early, and sat on my terrace doing nothing at all. I had forgotten how. Thank you for reminding me.”",
      thought: "Doing nothing on my own terrace felt so indulgent that I made the tea twice, only to have something for my hands.",
    },
  ],

  mingyue: [
    {
      event: "breakthroughFailed",
      text: "“On the boat on the Crimson river, when a girl came back from a bad night, the older girls didn’t ask; they played her the slow piece in D, very badly.” *Ming Yue tunes a string down and plays it, very badly, on purpose.* “Tradition, darling. You’re allowed to laugh. That’s the cure.”",
      thought: "The girl who taught me that piece played it worst of all, and I still can’t play it well without thinking of her.",
    },
    {
      event: "breakthroughFailed",
      text: "*Ming Yue lays her ear lightly between your shoulder blades, as if listening for a crack in a sounding board.* “Everyone lies about how much it hurts, darling, and I can hear it, like a string half a tone flat.” *She sits back.* “You’re only a quarter-tone flat. I’ll allow it. Now say it’s fine again, so I can hear you lie properly.”",
      thought: "His lies are kinder than most men’s truths, and I still won’t let him tell them to me.",
    },
    {
      event: "welcomeBack",
      text: "“Chi Lian pays me a pearl for every song at her springs, darling.” *Ming Yue tips a small heap onto your desk.* “I sang there four nights while you were gone, because this mountain was too quiet to practise on. Count them. That’s how many songs I didn’t want to sing to anyone else.”",
      thought: "The demoness asked why every song I chose had an empty bar in the middle, and I told her it was the fashion.",
    },
    {
      event: "welcomeBack",
      text: "*Su Tang, passing you on the stair, murmurs it behind her hand:* “She wrote you a song while you were gone and won’t send it, Sect Master. Ask her about the drawer.” *From the roof, Ming Yue’s voice, lazily:* “I heard that, little bird. Come up, darling. You can hear it. Once.”",
      thought: "That drawer has never opened for anyone, and I am letting him hear the one song in it that is easy to sing.",
    },
    {
      event: "guardianWon",
      text: "“For once, darling, Bai Ruoxi’s clanging stopped mid-practice, and I heard the whole mountain hold one note.” *Ming Yue hums it for you: low, long, steady.* “That’s you, by the way. I’ve been hunting for it on the pipa for a year. Today I think I heard what it’s for.”",
      thought: "His note has no bottom; I keep reaching for it and finding more string, and I am beginning not to mind the fall.",
    },
    {
      event: "guardianWon",
      text: "“Every hero I ever sang for had a sour note in his victory, darling; Chu Tianming’s was so flat the dogs left the room.” *Ming Yue plucks one string, clear as rain on a bell.* “Yours rings true. It’s terribly unfashionable. I may have to change genres.”",
      thought: "I don’t trust anything that sounds that clean, and I trust him, and I haven’t worked out what that says about me.",
    },
  ],

  huaqian: [
    {
      event: "breakthroughFailed",
      text: "*A bowl of something black and bitter waits on your sill, with a slip in plum-blossom ink:* “Shen Lian’s. For bruises. Tastes like mine.”",
      thought: "Shen Lian’s bitter root is the taste of my own worst nights, and I gave him half of it without a second thought.",
    },
    {
      event: "breakthroughFailed",
      text: "*A voice from the dark corner, its owner unseen:* “Guild rule. Wounded target: wait.” *Silence, then:* “Not a target. Waiting anyway.”",
      thought: "The Pavilion taught me to wait for a man to weaken; it left out what the waiting is for once you want him strong.",
    },
    {
      event: "welcomeBack",
      text: "*Hua Qian is on the beam above your desk, and her sleeve has slipped back from the old number inked on her wrist.* “Pavilion’s mark. Age six.” *She tugs the sleeve down.* “Nine nights. My name went unused. Say it.”",
      thought: "At six they inked a number on me, and all I wanted this week was to hear two syllables in his voice.",
    },
    {
      event: "welcomeBack",
      text: "“Lu Chen fretted. Whole week.” *Hua Qian drops a pair of boots by your door, his, and turns one over: empty.* “No flies in them. Felt cruel.” *A flicker that might be a smile.* “Resuming tomorrow.”",
      thought: "Strange week: I spared the boy his flies, and myself nothing at all.",
    },
    {
      event: "guardianWon",
      text: "*A throat-petal blade lies across your pillow, hilt towards you, its edge wrapped in silk.* *On the silk, in plum-blossom ink:* “Mine. Second best. Keep it near.” *Below:* “Saw the cut. Wouldn’t change it.”",
      thought: "Assassins never give away a blade; in the Pavilion it is the nearest thing to giving away a name.",
    },
    {
      event: "guardianWon",
      text: "*A Blood-Lotus cipher has been pinned to your sleeve without your noticing.* *Xie Wuyou decodes it for you at breakfast, reading it out with growing delight:* “‘Whole. Good. Next time, two blades.’” *He folds it.* “My lord, by Blood-Lotus standards I believe that is a proposal.”",
      thought: "Two blades means I fight at his side; the fan-scholar can call it what he likes, and he is not entirely wrong.",
    },
  ],

  xiewuyou: [
    {
      event: "breakthroughFailed",
      text: "“The Annals of Ash say: ‘A general who loses a hill on the first day has learned its slope; the one who takes it has only learned the view.’” *Xie Wuyou pours bitter oolong and sits down facing the open door, as he always does.* “I invented that one just now, my lord. It is still true.”",
      thought: "I sat facing the door, as I have for twelve years, and could not tell you who passed through it. I was watching his pallor.",
    },
    {
      event: "breakthroughFailed",
      text: "*Folded into the shape of a weiqi stone, a note in an exquisite scholar’s hand:* “In the Ledger of Fortunate Men I recorded every lucky youth’s climb, my lord. Not one of them ever failed a crossing. I came to think it was their great weakness.” *Below:* “You have now failed one. You are, at last, unfortunate. Welcome to the better company.”",
      thought: "My wife used to say failure was the only subject I ever studied honestly, and I wish she could have met the man I study now.",
    },
    {
      event: "welcomeBack",
      text: "“When I burned the old Imperial archive, my lord, the one thing I regretted was the smell of the paper.” *Xie Wuyou hands you a fresh stack of reports, the ink still sharp.* “So I have made you a small archive of your absence: every day, every move on the board. Burn it if you like. I kept a copy in my head.”",
      thought: "No lord was ever to have records from me again, and I kept these for him without being asked.",
    },
    {
      event: "welcomeBack",
      flag: "ms_xiewuyou_4",
      text: "“Sit, brother in ink; the board is as you left it.” *Xie Wuyou has kept the weiqi game you abandoned, and beside it a sheet listing every move he was tempted to play for you.* “Forty-one temptations. I resisted all of them. You may admire my restraint; no one else on this mountain would understand it.”",
      thought: "A man who leaves his unfinished game in my keeping trusts me further than any court ever did.",
    },
    {
      event: "guardianWon",
      text: "“Every lucky youth in my Ledger of Fortunate Men who slew a guardian, my lord, found a treasure in its belly and a beauty weeping in its cave.” *Xie Wuyou unfurls his fan, delighted.* “You found neither. You found a tired beast and a valley that can graze its mules again. I have opened a new ledger for that. It is very short.”",
      thought: "One entry, one name, and a great deal of white paper I intend to fill.",
    },
    {
      event: "guardianWon",
      text: "“Ye Wan'er and I wagered on how you would do it, my lord. I said a feint, then the throat.” *Xie Wuyou snaps his fan shut.* “She said you would simply walk up and do it plainly, because plain things frighten Heaven most. I have lost a jade fan-weight to a woman who does not even play weiqi.”",
      thought: "I would gladly lose every wager under Heaven to be proven wrong in his favour.",
    },
  ],

  chilian: [
    {
      event: "breakthroughFailed",
      text: "*A letter from the Gorge, the brush pressed hard and then, near the end, much lighter.* “My mother broke herself on a crossing chasing an old woman’s legend, boy, and at fifteen I swore never to chase anything.” *The lighter part:* “You aren’t chasing. You’re climbing. Rest, and climb again. I will not lose another one to a ledge.”",
      thought: "I wrote another one and could not scrape it out of the paper, so I sent it and let him read what I meant.",
    },
    {
      event: "breakthroughFailed",
      text: "“Six sects on my borders, boy, and every one of them will hear by morning that the man I favour stumbled.” *Chi Lian’s seal is stamped so hard it has cracked.* “So I have sent each of them a jar of my reddest wine and no message at all. Let them spend the night wondering what I’m celebrating.”",
      thought: "Three centuries of keeping wolves charmed, and the cleverest trick I know is still a jar of wine and silence.",
    },
    {
      event: "welcomeBack",
      needs: ["yunxi"], text: "“Yun Xi sent me a note saying she hoped your absence was restful for you.” *Chi Lian’s letter is all steam and fury.* “I sent back that I hoped her mist was keeping her warm. Between neighbours, boy, that is a declaration of war. Come home properly, so the two of us can stop being civil.”",
      thought: "A century of polished insults with that woman, and the only thing we ever agreed on was missing him.",
    },
    {
      event: "welcomeBack",
      text: "*A courier in red livery brings the Gorge’s seal and a few lines.* “The steam over my deepest spring talks when the Gorge is too quiet, boy. It was very talkative this week.” *Below, crossed out and rewritten:* “I didn’t answer it. Come and be noisy at me instead.”",
      thought: "In three hundred years one man has heard that the steam talks, because he is the one who wouldn’t ask whose voice.",
    },
    {
      event: "guardianWon",
      text: "“Ming Yue sang your guardian at my springs last night, boy, a song she wrote in one afternoon.” *Chi Lian has enclosed a single pearl.* “I pay her a pearl a song. This one is yours. You did the hard part; she only made it rhyme.”",
      thought: "Three hundred years of paying for songs, and I would have paid her double to sing that one twice.",
    },
    {
      event: "guardianWon",
      text: "“Do you know why the Gorge’s demons bow to me, boy? Not because I’m strong. Because I have never once looked away first.” *Chi Lian’s brush has nearly torn the paper.* “When they told me about your guardian I stared at the messenger until he blinked. I wanted you to know I was still winning something today.”",
      thought: "If he were in front of me I would lose that contest, and that will never go in a letter.",
    },
  ],

  zhaolinyu: [
    {
      event: "breakthroughFailed",
      text: "“In my Ledger of Impossible Luck, Sovereign, every lucky boy’s line goes up and never down. I stopped trusting a line like that at nineteen.” *Zhao Linyu clicks one bead back on her abacus.* “Yours went down tonight. Noted. It’s the most honest entry I’ve made all year.”",
      thought: "A man whose line can dip is a man Heaven isn’t carrying, and I would rather back that than any miracle.",
    },
    {
      event: "breakthroughFailed",
      text: "*Bai Zhan, at your door with a tray, delivers her message word for word and perfectly flat:* “The Lady says: ‘Tell him a bad quarter is not a ruin, tell him I said so twice, and do not tell him I went down to the kitchen myself.’” *He sets down the honeyed ginger tea.* “She went down to the kitchen herself.”",
      thought: "I should have known he would tell; he has never once kept a secret that would make me look kinder.",
    },
    {
      event: "welcomeBack",
      text: "“At the Golden Vault we never open a lot before its owner comes to claim it, Sovereign. Bad luck, and worse manners.” *Zhao Linyu sets a sealed, gilded box squarely on your desk.* “This came for you on the third day. It’s been driving me mad. Open it, please, before I call it a debt and auction it.”",
      thought: "I stared at that box for days and never touched the seal, which is more restraint than I have ever shown a man.",
    },
    {
      event: "welcomeBack",
      text: "“Feng Zhi raised the harbour tariff the day you left, Sovereign, and lowered it the day she heard you were back.” *Zhao Linyu’s abacus clicks twice, sharply.* “I’ve entered it in my ledger under royal sulking. There’s a column beside it for mine. Let’s call it… sentimental expenditure.”",
      thought: "My column is longer than hers, and I will deny it to my last coin.",
    },
    {
      event: "guardianWon",
      text: "“My father once sold a cracked cauldron cheap at the Vault; the year after, a lucky boy found a phoenix sleeping in it.” *Zhao Linyu sets a single guardian scale on her balance and reads the weight aloud.* “This one I’m pricing honestly, Sovereign. Nobody gets it cheap. Not even Heaven.”",
      thought: "Every treasure that left Father’s vault for nothing came back to ruin him; this one stays with the family I am choosing.",
    },
    {
      event: "guardianWon",
      text: "*A sash arrives, embroidered in gold thread with a small, slightly crooked beast whose head has been neatly severed by one stitch.* “I embroidered this myself while the news came in, Sovereign. Don’t laugh at the legs.” *Below:* “Nine hours. Let’s call it the most expensive thing I’ve ever made by hand.”",
      thought: "I have priced silk all my life, and I had no idea what nine hours of thinking about one man would cost until I paid it.",
    },
  ],

  liuqing: [
    {
      event: "breakthroughFailed",
      text: "“Madam Rong used to say a body after a bad night wants three things and asks for none of them.” *Liu Qing ticks them off on ringed fingers.* “Hot water, a closed door, and someone humming outside it. Shall we say I’m the someone, patron?” *She hums. The door stays closed.*",
      thought: "I hummed outside a hundred doors on that boat, and none of them belonged to anyone I would have chosen.",
    },
    {
      event: "breakthroughFailed",
      text: "“Zhao Linyu asked me what news of your stumble would fetch in the Metropolis, patron. She meant it kindly; she wanted to buy it up before anyone else could.” *Liu Qing hums.* “I told her I’d already sold it. To no one. For nothing. It’s the worst bargain I’ve ever made, and I’d make it again.”",
      thought: "I have sold a thousand secrets and kept exactly two, and his makes three.",
    },
    {
      event: "welcomeBack",
      text: "“Three things I learned while you were away, patron.” *Liu Qing counts them off.* “The new pavilion envoy lies when he smiles. Gu Qingcheng cheats at cipher-dice. And the Metropolis is very dull when I’ve no one worth reporting to.” *A soft hum.* “Only one of those was worth the trip.”",
      thought: "I listed three because I always list three, and the third was the only one I meant.",
    },
    {
      event: "welcomeBack",
      text: "*On your desk, a small sealed contract in Liu Qing’s elegant hand: Bearer is owed one evening, terms to be set by the bearer.* “I bought my own contract four years ago, patron, and swore I’d never write another.” *Beneath:* “That one doesn’t count. I wrote it for you.”",
      thought: "The last contract I wrote freed two of us; this one binds no one, and still my hand shook signing it.",
    },
    {
      event: "guardianWon",
      text: "“Courtesans are flatterers by trade, the Snow Queen once told me, patron.” *Liu Qing lifts a porcelain flask toward the ridge.* “So I’ll say it plainly, without a single flourish, to prove her wrong: that was well done. ...You see? It tastes terrible. I’ll go back to flattery after this cup.”",
      thought: "Plain praise felt like stepping out of my robe in public, and I would do it again for him.",
    },
    {
      event: "guardianWon",
      text: "“I sold the hunters’ guild that beast’s habits last spring, patron: where it drank, when it slept.” *Liu Qing hums, displeased.* “Three of them died on that information. I was never going to sell it to you. You went anyway and needed none of it.” *She presses the unsold scroll into your hand.* “Have it free. A souvenir.”",
      thought: "I have never once given information away, and I gave him the one scroll whose price I couldn’t stomach.",
    },
  ],

  baizhan: [
    {
      event: "breakthroughFailed",
      text: "*Bai Zhan leaves a wrapped stone, hot from the hearth, inside your door.* “Frontier trick. Winter campaign, we slept on these.” *A nod.* “Lost the feeling in my leg on one. Kept it under me anyway. Warm’s warm, Captain.”",
      thought: "The leg never came right, and the stone did its job anyway, and so will he.",
    },
    {
      event: "breakthroughFailed",
      flag: "bond_baizhan_complete",
      text: "“Ke’s last letter. You read me the whole of it once. Remember the line before he signed it?” *Bai Zhan sits on your step, the spear laid flat beside him.* “‘Road’s long, big brother. Walk it slow.’ Carried that line against my chest ten years and couldn’t read it.” *A nod.* “Road’s long, Brother. Walk it slow. That’s all.”",
      thought: "Ke put the thing I say most at the bottom of his last letter. I said it ten years without knowing whose it was.",
    },
    {
      event: "welcomeBack",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan is waiting with your horse saddled backwards, facing home.* “Old cavalry custom. Turn an absent man’s saddle toward the gate and he comes back.” *A nod.* “Did it every morning. Worked, Brother.”",
      thought: "Old Zhao laughed at that custom once; I turned his saddle anyway, and he came home every time but the last.",
    },
    {
      event: "welcomeBack",
      text: "“Seven bandit passes between here and the Metropolis, Captain. Sent a rider to each.” *Bai Zhan hands you a fistful of waystation chits.* “All seven said you hadn’t passed.” *A long nod.* “Glad you found your own road.”",
      thought: "Seven riders for one man is what I did for old Zhao, and I didn’t think about it until they’d gone.",
    },
    {
      event: "guardianWon",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan cuts a notch in his spear haft, below six others.* “Escort habit: one notch for each beast that would have hit the caravans.” *He runs his thumb down the column.* “Six were mine. This one’s yours, Brother. First notch on my spear I didn’t earn.”",
      thought: "Zhao’s caravans, Linyu’s caravans, now his roads, and all three notched on one haft.",
    },
    {
      event: "guardianWon",
      text: "“Tie Shan and I rode escort over that ridge twenty years back. Lost a mule to that beast. Good mule.” *Bai Zhan nods slowly, as if settling an old account.* “Owed it one. You paid. Thanks, Captain.”",
      thought: "Twenty years I’ve meant to go back for that mule, and he went without knowing he was squaring it for me.",
    },
  ],

  fengzhi: [
    {
      event: "breakthroughFailed",
      text: "*Plain paper this time, no jade stamp, and the characters smaller than her court hand.* “The winter I was exiled, my mother fell ill, and the physicians told me it was only a bad season.” *Below:* “It was not only a bad season. So I will not tell you this is only a bad night, Sovereign. Rest as if it were more.”",
      thought: "I have never let a physician say only to me again, and I will not let anyone say it to him.",
    },
    {
      event: "breakthroughFailed",
      text: "“We once paid six men to attack Us at the Lantern Festival, to see whom Heaven would send to save Us.” *Feng Zhi’s letter is as dry as a tariff schedule.* “Tonight We have paid six men to guard your road and sent no one to test you. You will notice the difference. It is decreed that you notice it.”",
      thought: "Hiring guards instead of assassins felt so unfamiliar that I read the contract twice.",
    },
    {
      event: "welcomeBack",
      text: "“Our eldest brother wrote to borrow money while you were away, and We lent it at a rate so cruel he will be paying until his grandchildren marry.” *A postscript, in the smaller hand of ‘I’:* “I was in a vile mood. Guess why. Guess correctly, and his rate is forgiven.”",
      thought: "The crown prince will never know he paid interest on my missing a man.",
    },
    {
      event: "welcomeBack",
      text: "*A jade box arrives, holding one white weiqi stone and a strip of silk.* “Gu Qingcheng and I toast every New Year to walking out of a palace with our heads high. This year she asked what else We would toast.” *On the silk:* “I said: men who come back. She laughed at Us. I let her.”",
      thought: "Letting someone laugh at me is a liberty I now grant two people, and one of them was away.",
    },
    {
      event: "guardianWon",
      text: "“We have issued a decree in the harbour courts declaring your guardian dead by order of the Metropolis, effective yesterday.” *Feng Zhi’s seal is pressed slightly crooked, as if she had been laughing.* “It has no legal force whatsoever. I simply wanted my name on the same page as yours.”",
      thought: "I tapped the seal against my lips for an hour before I stamped it, and the clerks will discuss it for a year.",
    },
    {
      event: "guardianWon",
      text: "“The old Imperial Court taught Us that a sovereign who kills her own beasts is a soldier, and one who sends others is a ruler.” *The letter continues in her plainer hand.* “I think they were wrong. I think the best are both, and choose which each morning. You chose well this morning, Sovereign.”",
      thought: "My brothers never once chose to stand in front of anything, and I am done measuring men by them.",
    },
  ],

  yaoling: [
    {
      event: "breakthroughFailed",
      text: "“Back when I was still a mushroom, Sunlight, a hailstorm flattened the whole cliff, and I thought that was the end of everything.” *Yao Ling perches at the foot of your bed, swinging her bare feet.* “Next spring there were twice as many of us. Hail’s only the sky being rude. Mm-hm. You’ll come up thicker.”",
      thought: "Two hundred years on a cliff, and I never once wished the hail had missed someone until tonight.",
    },
    {
      event: "breakthroughFailed",
      minTale: 4, text: "*Yao Ling plants a sprig of her own lingzhi in the empty pot on your sill and pats the earth down hard.* “Since I chose my own ending, Sunlight, I’m allowed to choose other things too. I choose that this grows, and that you get up.” *She frowns at the pot.* “Mm-hm. It’s growing. That means you have to.”",
      thought: "No cauldron gets me now, so I can give pieces of myself to whoever I like, and I like him.",
    },
    {
      event: "welcomeBack",
      text: "“I counted the days you were gone in leaves, Sunlight, one leaf off the old plum a day.” *Yao Ling shows you the plum, which is looking distinctly thin.* “Shen Lian says I nearly plucked it bare. She’s exaggerating. Mm-hm. A bit.”",
      thought: "The plum will grow them back by spring; I’m not sure I would have, if he hadn’t come.",
    },
    {
      event: "welcomeBack",
      text: "*Yao Ling arrives at the gate wearing, for the first time in living memory, shoes.* “Gu Wen said if I wore them all week you’d come back faster.” *She kicks them off at once.* “He lied. I knew he lied. I wore them anyway, Sunlight, in case he hadn’t.”",
      thought: "Three hundred years barefoot, and I squeezed my roots into slippers for a week for him, and they will never forgive me.",
    },
    {
      event: "guardianWon",
      text: "“That ridge was a swamp when I was a sprout, Sunlight, and your guardian was a tiny thing eating frogs.” *For a moment Yao Ling looks oddly, enormously old; then she beams again.* “It grew up so grumpy. I knew it when it was small. I’m a little bit sad and a lot proud, and I’m going to have honey cakes about both.”",
      thought: "I remember everything that ever grew on that ridge, and now I will remember the day he walked up it.",
    },
    {
      event: "guardianWon",
      text: "*Xiu Yin’s flute is playing on the terrace at dusk, and Yao Ling translates it for you, very seriously.* “That bit’s the beast. That bit’s you. That squeaky bit is where she got excited, mm-hm, and she never squeaks.” *She claps.* “She wrote it for you, Sunlight. She’ll say she didn’t. She did.”",
      thought: "Her flute makes my leaves rustle whenever she plays, and I don’t know why yet, and I want to.",
    },
  ],

  xiuyin: [
    {
      event: "breakthroughFailed",
      text: "“For three years in the Mist Pavilion I spoke perhaps a hundred words, Sovereign.” *Xiu Yin sits very straight by your lamp, a closed book in her lap.* “Tonight I’ve counted forty more, all to you, all… mm. Mostly ‘breathe’. I’ll keep going. I have plenty saved.”",
      thought: "A hundred words in three years, and I have spent forty tonight without once wishing I hadn’t.",
    },
    {
      event: "breakthroughFailed",
      text: "*Small, exact characters on a slip that has plainly been rewritten twice:* “Gu Wen spoke for my teacher at the tribunal when no one else would. I never thanked him. Tonight I asked him what you need.” *Below:* “I still haven’t thanked him. But I said please. It’s a… mm, a beginning. He’s bringing the tonic.”",
      thought: "I opened my mouth in front of the man I owe most, for him, and the word came out whole.",
    },
    {
      event: "welcomeBack",
      text: "“In every array I draw, Sovereign, your thread is the one line with no ink.” *Xiu Yin unrolls the week’s divination charts, a whole stack, each with the same pale gap.* “All the time you were gone I kept checking it was still blank. It… mm. It was. I’m glad. I mean: it’s efficient. Glad.”",
      thought: "Heaven can’t write him and neither can I, and I only kept checking that no one else had.",
    },
    {
      event: "welcomeBack",
      text: "“It rained on the bamboo every night you were away, Sovereign. I… mm. I counted the drops off the eaves, the way I count lines.” *Xiu Yin holds up a sheet ruled into tiny squares.* “There was a rhythm in it. It went wrong on the fourth night. It came right just now, when the gate opened. I’m not being poetic. I have the sheet.”",
      thought: "I have the sheet, and I will keep it in the box with Song Heng’s last notes, where I keep the things that mattered.",
    },
    {
      event: "guardianWon",
      text: "“A guardian’s ward is drawn in nine lines, Sovereign. The Bamboo Formation texts say its weak line is always the one it’s proudest of.” *Xiu Yin sketches it, quick and certain, and taps the ninth.* “You struck there. You… mm. You read it the way I would. I haven’t had anyone to read with in three years.”",
      thought: "My teacher read arrays beside me until they killed him for it, and today someone read one beside me again.",
    },
    {
      event: "guardianWon",
      text: "*Xiu Yin’s array notes come back from the archive with an extra sketch in the margin: a tiny beast, a tiny figure, and a tinier one cheering beside it in a leaf-shaped hat.* “Yao Ling drew that. Not me. I’d never draw in the margins.” *She does not, you notice, burn the page.* “I’ll… mm. File it.”",
      thought: "I usually burn the margins with her in them, and I couldn’t burn this one, because he was in it too.",
    },
  ],

  guwen: [
    {
      event: "breakthroughFailed",
      text: "“Hm. My folio, page ninety: ‘A recoil teaches a channel its own width. Treat the pride, not the meridian; the meridian heals itself.’” *Gu Wen closes the folio and reaches for your wrist anyway.* “I wrote that at twenty-six. I was insufferable. I was also right, Patient. Lie down.”",
      thought: "I wrote that page the year I testified against Shen Lian, and I have been treating pride ever since, mostly my own.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_guwen_4",
      text: "“Once I taught a boy alchemy, Brother. The first time a refinement failed on him, he smashed the furnace.” *Gu Wen hands you a cup and keeps two fingers on your pulse while you drink.* “Took me a month to teach him the furnace wasn’t the patient. You already know it. I find that restful.”",
      thought: "Years I have wondered what I did wrong with the boy, and sitting with this man I think I only started too late.",
    },
    {
      event: "welcomeBack",
      flag: "ms_guwen_4",
      text: "*Gu Wen’s clinic ledger lies open on your desk, one column circled.* “Cinnabar Pill Valley rule: a physician marks each day a regular patient misses his appointment.” *He taps the row of marks.* “Every day you were gone, Brother. I’ve fined you. The fine is supper with me, payable tonight.”",
      thought: "In twenty years I never fined a patient; I had to invent the rule to have a thing to hand him.",
    },
    {
      event: "welcomeBack",
      minTale: 4, text: "“Shen Lian and I brewed together while you were away, Patient. First time in twenty years.” *Gu Wen looks faintly bewildered by his own report.* “She insulted my flame control eleven times and praised it once. I have written down the once. Hm. Welcome home. I appear to be in a good mood.”",
      thought: "Two old alchemists at one furnace again, and the first person I wanted to tell was him.",
    },
    {
      event: "guardianWon",
      text: "“An emperor once asked me for a longevity draught brewed from children’s blood, Patient. I refused, and walked out of his court with nothing.” *Gu Wen wraps your knuckles with neat, unsentimental hands.* “Today you walked into a guardian’s valley so the herders’ children can go back to it. Hm. Of the two of us, your exit was better.”",
      thought: "I have measured men against that emperor’s request ever since, and this one keeps landing on the far side of it.",
    },
    {
      event: "guardianWon",
      flag: "ms_guwen_4",
      text: "*Gu Wen has drawn up a chart of your wounds from the guardian: it is blank but for one word in the margin.* “Unremarkable.” *He sets it down.* “Best word in a physician’s vocabulary, Brother, and the hardest to earn. I’m framing it, and charging you for the frame.”",
      thought: "Twenty years of writing grim things on charts, and at last I have written one I want to keep.",
    },
  ],

  xuanji: [
    {
      event: "breakthroughFailed",
      text: "*The Sanctuary’s courier brings a tea-stained letter.* “My husband failed his last crossing twice before he took it, young man. I nursed him through both and scolded him through neither.” *The brush rests a while there.* “I find I have kept the habit. So: no scolding. Soup, which I am sending. Mm. And the springs, when you can walk.”",
      thought: "I have not nursed anyone since Song Heng, and my hands remembered every step before my heart did.",
    },
    {
      event: "breakthroughFailed",
      text: "“Every evening for three years I have sent soup up to Xiu Yin’s tower, young man, and every evening the bowl comes back empty and unthanked.” *The letter is unhurried.* “Tonight I am sending two. The second is yours. I expect it back empty, and I shall pretend not to mind about the thanks.”",
      thought: "I raise people by feeding them, and it seems I have begun raising one who is older than he looks.",
    },
    {
      event: "welcomeBack",
      text: "“Spring-picked tea must steep exactly as long as a slow prayer, young man, and I have said that prayer every evening you were away.” *A twist of leaves is folded into the letter.* “Mm. We’ll see whether you can taste which part I said for you.”",
      thought: "I did not pray for him in words; I only let the tea steep a little longer each night, which is how I pray now.",
    },
    {
      event: "welcomeBack",
      text: "*An envoy from the Sanctuary brings a single lotus pod, very old, its seeds rattling.* “This is from the lotus I planted the year I married, young man. It has not set seed in two hundred years.” *Below:* “It set seed the week you were gone. Mm. Make of that what you like. I have decided to make nothing of it at all, loudly.”",
      thought: "I am too old to believe in omens, and too old to stop wanting them.",
    },
    {
      event: "guardianWon",
      text: "“Yao Ling came running into the Sanctuary to tell me about your guardian, young man, and sat still for the whole story.” *Xuan Ji’s brush is as unhurried as ever.* “Two hundred years I have tried to make that child sit still. You managed it from three valleys away. You will have to tell me how, over tea, slowly.”",
      thought: "I have mothered half the Sanctuary’s strays, and it is an odd pleasure to be proud of one who needs nothing from me.",
    },
    {
      event: "guardianWon",
      text: "“I keep my husband’s last letter sealed on my desk, young man. In three years I have not been brave enough to open it.” *Her letter goes on, steady.* “When word of your guardian came, I picked it up and held it a while. I did not open it. But I held it. Mm. We’ll see.”",
      thought: "Courage is catching, it seems, even across three valleys, even at my age.",
    },
  ],

  qinshuang: [
    {
      event: "breakthroughFailed",
      text: "“I got hit by thunder when I was seven! Lay in the snow all night, couldn’t feel my legs!” *Qin Shuang drags a stool to your bedside and sits on it backwards.* “In the morning I got up and walked home. So that’s the rule. You get the night. Morning, you walk. I’ll be here to see it!”",
      thought: "I have never shown anyone the scar it left down my back, and I almost turned round to show him.",
    },
    {
      event: "breakthroughFailed",
      text: "*Qin Shuang plants herself in front of your door, sabre drawn, back to the wood.* “The Queen ordered me never to die for anyone. Fine. She said nothing about standing guard.” *Louder, to the whole corridor:* “ANYONE WHO WANTS TO BOTHER HIM HAS TO BEAT ME FIRST! That’s nobody, by the way!”",
      thought: "The Queen would call this dying for someone in slow instalments, and the Queen can come down here and stop me.",
    },
    {
      event: "welcomeBack",
      text: "“Ying Xue taught me a new swear word while you were away and I’ve been saving it.” *Qin Shuang plants herself on the stair in front of you, red to the ears.* “I was going to use it on you for being gone so long. Now you’re here I’ve forgotten it. That doesn’t count! I’ll remember it later!”",
      thought: "She’ll ask whether I used it and I’ll have to admit I forgot every word the moment I saw him.",
    },
    {
      event: "welcomeBack",
      text: "*A storm is rolling in over the ridge and Qin Shuang is up on the wall in it, grinning, a skewer in each fist.* “In Frostveil we eat mutton on the ice when a storm comes in, for luck! The clan’s done it for a thousand years!” *She hands you one.* “Didn’t do it while you were gone. Wasn’t lucky enough. Now it is. Eat!”",
      thought: "Storm and skewers and him back on the wall: if the clan had ever given me a day this good, I might have stayed.",
    },
    {
      event: "guardianWon",
      text: "*Qin Shuang slaps her battered tally book open on your table and writes, very hard:* Guardian, nought. Rival, one. “There! It goes in the book! Everything goes in the book!” *She glares at it.* “I’ve got forty-one losses in here, each with a bit of bad luck written next to it. Your win’s got nothing written next to it at all. Good.”",
      thought: "Every one of my losses has an accident beside it, and his win has empty paper, and I keep staring at the empty space.",
    },
    {
      event: "guardianWon",
      text: "“Frostveil rule: a notch on your sabre only counts if you got it fighting, not fretting!” *Qin Shuang holds up her blade, chipped along a whole hand’s breadth.* “These are all from fretting at the practice post while you were out there. None of them count! Next time I come with you and get real ones. Say yes!”",
      thought: "I chipped my best sabre on a wooden post because I couldn’t stand being anywhere he wasn’t, and I don’t even know what that’s called yet.",
    },
  ],

  yingxue: [
    {
      event: "breakthroughFailed",
      text: "*Ying Xue drops a wolf pelt over you, still smelling of the hill.* “My brother Ying Lu used to do this. Cold makes a bad hurt worse.” *She sniffs once, satisfied.* “He’d tell a stupid story after. I don’t know any. You’ll have to sleep without.”",
      thought: "Seven years since I sealed that door on him, and tonight his name came out without my throat closing.",
    },
    {
      event: "breakthroughFailed",
      text: "“Star-tombs have bad air in the low halls. Go down too fast and your lungs fold.” *Ying Xue squats by the brazier, feeding it pine knots one at a time.* “You went up too fast. Same thing, wrong direction. Rangers sit an hour on the stair before they try again. Sit your hour, Big Cat.”",
      thought: "I learned that rule watching three rangers ignore it, and I’d sooner knife him myself than watch him be the fourth.",
    },
    {
      event: "welcomeBack",
      text: "*Ying Xue sniffs the air on the gate wall before you are near enough to see her face, and calls down:* “Wind’s turned. Smells of you.” *She jumps down.* “Steppe rangers say that when someone’s coming home. Means get the pot on. Pot’s on.”",
      thought: "I have said the wind’s turned a hundred times on the steppe and never once said it this gladly.",
    },
    {
      event: "welcomeBack",
      text: "“Zhao Linyu tried to buy my tomb maps again while you were gone. Sent her a map to a bear den. Again.” *Ying Xue looks smug for one whole breath.* “Only one man gets my real maps, Big Cat.” *She drops a folded hide on your desk.* “That one. Don’t show the heiress.”",
      thought: "Maps are the only thing a ranger owns that’s worth stealing, and I just gave him all of mine without thinking.",
    },
    {
      event: "guardianWon",
      text: "“Tundra rangers cut a guardian’s name into a stake and burn it, so its ghost knows it lost fair.” *Ying Xue shows you the stake, charred black.* “Didn’t know its name. Wrote yours. Ghost’ll work it out.”",
      thought: "Fair fight, clean kill, name burnt: the old way, and no one before him earned it from me.",
    },
    {
      event: "guardianWon",
      text: "*Ying Xue and Hua Qian are sharing a brazier on the outer wall when you come back, and neither looks up.* “Watched from the scree,” *Ying Xue says.* “Pines,” *says Hua Qian.* *Some time later:* “Scree’s better.” *That is the whole conversation, and both seem very pleased with it.*",
      thought: "Two killers keeping watch over one man from two hills; the Queen would laugh, if she ever laughed.",
    },
  ],

  yanfeiyan: [
    {
      event: "breakthroughFailed",
      text: "“Iron Gate, day eleven, I fainted at the morning muster, My Lord. Hunger.” *Yan Feiyan stands at your threshold, at ease.* “Men saw. Thought it was the end. Next morning I stood up and called the muster again. That’s all a bad day is. You call the muster again. Noted. Carry on.”",
      thought: "I let the men believe it was a wound and not hunger; it is the one lie I have let them keep.",
    },
    {
      event: "breakthroughFailed",
      flag: "bond_yanfeiyan_complete",
      text: "*Yan Feiyan brings the banner with two thousand two hundred names stitched in crimson thread and hangs it on your wall.* “Men who stood up after worse. All of them, Brother.” *He straightens one corner.* “Stays here tonight. Company.”",
      thought: "I never thought I would lend those names to anyone, and they lend themselves to him.",
    },
    {
      event: "welcomeBack",
      flag: "bond_yanfeiyan_complete",
      text: "“How many?” *Yan Feiyan asks it before anything else, as he always does.* “Of yours on the road. All eaten? Good.” *Then, gruffly:* “Eight hundred men asked after you while you were gone, Brother. I told them you were out counting your own. They understood.”",
      thought: "The legion asks after him the way they asked after me at the Iron Gate, and I find I don’t mind sharing them.",
    },
    {
      event: "welcomeBack",
      text: "“Feng Ling once fed my legion a stew, My Lord, then tried to recruit them while they ate it.” *Yan Feiyan sets a bowl in front of you very deliberately.* “This stew has no conditions. Eat it. I’ll recruit nobody.” *A dry grunt.* “Still haven’t forgiven her that stew. It was good stew.”",
      thought: "Twenty years of counting rations, and the only bowl I never count is the one I set in front of him.",
    },
    {
      event: "guardianWon",
      flag: "bond_yanfeiyan_complete",
      text: "“Grey Ford, ninety days. Tie Shan and I split the last ration in halves.” *Yan Feiyan hands you half a millet cake.* “Old custom, Brother: whoever won the day gets the bigger half.” *He looks at his own.* “You’ve got the bigger half. Don’t tell Tie Shan. He still swears he got the small one.”",
      thought: "He did get the small one, and I have never said so, and I won’t, now there’s a man to give the big half to.",
    },
    {
      event: "guardianWon",
      text: "“The Snow Queen let eight hundred starving men camp on her border and never said why, My Lord.” *Yan Feiyan watches the guardian’s hide go past on a cart.* “I asked her once. She said, ‘Because otherwise the beasts eat first.’” *He nods at the hide.* “That one won’t. Noted.”",
      thought: "The Queen fed us by keeping the beasts off our tents, and he did the same today without being asked, and now I owe two debts.",
    },
  ],

  lengshuang: [
    {
      event: "breakthroughFailed",
      text: "*A frost-courier brings a sealed pot, still warm, and a slip in the Queen’s spare hand.* “Old Dou has cooked for the Frozen Citadel for fifty winters. He sends this to any of Ours who comes back from the cold hurt.” *Below:* “He asked whether you count as one of Ours. We said yes before he finished asking. That is all.”",
      thought: "I answered before he finished the question, which I never do, and the old man smiled into his ladle.",
    },
    {
      event: "breakthroughFailed",
      text: "“The winter I executed my uncles, I did not sleep for three nights, and the court took it for strength.” *Her letter is brief, the brush pressed firm.* “It was not strength. It was an inability to stop. Sleep, Sovereign. We forbid you Our mistake.”",
      thought: "Leng Han, Leng Yao, Leng Kuo: I still say them in order before I sleep, and tonight I said his name after them, as a ward.",
    },
    {
      event: "welcomeBack",
      text: "*A Frostveil dispatch arrives with, unaccountably, a letter from Feng Ling folded inside it.* “The War-Queen writes to inform Us that you are home and that Our border is ugly. We enclose her letter so that you know We are not the only one who noticed your absence.” *A last line:* “We are, however, the only one who will admit to it with dignity.”",
      thought: "Eleven years of her insults kept in a lacquer box, and I have sent him one.",
    },
    {
      event: "welcomeBack",
      needs: ["yingxue"], text: "“Ying Xue informs Us that We asked the southern watchtower for word of Cloudpeak nine times this week.” *The Queen’s hand is very straight.* “We never repeat a question. We have therefore reassigned the watchtower captain for inaccurate counting.” *Smaller:* “He was accurate. I have reinstated him.”",
      thought: "Nine times I asked the same question, and Ying Xue will never let me forget it, and I find I do not want her to.",
    },
    {
      event: "guardianWon",
      text: "“In Frostveil a guardian’s slayer has his name cut into the ice of the Hall of Thaw, where it stays until spring.” *Her letter is formal, the seal exact.* “We have had yours cut. The court asked which spring it should last until. We told them it does not melt; they are to recut it every morning. That is all.”",
      thought: "My court thinks I have gone mad over a guardian, and only Ying Xue suspects it is not the guardian.",
    },
    {
      event: "guardianWon",
      text: "“My cousin Leng Rui, whom I spared at nine, asked Us today whether a man who kills guardians is to be feared.” *The Queen’s hand is spare.* “We told him: only by guardians. He is nineteen. He wrote it down.”",
      thought: "The boy keeps a book of everything I tell him, and I would like the next page to be something warmer, and I am learning what.",
    },
  ],

  duguxue: [
    {
      event: "breakthroughFailed",
      text: "*Dugu Xue sets a sword against your bed that is not hers: older, plainer, nicked at the guard.* “My brother’s. I came out of the Tomb carrying it; mine broke on the third day.” *She doesn’t sit.* “It’s seen worse nights than yours. Keep it tonight. Give it back in the morning. I mean it.”",
      thought: "I have not let that sword out of arm’s reach in nineteen years, and I am sleeping in the corridor tonight to stay in reach of it.",
    },
    {
      event: "breakthroughFailed",
      text: "“In the Tomb, the ones who lay down on the third day didn’t get up.” *Dugu Xue laughs, short, as if it were funny.* “You’re lying down on the first. That’s allowed out here. I checked with Yan Ming. She says it’s called rest.”",
      thought: "No one in the Tomb ever rested; I am still learning it isn’t the same as dying, and he is teaching me without trying.",
    },
    {
      event: "welcomeBack",
      text: "“Forty-three!” *Dugu Xue greets you from the yard, nursing a stinging hand.* “Tie Shan’s shield. Forty-three tries. Still standing. He made me stew again.” *She flexes her fingers and grins.* “Got bored without you. That’s the only reason I was hitting the wall.”",
      thought: "Forty-three tries, and I don’t want to break that shield any more; I want him to watch me try.",
    },
    {
      event: "welcomeBack",
      text: "“Another banner from Feng Ling while you were gone.” *Dugu Xue tosses you half a banner pole.* “Cut it in half. She’ll hang both halves in her tent again. That woman collects my refusals.” *She shrugs.* “Kept this half for you. Swing it. Good weight.”",
      thought: "Only one banner I’d stand under, and he has never asked me to, which is why I would.",
    },
    {
      event: "guardianWon",
      text: "“By the Tomb.” *Dugu Xue walks a slow circle round you, reading the dust on your clothes like a duel record.* “Low guard, step in, one cut, no second. That’s how the Tomb kills.” *Her grin is all teeth.* “You don’t even know you fight like us. I’ll tell you every morning till you believe it.”",
      thought: "A hundred children learned that cut in the dark, and he moves as if he learned it somewhere much older.",
    },
    {
      event: "guardianWon",
      text: "*Dugu Xue hands you a whetstone worn hollow in the middle.* “Yan Ming gave me this when I was fifteen. Said, ‘Sharpen it before you thank anyone.’” *She shrugs.* “Never thanked anyone. Sharpen your blade. That’s me saying it.”",
      thought: "Fifteen years without a thank-you crossing my teeth, and I have handed over the stone instead, which is worse.",
    },
  ],

  yanming: [
    {
      event: "breakthroughFailed",
      text: "“In Furnace Town, when a pour goes wrong, the whole street brings the smith a stone from its hearth.” *Yan Ming sets a warm river stone by your hand, then another, then a third.* “Mine, Tie Shan’s, Dugu Xue’s. Don’t tell her I took one from her hearth, she’ll break my nose. Rest, {name}. The street’s with you.”",
      thought: "Three stones from three hearths, carried up the stair the way my mother carried them up to my father’s forge.",
    },
    {
      event: "breakthroughFailed",
      text: "*Yan Ming blows into the doorway with a bucket of snowmelt on her hip.* “Bad quench! Happens to the best steel, Sovereign. Know what we do with a blade that came out wrong?” *She sets the bucket down, grinning.* “Reheat it slow, quench it gentler, and sing to it. I’m not singing. Don’t ask me to sing.”",
      thought: "I sang to my father’s blades at every quench until I was twelve, and I’d sing to this one if he asked me once more.",
    },
    {
      event: "welcomeBack",
      text: "“Feng Ling sent another order for a second war-crown while you were away. I sent back the same answer: win the first one properly.” *Yan Ming laughs big enough to rattle the tongs on their hooks.* “Then I made you a cloak-clasp, for nothing. Don’t tell her. She’ll want to know why you get things free.”",
      thought: "Feng Ling pays in gold and he pays in coming home, and I know which one makes me sing at the anvil.",
    },
    {
      event: "welcomeBack",
      text: "*Yan Ming grabs both your hands before you can say a word and turns them palm-up.* “Calluses, still there. Good. In the Wastes we say a man who comes home with soft hands has been lying somewhere.” *She squeezes, hard.* “Yours never lie, Sovereign. It’s one of the things I like.”",
      thought: "I check every smith’s hands before I trust them with a fold, and his are the only ones I check just to hold.",
    },
    {
      event: "guardianWon",
      text: "“I mended Tie Shan’s shield for free after the beast tide, and he’s been trying to pay me for six years!” *Yan Ming slaps your shoulder hard enough to raise dust.* “You just killed a guardian for a valley that can’t pay you either. That’s two of you. I’ll have to start a club. Free ale for members!”",
      thought: "My father worked his whole life for a town that couldn’t pay him either, and I still owe him his bell; this man I’ll pay while he can hear it.",
    },
    {
      event: "guardianWon",
      text: "“Emberthroat rumbled the night your guardian fell, {name}, I swear by my hammer.” *Yan Ming’s laugh comes a breath too late.* “Old folk in Furnace Town say the mountain grumbles whenever a big beast dies anywhere. Jealous, I expect. Still. Don’t do that too often. You frighten my volcano.”",
      thought: "Every rumble of that mountain sounds like my dream, and tonight for once I was more afraid for him than for me.",
    },
  ],

  tieshan: [
    {
      event: "breakthroughFailed",
      flag: "ms_tieshan_4",
      text: "“Beast tide at Furnace Town. Held the breach three days.” *Tie Shan sits on your floor with his back against the bedframe, solid as a buttress.* “Day two, couldn’t lift the shield. Leaned on it. Still counts, little brother. Lean on something tonight. I’ll do.”",
      thought: "Nobody asked me to hold that breach and nobody had to, and it’s the same with sitting here.",
    },
    {
      event: "breakthroughFailed",
      text: "*Tie Shan hangs his iron shield on a peg outside your door: the old soldiers’ sign for a room that is not to be disturbed.* “Northern Legion custom, Sect Master. Nobody passes a hung shield.” *He sits down beneath it.* “Nobody will.”",
      thought: "Last time I hung that shield on a door it was the sick-tent at Grey Ford, and every man in that tent lived.",
    },
    {
      event: "welcomeBack",
      flag: "ms_tieshan_4",
      text: "*Tie Shan has rebuilt a stretch of the east wall while you were away, and walks you along it without a word, rapping each stone.* “Mortar’s mine. Took nine days.” *He stops at the last stone.* “Put a bowl of rice in it. Old builders’ trick: a wall that’s been fed stands. Welcome back, little brother.”",
      thought: "Every wall I ever held, somebody else built; this one’s mine and his, and it’s been fed.",
    },
    {
      event: "welcomeBack",
      text: "“Dugu Xue broke herself on my shield every day you were gone.” *Tie Shan ladles you a bowl from a pot plainly made for twenty.* “Made stew after each. Got good at it. Eleven pots.” *He pushes the bowl closer.* “Twelfth is yours, Sect Master.”",
      thought: "Cooking for twenty when one is coming home is a soldier’s way of saying the hall felt empty.",
    },
    {
      event: "guardianWon",
      flag: "ms_tieshan_4",
      text: "*Tie Shan looks at the guardian’s hide, then at you, then holds out a battered tin ration-cup.* “Iron Gate cup. Kept it ten years.” *He fills it.* “Only for men who held a line nobody else could, little brother. Two of us have drunk from it. Three now.”",
      thought: "Feiyan, me, him: the cup has a short list, and it’s the best one I know.",
    },
    {
      event: "guardianWon",
      text: "“Yan Luo says it was a clean execution.” *Tie Shan grunts, which from him is high praise for anything the butcher says.* “He’s right. Don’t tell him I agreed.” *He hands you a hunk of bread, still warm.* “Eat, Sect Master.”",
      thought: "Thirty years and I have never agreed with the headsman out loud, and I nearly did it at supper.",
    },
  ],

  fengling: [
    {
      event: "breakthroughFailed",
      text: "*Feng Ling’s big, effortful characters, each one copied slowly:* “I can’t write well. I write my dead anyway, letter by letter, so their names cost me something.” *Below, cramped:* “You’re not going in that book. Not for a bad crossing. I checked the page. Still blank. Rest, villain.”",
      thought: "Every name in that ledger took me an hour to copy, and I have left a page for him that I pray to nothing I never start.",
    },
    {
      event: "breakthroughFailed",
      text: "“My mother used to say a camp-follower’s child learns to sleep through drums.” *Feng Ling’s rider delivers the letter with a small drum strapped to his saddle.* “He’s staying outside your gate tonight and playing slow. Learn to sleep through it. That’s an order, villain. We don’t give many.”",
      thought: "She sang me to sleep in the baggage train under the war drums, and it’s the only lullaby I know how to give.",
    },
    {
      event: "welcomeBack",
      text: "“Leng Shuang wrote to tell me you’d been gone a week, villain, in eleven lines, nine of them about my border.” *Feng Ling’s brush is triumphant.* “I wrote back twelve lines, all about you, to win. She’ll write thirteen. You’d better stay home or we’ll be at this till spring.”",
      thought: "Eleven years of letters with that ice-block, and only now have we found a thing to agree on.",
    },
    {
      event: "welcomeBack",
      text: "“In the Wastes you pour molten spirit wine too fast on purpose, villain, and spill some for the road that brought a man home.” *A keg arrives with the letter, its bung already loosened.* “Pour it badly. I want to hear you made a mess. The road earned it.”",
      thought: "I poured a whole cup into the dirt the day the scouts saw his banner, and my officers pretended not to see.",
    },
    {
      event: "guardianWon",
      text: "“I keep two halves of a banner pole in my tent, villain, from a swordswoman who refused me.” *Feng Ling’s letter is loud even in ink.* “I want your guardian’s skull to hang beside them. Refusals and trophies, that’s what I collect. Guess which one you’re going to be.”",
      thought: "Everything I own I took or was refused, and he is the first thing I would like simply to be given.",
    },
    {
      event: "guardianWon",
      text: "“That beast took two of my scouts, three summers back.” *Feng Ling’s letter is short, the ink heavy.* “I’ve sent silver to their widows every season since. This season I’m sending them your name with it.” *Below:* “Good kill. We’re in your debt, villain. I hate that. Come and collect.”",
      thought: "Two widows will drink to him tonight in a camp he has never seen, and that is worth more than any banner I could send.",
    },
  ],

  meiying: [
    {
      event: "breakthroughFailed",
      minTale: 4, text: "*Mei Ying’s one real tail is wrapped twice around your wrist when you wake, warm and absolutely refusing to let go.* “Foxes do this to a kit that’s had a fright, darling liar.” *She does not look at you.* “Don’t you dare call yourself a kit. I’m only following the custom.”",
      thought: "Two hundred years I let no one touch that tail, and now I cannot make it let go of him.",
    },
    {
      event: "breakthroughFailed",
      text: "“I stole an earring from Ye Mo this afternoon, darling, to cheer myself up.” *Mei Ying drops a black pearl on your blanket.* “It didn’t work. I’m giving it to you, so that when she comes looking she finds it on a sick man and has to be gracious. I would pay to watch her be gracious.”",
      thought: "Four hundred years of stealing from empresses to feel something, and all I want tonight is for his colour to come back.",
    },
    {
      event: "welcomeBack",
      text: "“Hunters burned my warren two hundred years ago while I was out, little villain. I came home to ash.” *Mei Ying is sitting on your roof when you arrive, swinging her feet, absurdly casual.* “So I watch the roofs when someone’s gone. Just a habit. Your roof is very boring. Never leave me alone with it again.”",
      thought: "I checked his roof for smoke every dusk, as if the world might still work the way it did that night.",
    },
    {
      event: "welcomeBack",
      text: "*Shu Yao, passing you in the corridor, murmurs in her quiet formal way:* “If it please you, Sovereign, the fox lit a lantern at your door every night you were gone. She does the same at this one’s door. She denies both.” *From somewhere overhead, Mei Ying:* “Lies! Slander! Ghosts can’t even see lanterns!”",
      thought: "Two doors on this mountain I light every night, and neither of them is anyone’s business.",
    },
    {
      event: "guardianWon",
      text: "“I once sat on Ye Mo’s throne for a whole afternoon, darling liar. The whole court bowed, and it was the dullest afternoon of my life.” *Mei Ying turns a lantern idly on one finger.* “Watching you kill that guardian was the opposite. I’ve decided I would rather watch you than be anything.”",
      thought: "Nine hundred years of wanting to be looked at, and what I really wanted, it turns out, was something worth looking at.",
    },
    {
      event: "guardianWon",
      text: "*Mei Ying arrives with an illusion of your guardian on a leash, shrunk to the size of a lapdog and yapping.* “A souvenir, darling. It’s the right colour; I checked.” *It vanishes the moment you touch it, and she sulks.* “You’re worse than Dugu Xue. At least she has to draw a sword to ruin my work.”",
      thought: "He breaks my illusions without trying, and I keep making them just to feel the moment he does.",
    },
  ],

  shuyao: [
    {
      event: "breakthroughFailed",
      text: "“This one’s father made lanterns, Sovereign. He said a flame that gutters is not dying; it is only deciding.” *Shu Yao trims your lamp with fingers that leave a faint frost on the brass.* “She has trimmed it so that it may decide slowly. You may do the same. There is no hurry in this room.”",
      thought: "My father would have liked him, and said so, and asked me why I was blushing, which ghosts do not do.",
    },
    {
      event: "breakthroughFailed",
      text: "“In the soul-lantern hall, Sovereign, this one says the name of every soul that passes, so that none leaves unspoken.” *She kneels by your bed, formal and very quiet.* “You are not passing. She is saying it anyway. She finds she likes the sound.” *And she does, once, softly:* “{name}.”",
      thought: "Four hundred years of names said to the departing, and tonight one said to the living, only because I wanted to.",
    },
    {
      event: "welcomeBack",
      text: "“This one waited for you at the gate at midday, Sovereign, which she would like you to understand is a considerable sacrifice for a ghost.” *Shu Yao is a little translucent about the edges, and entirely composed.* “She will now stand in the shade for a week. Welcome home.”",
      thought: "The sun went through me like a needle through paper, and I stood there anyway, because the road was easier to see.",
    },
    {
      event: "welcomeBack",
      text: "*Folded the way brides folded letters four centuries ago, in an old-fashioned, perfect hand:* “Wei Chenzhou did not come back, Sovereign, and this one has never once said his name in anger.” *Below:* “You came back. She will say yours often, if it please you, and never in anger either.”",
      thought: "Wei Chenzhou left a letter unanswered for four hundred years, and I wrote this one so that the same night would have an answer.",
    },
    {
      event: "guardianWon",
      text: "*Shu Yao walks one step behind you all the way to your door, which is, she explains, how a lantern-maker’s daughter of the Velvet Abyss escorts a hero home.* “One step behind, so the light falls ahead of him.” *At the door she bows.* “She had no lantern. She was the lantern. It sufficed.”",
      thought: "I walked behind him so he would not see my face, the only lantern in that valley glowing a little too brightly.",
    },
    {
      event: "guardianWon",
      text: "“Yao Ling ran through the lantern hall shouting your victory, Sovereign, and three of this one’s oldest souls woke to ask what had happened.” *Shu Yao is unruffled.* “She told them. They were very impressed. One has been dead six hundred years and asked for your seal on a lantern. This one has declined on your behalf.”",
      thought: "So much life in that little fairy that the dead sit up, and so much in him that I find myself sitting up too.",
    },
  ],

  yanluo: [
    {
      event: "breakthroughFailed",
      text: "“I took a man’s head for a crime he did not commit, Sect Master, three hundred years ago. His name was Gao Ren. I say it whenever someone tells me a setback is the end.” *Yan Luo sets one black phial by your mat.* “That was an end. This is a postponed hearing. Drink.”",
      thought: "I have said Gao Ren’s name to every condemned man since, and tonight I said it to someone who will walk out.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_yanluo_4",
      text: "“I threw my headsman’s badge into the Lanshui at Linzhou, brother, and walked for a hundred years.” *Yan Luo sits in your doorway with his ledger closed on his knee.* “Best decision I ever made, and I made it on my worst day. Bear that in mind tomorrow, and nothing else.”",
      thought: "I have told him the river before, and the pigsty. Tonight I told him it was my worst day, which I have kept from everyone for a century.",
    },
    {
      event: "welcomeBack",
      text: "“Four evenings Xie Wuyou and I drank to the people who disgraced us, Sect Master; the list is long.” *Yan Luo looks, for him, faintly cheerful.* “On the fifth we ran out of disgracers and drank to your return instead. Shorter toast. Better wine.”",
      thought: "We drink to the men who ruined us so that we never forget them, and drinking to him was the first toast in years I meant warmly.",
    },
    {
      event: "welcomeBack",
      flag: "ms_yanluo_4",
      text: "“Dugu Xue asked me to spar while you were gone, brother. Twice. She is the only person in three centuries to ask twice.” *Yan Luo turns a cup of blood-wine in his fingers, one cup exactly.* “I said yes twice. You may take that as a measure of how badly the place wanted you back.”",
      thought: "One cup, poured to the line. Only he has ever had me pour a second, and tonight I almost poured it for his empty chair.",
    },
    {
      event: "guardianWon",
      text: "“Tie Shan calls me the butcher, Sect Master. He means it as a description, not an insult.” *Yan Luo inspects your blade and hands it back hilt-first.* “At supper he called you a butcher, in exactly the same tone. I thought you should hear it from the only man qualified to agree.”",
      thought: "From an old soldier that word is the kindest he owns. It took me a whole season on this mountain to understand that.",
    },
    {
      event: "guardianWon",
      flag: "ms_yanluo_4",
      text: "*Yan Luo writes a verdict on a strip of black silk and ties it to your sword-hilt.* “Abyss custom, brother: a duellist marks a blade that served a just sentence of its own choosing. A headsman’s never qualifies; his sentences are handed to him.” *He pulls the knot tight.* “Mine has none in two hundred years. Yours has one in an afternoon. I have decided not to be jealous. It is going poorly.”",
      thought: "Not one strip of silk on my blade in two centuries, and I am prouder of his one than I could have been of any of mine.",
    },
  ],

  yemo: [
    {
      event: "breakthroughFailed",
      text: "“I came to the Abyss as tribute, villain, a pretty thing in a cage, and within ten years I owned the emperor’s throne, his court and his tomb.” *Ye Mo’s letter is written in violet ink on black paper.* “The cage was the worst night. I mention it so you know I have measured nights, and yours does not rank.”",
      thought: "I have told that story to frighten a hundred courtiers; told to comfort one man, it became a different story.",
    },
    {
      event: "breakthroughFailed",
      text: "“A very old woman once told Us that thrones are only chairs.” *The Empress’s letter arrives on a cushion carried by two silent footmen.* “We have resented her for a thousand years. But I will borrow it tonight: a crossing is only a stair, villain. Sit on it, if you must. Then climb.”",
      thought: "She would laugh to hear me quote her, and then I should have to concede she was right, which is worse.",
    },
    {
      event: "welcomeBack",
      text: "“Mei Ying stole three of Our earrings in your absence, villain, which is how We knew she was upset.” *Ye Mo’s seal is pressed in black wax.* “I have lost none. That is how you will know I was not. Draw your own conclusions; I shall deny them all.”",
      thought: "I counted my earrings every evening to see if she was still sulking, which means I was counting the days as well.",
    },
    {
      event: "welcomeBack",
      text: "“Hua Qing wrote to ask whether you were in the Abyss, villain, in her usual poison ink.” *Ye Mo encloses a copy of her reply:* He is not. If he were, We would not tell you. If he comes, We will not tell you either. *Below, in the Empress’s own looser hand:* “Come, so that I have something not to tell her.”",
      thought: "Twelve hundred years of rivalry with the Cloud Throne, and at last we have found something worth fighting over properly.",
    },
    {
      event: "guardianWon",
      text: "“Yan Luo read the report of your guardian to the court in his sentencing voice, villain, and three ministers confessed to crimes We had not yet discovered.” *Ye Mo’s ink is faintly amused.* “We have you to thank for a most productive afternoon. I find I am grateful. It is an unfamiliar sensation; I am having it looked at.”",
      thought: "Gratitude, at my age: I shall have to be careful, it is the kind of thing that grows.",
    },
    {
      event: "guardianWon",
      text: "“They tell Us you said ‘an old beast, and a tired one’ when the valley thanked you.” *Ye Mo’s letter is crisp.* “False modesty is the one vice We execute for, villain. I have decided yours was true modesty, which is rarer, and which I have never seen up close. Come and let me look at it.”",
      thought: "I have had men killed for pretending to be humble, and I would cross the Abyss to watch him be it honestly.",
    },
  ],

  shenyi: [
    {
      event: "breakthroughFailed",
      text: "“This one was left on the steps of the Sword Pavilion of Nine Heavens as an infant, Sect Master, in the snow.” *Shen Yi sits very straight beside your bed, her sheathed sword upright against her shoulder.* “The cranes kept her warm until the gate opened. She requests permission to be the crane tonight. It is a formal request. Please say yes.”",
      thought: "I have never asked for anything formally that I wanted this much.",
    },
    {
      event: "breakthroughFailed",
      text: "*A letter in Shen Yi’s precise hand, the brushwork faultless until the last line.* “Since nineteen this one has dreamed of a farmer she executed for the Tribunal, who wept that he was innocent. On bad nights he still comes.” *The last line, less faultless:* “Tonight she will not sleep, so she will not dream. She will keep watch at your door instead. It is a better use of the night.”",
      thought: "Keeping watch over the living to keep the dead out of my sleep is cowardly, perhaps, and I will do it gladly.",
    },
    {
      event: "welcomeBack",
      text: "“Marshal Ling Xiao drilled this one in halberd forms all week, Sect Master, because she was ‘pacing in an unbecoming manner’.” *Shen Yi’s ears are faintly pink beneath her composure.* “She would like it recorded that she does not know halberd forms. She knows eleven of them now. It was a long week.”",
      thought: "Ling Xiao said nothing about why I paced, which from him is the gentlest teasing in the Upper Realm.",
    },
    {
      event: "welcomeBack",
      text: "“The Tribunal called this one pure as though it were a cage, Sect Master.” *Shen Yi bows, and when she straightens she is smiling, which she does not do in front of others.* “She was not pure this week. She was impatient, and short with the gate disciples, and she ate your share of the peaches. She confesses all three.”",
      thought: "Confessing small sins to him feels like a rite of its own, one the Pavilion never had and should have.",
    },
    {
      event: "guardianWon",
      text: "“This one still carries a Tribunal warrant for Yan Luo in her sleeve, Sect Master, and has stopped reading it.” *Shen Yi lays it on your table, folded.* “Today she began writing on the back instead: the order of your strikes, so that she might learn them. By the Pavilion’s rites a warrant is sacred. She thinks this is a better sacrament.”",
      thought: "A death warrant turned into a sword lesson; Heaven’s paper has never been put to better use.",
    },
    {
      event: "guardianWon",
      text: "“When this one swore her sword to the Empress at twelve, she was told a sword serves the throne and the throne serves Heaven.” *Shen Yi’s salute is crisp, and then it is not.* “She watched your fight and thought: this sword serves a valley of herders. She does not know whether that is heresy. She would like to think about it beside you, if it please the Sect Master.”",
      thought: "At twelve I swore to a throne, and at twenty-five I find myself swearing to a herders’ valley, and I mean both.",
    },
  ],

  qingmo: [
    {
      event: "breakthroughFailed",
      text: "“Strictly speaking, Sect Master, whatever I enter in the Binding Annals is what the world remembers.” *Qing Mo holds her brush over the page while the star-dust ink dries on its tip.* “So tonight I am entering nothing at all. Six hundred years of entries, and tonight I choose a silence.”",
      thought: "The Tribunal made me write my sister out of the world, and tonight I wrote nothing, and it felt like the first true line of my life.",
    },
    {
      event: "breakthroughFailed",
      text: "*Unable to find paper, Qing Mo has written a footnote on the back of your hand in very small characters.* “Note: patient is to rest. See also: chronicler, who is staying. Cf. every previous argument, which she won.” *She caps her brush.* “Strictly speaking, it washes off. Please don’t wash it off.”",
      thought: "Six centuries of writing on paper that outlives everyone, and the one line I care about is on skin that will wash.",
    },
    {
      event: "welcomeBack",
      text: "“I once watched a concubine walk out of my archive with half the Patriarch’s ledgers in her sleeves, Sect Master, and looked the other way.” *Qing Mo files your returned dispatches with exaggerated care.* “Strictly speaking, I have watched that door ever since. This week it was in the hope of someone coming in.”",
      thought: "Two people I have watched cross that threshold with my heart in my mouth, and only one of them was ever coming back.",
    },
    {
      event: "welcomeBack",
      text: "“Someone has left soot on my scrolls again, Sect Master, each dawn of your absence.” *Qing Mo holds up a page with a black thumbprint in the margin.* “The record suggests it is Yan Ming, avenging a footnote. I have decided to keep them. They are the only marginalia my work has had in six centuries, and the place was very quiet.”",
      thought: "A smith’s thumbprint and a Sovereign’s absence: I filed both under things I would rather keep than correct.",
    },
    {
      event: "guardianWon",
      text: "*Qing Mo grinds ink on an inkstone so old its well is worn into the hollow of a thumb.* “This stone recorded the founding of four dynasties, Sect Master. I am using it to record a guardian.” *She writes one line and blows on it.* “Strictly speaking, the stone has been demoted. It doesn’t seem to mind.”",
      thought: "The stone has been waiting longer than any of us for something worth writing, and it seemed almost eager.",
    },
    {
      event: "guardianWon",
      text: "“Shu Yao and I trade the names of the forgotten dead for pages of history, Sect Master.” *Qing Mo shows you a slip in Shu Yao’s old-fashioned hand: the guardian’s true name, taken from the herders.* “I have entered it in the Annals beside yours. Strictly speaking, history should remember both: you because you won, and it because it was old and no one asked.”",
      thought: "I wrote my own sister out for the Tribunal, and writing a beast’s name in beside his felt like paying back a very small part of that.",
    },
  ],

  lingxiao: [
    {
      event: "breakthroughFailed",
      text: "“Twenty generations of my house have marshalled the Cloud Legions, Sect Master, and each kept a book of defeats, not victories.” *Ling Xiao lays a slim volume bound in grey beside your hand.* “It is the only book my family thought worth inheriting. I am lending it. Read the third marshal. He failed his crossing four times.”",
      thought: "My elder brother inherited the house and I inherited the book of defeats, and I have never lent it to anyone.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_lingxiao_4",
      text: "“At Riverbend I learned the price of an order I never questioned, brother.” *Ling Xiao sets a single white Go stone on your windowsill.* “Here is one I will question: the order that you should push again tomorrow. I countermand it. You may overrule me in a week.”",
      thought: "The first order I have ever countermanded, and it was given by the man I serve, to himself.",
    },
    {
      event: "welcomeBack",
      flag: "ms_lingxiao_4",
      text: "“Mo Qing told me forty years early the day I would defect, brother, and I laughed at him.” *Ling Xiao pours two neat cups at the Go table.* “This week I asked whether he had seen your return. He said, ‘Of course.’ I did not laugh. I set a second cup out each evening, in case he was right about this too.”",
      thought: "Every evening a cup poured and drunk cold by me; I will not tell Mo Qing he was right, he becomes unbearable.",
    },
    {
      event: "welcomeBack",
      text: "“Cloud Legion custom, Sect Master: a returning commander is met at the gate by the most junior soldier, so that the first face he sees is one he serves.” *Ling Xiao indicates a very nervous outer disciple.* “I have arranged it. I am standing behind him. That is also custom. I simply enjoy it more than I used to.”",
      thought: "I used to stand at the head of every parade, and standing behind the boy for this man felt like the right order of things.",
    },
    {
      event: "guardianWon",
      text: "“I taught Shen Yi the halberd when she was twelve, Sect Master, and told her a good strike makes no sound but the enemy’s.” *Ling Xiao nods once.* “She came to tell me your fight made no sound at all. She was very pleased. So was I. I did not tell her that, so I am telling you.”",
      thought: "Two of the people I am proudest of, and I can only ever tell each of them about the other.",
    },
    {
      event: "guardianWon",
      flag: "ms_lingxiao_4",
      text: "“Report, brother: guardian neutralised, valley secured, one marshal retired and insufficiently employed.” *Ling Xiao’s mouth almost moves.* “The Upper Legions once gave a silver banner for this. We have none. I have brought you a better Go board instead: mine. I lost on it to you twice. It has learned humility.”",
      thought: "A board I lost on to him is worth more to me than any banner my house ever won.",
    },
  ],

  moqing: [
    {
      event: "breakthroughFailed",
      text: "“It is written in the old star-tables that every bright star dims once before its true rising, young master.” *Mo Qing turns his blindfolded face toward the window.* “I wrote those tables. In fairness, I was guessing. But I have been guessing well for seven hundred years, and I am guessing well tonight.”",
      thought: "I have watched his star a long while now, and it has never dimmed without burning back hotter.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_moqing_4",
      text: "“Xie Wuyou and I played blind Go while you slept, brother, by the sound of your breathing.” *Mo Qing sounds very pleased with himself.* “Every time it steadied, one of us cheated. He won by four stones. I let him: your breathing was steady by the end, and I was in a generous mood.”",
      thought: "We both cheated at every even breath he took, and neither of us has ever been so glad to lose count.",
    },
    {
      event: "welcomeBack",
      text: "“Two hundred years ago I tied on this blindfold, the night I read the end of the sky, young master.” *Mo Qing touches the black silk.* “I have taken it off only for your star since. This evening I was very tempted to take it off again, to watch you on the road. I refrained. I could hear you. You walk like a man who knows where home is.”",
      thought: "For his star, and very nearly for his boots on the stair; I am growing sentimental in my eighth century.",
    },
    {
      event: "welcomeBack",
      flag: "ms_moqing_4",
      text: "“Dugu Xue tried to cut my blindfold off nine times while you were away, brother. Out of boredom, she says.” *Mo Qing pours the tea at midnight, unerringly.* “I stepped aside nine times without looking. Out of boredom, I say. We are both very poor liars. The mountain missed you.”",
      thought: "I would rather like her to succeed one day, now that there is someone on this mountain worth looking at.",
    },
    {
      event: "guardianWon",
      text: "“I taught a girl to read the stars once, young master, and she read further than I meant her to.” *Mo Qing raises his cup to the dark.* “She would tell you that guardian had a page, and that the page ended otherwise. I only know a small dim star over the ridge went out tonight, and the sky looked more honest without it.”",
      thought: "A century I spent apologising to her for teaching her, and tonight I wished she were here to watch his sky with me.",
    },
    {
      event: "guardianWon",
      flag: "ms_moqing_4",
      text: "“The old almanac says a guardian’s death turns the season early in its valley, brother.” *Mo Qing holds out a twig of plum, three buds opened in the cold.* “A herder brought it up the ridge. I cannot see it, but I am told it is pink. Shall we agree that it was written, and that you rewrote it, and that it is pink?”",
      thought: "I used to say it is written and mean it; now I say it was written and grin, and he is the reason for the change of tense.",
    },
  ],

  huaqing: [
    {
      event: "breakthroughFailed",
      text: "*A letter on plain paper, the Cloud Throne’s seal set aside.* “A thousand years ago my husband went into a tribulation that should have been gentle, villain, and did not come out.” *Her hand does not waver.* “Yours was not gentle, and you came out. I will be at the Cloud Palace window until I have that in writing from you. Write.”",
      thought: "Wen Jue never wrote back; I have waited for a letter from a crossing once before, and I am not built to do it twice.",
    },
    {
      event: "breakthroughFailed",
      text: "“My second consort, Yuan, was a calligrapher, villain. When I was ill he wrote me one character a day, very slowly, so I would have something to look forward to.” *The slip carries a single character, carefully made:* rest. “I am not a calligrapher. That took nine attempts. Look forward to tomorrow’s.”",
      thought: "Nine ruined sheets on my study floor, and I have not felt so foolish, or so young, in a thousand years.",
    },
    {
      event: "welcomeBack",
      text: "“Celestial nectar is served in jade at court, villain. I drink mine from a plain clay cup, because Wen Jue did.” *A plain clay cup arrives with the letter, empty.* “I keep one for each person I would drink with in private. There are four. Yours is the newest. Do not break it; they are hard to replace, and I would have to admit why.”",
      thought: "Four cups, and two belong to the dead, and I wanted the living to outnumber them for once.",
    },
    {
      event: "welcomeBack",
      text: "“In your absence the Tribunal circulated a rumour that I had grown tired and meant to abdicate, villain.” *Her letter is crisp as frost.* “I held three audiences, two trials and a banquet in a single day to refute it. It was exhausting. Come back and be the reason I take an afternoon off, so that they can see I choose to.”",
      thought: "Three thousand years of never resting where anyone could see, and I find I would like to rest where he can.",
    },
    {
      event: "guardianWon",
      text: "*A golden dispatch arrives before sunset.* “Your guardian reached my hall before the second bell, villain. Clean, economical, and deeply irritating to the Tribunal's old guard. Adequate.” *Beneath, crossed out and rewritten:* “More than adequate.”",
      thought: "I said adequate aloud at court and three ministers looked at one another. They have learned what the word means now.",
    },
    {
      event: "guardianWon",
      text: "“When I was a girl, a sky-tearing rebel visited the Upper Heavens, and her visit is still taught to young courtiers as a disaster.” *Hua Qing’s letter is brief.* “Your guardian will be taught at my court as a lesson. I have written the lesson myself. It is one line: Do not underestimate the lower realm. Several ministers are already sulking.”",
      thought: "I have spent a millennium telling my court the lower realm is beneath their notice, and I have enjoyed being wrong more than I ever enjoyed being right.",
    },
  ],

  xinglan: [
    {
      event: "breakthroughFailed",
      text: "“Three friends of mine died for rebellions the Script Corrected, villain, and after the third I stopped writing anything in the margins.” *Her letter is cool, the hand very small.* “You failed a crossing tonight and the margin is still yours. I checked. I am writing in it again, in charcoal, so that I can rub it out later and pretend I didn’t.”",
      thought: "Their names are the only thing I ever wrote in a margin and kept, and now his is beside them, for a happier reason.",
    },
    {
      event: "breakthroughFailed",
      text: "“The Script stopped my ageing at twenty-two so I would stay a perfect prize, villain.” *Xing Lan’s letter breaks off mid-sentence and resumes on a second sheet.* “Which means I have had five hundred years to learn every remedy for a recoiled crossing and no one worth using them on. Steep the third packet. Not the second. The second is for heroes; it tastes of nothing.”",
      thought: "Five hundred years of remedies with no one to give them to, and I sent the whole box, which is not at all like me.",
    },
    {
      event: "welcomeBack",
      needs: ["moqing"], text: "“Mo Qing tells me he has forgiven himself the blindfold, villain, and asked whether I have forgiven him the century of silence.” *Xing Lan’s letter is crisp.* “I told him I would decide when you came home, since I could think of nothing else while you were away. You are home. I have forgiven him. Do not tell him it was because of you.”",
      thought: "I held that grudge for a hundred years and dropped it in a day, because I was in too good a mood to carry it.",
    },
    {
      event: "welcomeBack",
      text: "“There was a meteor shower over Starfall while you were gone, villain, and for once I did not catalogue it.” *Enclosed is a scrap of star-paper bearing nothing but a date.* “I watched it with no brush in my hand, which I have not done since I was six. I was saving it to describe to someone. Come and let me describe it.”",
      thought: "The Court took me at six on the night a star fell, and this time I watched one fall and wanted nothing from it.",
    },
    {
      event: "guardianWon",
      text: "“Qing Mo and I have written to each other for three hundred years, villain, mostly to disagree.” *Xing Lan’s letter is short.* “Today she wrote that she had entered your guardian in the Annals, and I wrote back that it was the first entry of hers I would not edit. She has framed my letter. I am mortified.”",
      thought: "Three centuries of red ink across her pages, and the one I left clean was about him.",
    },
    {
      event: "guardianWon",
      text: "“Hua Qing is the only ruler who ever asked my opinion before my prophecy, villain.” *The letter is dry.* “She wrote today to ask what I thought of your guardian. My opinion: the page was badly drafted and you edited it with a sword. Hers, appended: adequate. We have agreed to disagree about the word.”",
      thought: "Two women who have read too many endings, passing notes about one man like schoolgirls; I hope the Script is watching.",
    },
  ],

  chiyue: [
    {
      event: "breakthroughFailed",
      text: "“Ten thousand years ago a very polite young Sovereign came to my rim to tell me no, boy, and I gave him a cup of my worst wine for his trouble.” *Chi Yue’s note is scrawled on the back of an old treaty.* “He failed his next crossing too. I sent him a jar then and I’m sending one now. Some habits are older than empires.”",
      thought: "He drank the first jar to be courteous and the second to be friends, and I am curious which this one will be.",
    },
    {
      event: "breakthroughFailed",
      text: "“I outlived three Immortal Monarchs out of pure spite, boy.” *Chi Yue’s seal smokes faintly on your desk.* “Every one of them failed a crossing at least once, and two of them sulked for a century. One night to sulk, boy. After that I want you upright and spiteful. I have a fourth to outlive and I’d like the company.”",
      thought: "Every one of those Monarchs climbed, and I never leaned forward for any of them; I lean for him.",
    },
    {
      event: "welcomeBack",
      needs: ["chilian"], text: "“Three hundred years, boy, and today my granddaughter’s envoy and mine arrived at your gate in the same hour with the same question.” *Chi Yue’s note is gleeful.* “Neither would speak to the other. Both asked where you were. I am counting it as a conversation, our first in three centuries. Come home more often; you’re good for the family.”",
      thought: "I keep count of the days since she last spoke to me, and today I drew a small mark beside the number and don’t know what to call it.",
    },
    {
      event: "welcomeBack",
      text: "“Every dusk I sit on the rim of the Abyss and count the lights of the lower world, boy. It’s the only census I trust.” *Chi Yue’s letter is in her largest, laziest scrawl.* “Yours was dark for days. The count was off by one, and I was in a foul temper with the whole world. It’s correct again. The world is forgiven.”",
      thought: "I have watched empires go dark without blinking, and one missing lamp on a hill had me pacing my own rim.",
    },
    {
      event: "guardianWon",
      text: "“I once threw a mountain at Heaven’s favourite daughter by way of greeting, boy. She still mentions it.” *Chi Yue’s note comes with a single small pebble that glows faintly.* “Here’s a pebble from the same range, for your guardian. Smaller gift, better aim. I am mellowing in my old age.”",
      thought: "My gifts have always been threats; this pebble is only a pebble, and I hope he can tell.",
    },
    {
      event: "guardianWon",
      text: "“Heaven is sending dead heroes at my rim again, boy, and they all fight as if a crowd were watching.” *Chi Yue’s letter is lazy and pleased.* “You fought your guardian as though no one were. That’s the difference between them and you, and it’s why I’ve stopped bothering to watch them.”",
      thought: "Performers I have watched by the thousand; the one man who never performs is the one I can’t look away from.",
    },
  ],
};
