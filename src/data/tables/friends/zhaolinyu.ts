import type { FriendWords } from "./types";

// Zhao Linyu in full: prices, terms, beads, and short sentences when she forgets to count. She has a harbour now, a clerk war
// over a teapot, a light she is building in secret, and her father’s old rod.
export const FRIEND_ZHAOLINYU: FriendWords = {
  id: "zhaolinyu",
  game: "tiles",
  pick: `A mixed lot, stacked, sold as seen. *Click.* I do love a house clearance. After you.`,
  plays: {
    pitch: {
      in: [`Two points. I’d pencilled in one. I hate revising upward.`, `Delivered, undamaged. Sign here.`, `In. That’s going to cost me the good biscuits.`],
      inHers: [`Two! Straight off the shelf!`, `In. I’ve been practising with quills and a clerk’s hat.`, `Banked. Don’t touch it, it’s maturing.`],
      ear: [`The ear? Who’s your supplier?`, `Three points for a hole that size. That’s a criminal margin, Sovereign.`, `Noted. Twice, because I didn’t believe it the first time.`],
      earHers: [`Three! On a speculative throw! Somebody frame the vase!`, `The ear, the ear! I’m perfectly calm. *She is standing on her chair.*`, `Father’s wrist, that. He used it for olives.`],
      miss: [`Breakages must be paid for.`, `That’s gone to the floor. The floor never buys anything.`, `Oh dear. I’ll mark it down as water damage.`],
      missHers: [`That arrow was defective. I’ll have the maker’s name.`, `A write-off. Avert your eyes.`, `I sneezed on the release. It’s seasonal. It’s tax season.`],
      plan: [`Two points steady or three points risky. If you’re ahead, take the steady. If you’re behind, you can’t afford to be sensible.`, `They’ve moved the vase again. They do that with sale rails too. Look first, then throw.`, `Bend your knees. You’re throwing as if you were handing back a bad coin.`],
    },
    tiles: {
      rare: [`You’ve sold us as a pair! Three points! I’d have put us in a catalogue!`, `Your face and mine, gone to a private buyer. Well. At least he’s handsome.`],
      rareHers: [`You and me, matched and off the market. Three to the house of Zhao.`, `I’ve found the only two pieces on this table I’d have paid double for.`],
      stir: [`No two alike. Everything back in the box and shake it.`, `Dead stock. Stir. I do this with my warehouse every spring.`],
      plan: [
        `A tile’s only for sale if nothing’s on top and one long side’s open. Don’t go haggling for what’s bricked in.`,
        `Lift the pair that’s worth most before you lift the pair that’s easiest. The easy one will wait. I won’t.`,
        `Check what you’re uncovering. You open the crate, Sovereign, and I walk off with what was in it.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `I win, so you’re hired. One quarter of an hour as my auctioneer. *She thrusts a soup ladle at you for a gavel.* The lot is this biscuit. It’s the last. Make me want it. I warn you, I’ve bought from the best.`,
        pay: ["Who’ll start me at ten?", "It has a crack in it"],
        back: `Fifteen. Twenty! That’s me bidding against me again. *She’s bitten it before the ladle comes down.* Sold. You’ve a wonderful voice for separating people from their money. I feel quite robbed.`,
      },
      {
        line: `Forfeit! You carry the abacus until sundown and you click it whenever you catch me being charming. Out loud. I want data. My clerks say it never happens and I say it’s a sampling error.`,
        pay: ["*Click.*", "I’ll need more beads"],
        back: `That wasn’t even... I was only asking for the salt! *Click.* Stop it. *Click.* Oh, you’re going to be unbearable by supper, and I’m going to have such lovely figures.`,
      },
    ],
    night: [
      {
        line: `Winner takes the lot. The lot’s you, so there’s no hurry. *She walks one gold nail down her own fastenings, and stops at the last.* This one never went in the catalogue. I want to watch the first viewing.`,
        pay: ["Is there a second viewing?", "I’ll take it as seen"],
        back: `*She has forgotten to have a price ready.* You looked up. At my face. Nobody looks up from the goods, {name}. That’s... come here. The shop’s shut.`,
      },
      {
        line: `Let’s talk about interest. I have some. *She takes your lap like a reserved chair, and lets the ledger-robe slide off one shoulder.* Do tell me when you’ve finished reading. I can wait. I can’t, actually.`,
        pay: ["So much small print", "I’m a slow reader"],
        back: `Slower than that? *It’s half a honk and half a sigh, somewhere under your ear.* I shall have to charge you by the hour. I shall have to abolish hours.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "zhaolinyu_g_crab",
        about: ["fengzhi"],
        when: { arc: "pa_two_queens_one_harbour" },
        line: `Feng Zhi and I dine once a month, and whoever orders less wins. This time she had a lettuce leaf. So I had water. We sat there for two hours, starving, being gracious. The cook came out and cried.`,
        replies: [
          { say: "Who gave in first?", back: `We heard a stomach. We’ll never know whose. *Click.* She said, ‘It is decreed that somebody shall bring crab.’ We ate eleven. With our hands, Sect Master! She’s a lovely technique with a claw. I may have said so.`, later: `Feng Zhi’s sent me a silver crab pick. Engraved. ‘For the loser.’ I’ve sent her the matching one. It says the same.` },
          { say: "You enjoy those dinners", back: `They’re a strategic necessity. I’ve blocked them out in gold until the year after next. *She squares the edge of a tile.* She laughs at my umbrella story. Every time. I’ve stopped telling it to anyone else.` },
        ],
      },
      {
        id: "zhaolinyu_g_holiday",
        about: ["baizhan"],
        line: `I gave Bai Zhan a week’s leave. Paid. He’s spent it outside my office door, on a chair, in his other coat. I said, ‘You’re off duty.’ He said, ‘Know I am.’ And he moved the chair out of the draught.`,
        replies: [
          { say: "Send him somewhere nice", back: `I bought him a passage to the coast. A cabin! With a window! He asked if I’d be on the boat. I said no. He said the coast sounded damp. *She’s cross, and it isn’t working.* What do you do with a man like that?`, later: `I went to the coast myself, in the end. Bai Zhan stood in the sea with his boots round his neck, and he said, ‘Big.’ Best money I’ve spent since spring.` },
          { say: "Sit out there with him", back: `I tried it. We had buns. Nobody wanted anything signed. He told me I used to fall asleep on the grain sacks with my mouth open. I own a fleet! I asked him to tell it again.` },
        ],
      },
      {
        id: "zhaolinyu_g_teapot",
        about: ["qingcheng"],
        line: `Qingcheng is selling me a teapot. We opened in the spring. She said forty, I said nine, she said thirty-nine and that my shoes were tired. That was eleven weeks ago. We’re at twenty-six, and neither of us drinks out of it.`,
        replies: [
          { say: "Is it a good teapot?", back: `It’s frightful! It’s got a heron for a spout. It pours down your sleeve. *Click, click, dreamily.* I’d pay twenty-six this minute. But then it’d be over, and what would I do on Wednesdays?`, later: `Qingcheng dropped to twenty-five, out of nowhere, with a straight face. I went up to twenty-seven. She had to sit down. We’re both very shaken.` },
          { say: "Offer her thirty and end it", back: `Offer over the ask? To Gu Qingcheng? She’d think I was dying. She’d send flowers, and then she’d send the bill for the flowers.` },
        ],
      },
      {
        id: "zhaolinyu_g_gift",
        about: ["liuqing"],
        line: `Something’s wrong with Liu Qing. She sent me a rumour yesterday and there wasn’t an invoice. I’ve been through the envelope. I held it over a candle. All it says is ‘Thought you’d like this one.’ What does she WANT?`,
        replies: [
          { say: "She thought you’d like it", back: `For... nothing. *She sets the word down carefully, as if it might go off.* It was about a duke and a trapdoor. I did like it. Oh, no. I’ll have to get her something. How do you price ‘something’?`, later: `I sent Liu Qing a pear. One. No card, no terms. I’d to walk round the block. She’s written back, ‘How is your fever?’` },
          { say: "Pay her anyway", back: `I did! She returned it! With a second rumour! I’m two behind now, Sect Master, and she’s only got to keep being nice to me and I’ll be ruined.` },
        ],
      },
      {
        id: "zhaolinyu_g_cricket",
        about: ["xiewuyou"],
        when: { office: { id: "chancellor" } },
        line: `I do the Shadow Hall’s books as a favour to your Chancellor. Xie Wuyou’s expenses came in this morning. ‘Ink. Lamp oil. One false beard, river quality. Salary, cricket.’ I’ve queried the beard. I know better than to query the cricket.`,
        replies: [
          { say: "What does a cricket earn?", back: `More than my second cellarman. And there’s a pension. *She pushes a receipt across to you.* Look. It’s signed. There’s a little footprint. I’ve been in business ten years and I have never seen a cleaner set of accounts.`, later: `I tried Xie Wuyou on the beard. He produced it. He put it on. I’ve approved the beard, Sect Master, and a second one, for me.` },
          { say: "Approve everything", back: `Everything? *Click.* Do you know what you’ve just done? He’ll have a boat by Friday. He’ll have an underwater grotto. I shall approve it in stages, and ask to be shown round.` },
        ],
      },
      {
        id: "zhaolinyu_g_teacups",
        about: ["baizhan"],
        when: { flag: ["fang_yi_released"] },
        line: `Fang Yi’s got a shop. Fourth Lane, crockery. After you settled his debts I gave him a month. It’s been a good deal longer. Bai Zhan went in and bought a jug at the full price, and told him it was a good jug.`,
        replies: [
          { say: "Is it a good jug?", back: `It leaks. Bai Zhan’s stood a plant in it. *She pushes a bead to and fro without counting it.* That boy bid against me for everything, and he dusts now. Every cup. I watched him from across the lane. I didn’t hate it.`, later: `I went into Fang Yi’s shop. He went white as his plates. I bought six and told him that he was undercharging. He’s put the price up by a copper. It’s a start.` },
          { say: "Do you still resent him?", back: `I resented what he was fed. All that luck, and somebody’s till short every time. *No click.* Without it he’s a man who’s a bit too fond of saucers. I can do business with that. Father would’ve given him credit.` },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `You’ve taken {realm}! I heard at breakfast, and by lunch I’d had six men in asking what you mean to do about the tolls. I said that you hadn’t told me. Then I looked mysterious. I’ve sold four warehouses on the strength of it.`,
          replies: [
            { say: "I hadn’t thought about tolls", back: `*She closes her eyes, like someone hearing music.* Don’t. Leave them be for a year. Let the carters talk about it in every inn from here to the sea. You couldn’t buy that. I’ve tried.` },
            { say: "What do they make there?", back: `Mostly speeches, and a really excellent rope. Nobody’s ever told them about the rope! They tie up goats with it! I’ve bought the goats, too, it seemed only fair.`, later: `The rope from your new realm’s on every ship in my harbour. The goats are fine. One of them’s eaten a contract. I liked it better without that page.` },
          ],
        },
      ],
      arrival: [
        {
          line: `{who}’s joined us. I sent up the welcome basket: soap, candles, a decent pillow, and a note explaining that it’s free. I underlined ‘free’. The last person thought it was a bill and tried to pay me in turnips.`,
          replies: [
            { say: "Did {who} like it?", back: `The basket came back washed, with a jar of something pickled in it. That’s a counter-offer. That’s breeding. I’ve opened an account in the name of {who} and put one kind thought in it.` },
            { say: "You send those yourself?", back: `The household does. *Click.* I tie the ribbon. I had nobody’s ribbon when I started. Well, I had a bailiff’s. It isn’t the same colour.`, later: `{who} has asked me where the ribbon’s from. I’ve sent the whole reel. Don’t look at me. It was an old reel.` },
          ],
        },
      ],
      wedding: [
        {
          line: `So you’ve married {who}. I did the flowers at cost. I want that on record. Every peony in three provinces, and I sat in the second row and I didn’t add up a single thing until the soup.`,
          replies: [
            { say: "You looked lovely", back: `I looked solvent. *Then the beads go quiet under her palm.* I looked at {who}’s hands, actually. They were shaking. So I winked. She winked back! We’ve never discussed it.`, later: `I had {who} to tea, just the two of us. We’ve compared notes about you. There’s a chart. You come out of it rather well above the shoulders.` },
            { say: "You’re not out of pocket?", back: `On paper, dreadfully. Come and sit on the arm of my chair for five minutes and I’ll call it square. Ten, and I’ll owe you change.` },
          ],
        },
      ],
      office: [
        {
          line: `I see {who} has an office of state. *Click.* I’ve sent round a proper lamp. People ruin their eyes in the first month, trying to look important by candlelight. Then they order spectacles from me. So really I’ve acted against my own interests.`,
          replies: [
            { say: "That’s generous of you", back: `It’s a very expensive lamp. I’d like it back in thirty years. *She waves you off.* I’m joking. Twenty.` },
            { say: "Will {who} manage?", back: `Watch the in-tray, not the face. If the tray’s empty by dark, worry. Either everything’s being solved or everything’s in a cupboard. My first year, Sect Master, I’d such a full cupboard.`, later: `I looked in on {who}. The tray was half full and there was half a bun in it. That’s exactly right. I’d invest.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}! I’d only just had you revalued! *She holds out a sheaf of paper, helplessly.* I insure you, you know. The underwriters came up the hill, looked at the sky over your roof, and went home without their hats.`,
          replies: [
            { say: "What am I insured for?", back: `The form asks for ‘replacement cost’. I leave it blank every year. This time I wrote ‘none available’. They’ve accepted it. They were very quiet about it.` },
            { say: "You insure me?", back: `Against fire, flood, theft and heroes. *Shorter.* It’s a stupid policy. If it ever paid, I wouldn’t want the money.`, later: `The underwriters have written about you, Sect Master. They say that at this level it’s no longer clear who’d be insuring whom. I’ve cancelled the flood.` },
          ],
        },
      ],
      shadow: [
        {
          line: `You settled that nasty business under our own walls. By hand! Do you know what I pay in guards? My premiums dropped a tenth overnight. I went to the window and I said ‘Thank you’ to a hillside.`,
          replies: [
            { say: "The hillside says you’re welcome", back: `The hillside should wear a warmer coat when it goes out at night. I’ve ordered one. It’s lined. Tell the hillside to try the sleeves.` },
            { say: "I’ll take the tenth", back: `*Click.* You’ll take five per cent and dinner. *Click.* You’ll take dinner, and I’ll feed you the other five.`, later: `That coat for the hillside’s arrived. It’s in your wardrobe. If anybody asks, the hillside’s broad in the shoulder.` },
          ],
        },
      ],
      ruling: [
        {
          line: `I read your ruling in that dispute. Twice. You could have fined them both, and you’d have made a tidy sum. My chief clerk’s in mourning for it. I’ve told him that there’s such a thing as money you’re better off not having.`,
          replies: [
            { say: "Did he believe you?", back: `He asked me to put it in writing, for the wall. *She blows an escaped hair off her nose.* I had to write it four times. My hand kept adding ‘within reason’.` },
            { say: "Fair’s good for trade", back: `It is! They’ll both come back to that market, because neither of them got skinned. That’s two stalls’ rent, for ever. You’re the slowest, slyest investor I’ve ever met.`, later: `Those two from your hall have gone into partnership. Eels. I’ve bought in. A small share. I like to back a decent verdict.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `{who} won at {game}, and I had you at five to one on. My own book! I’ve paid out to a gardener. He bought me a bun with it, Sect Master. Out of pity.`,
          replies: [
            { say: "Was it a good bun?", back: `It was a delicious bun. That’s what made it so bitter.` },
            { say: "Bet on me next time, too", back: `I always do. I’ve been told it’s a weakness. I’ve been told by the gardener.` },
          ],
        },
        {
          line: `I’ve reviewed your loss to {who}. Poor opening, sentimental middle, collapse in the final quarter. I’ve seen silk firms go the same way. Shall I send in the receivers?`,
          replies: [
            { say: "I’d rather have a loan", back: `Of what? Nerve? I’ve plenty. Here. *She squeezes your hand, hard, for exactly two seconds.* Repay when able.` },
            { say: "I was being chivalrous", back: `Chivalry! I’ve a whole warehouse of that. Nobody ever comes back for it.` },
          ],
        },
      ],
      won: [
        {
          line: `You beat {who} at {game}. Up four points at the close! I’ve had the result chalked on the board outside, between tin and barley. There was a small crowd. Somebody cheered. It may have been me.`,
          replies: [
            { say: "Above tin, I hope", back: `Well above tin. Just under saffron. Nobody’s ever going to beat saffron, don’t take it to heart.` },
            { say: "You chalked it yourself?", back: `The boy can’t spell ‘victorious’. *She hides a white cuff under the table.* It’s got to be done properly.` },
          ],
        },
        {
          line: `I’ve just come from {who}, who’d like it known that the light was bad, the chair was low, and somebody was humming. Three excuses for one game. I offered to buy the lot. I’ve clients who’d use them.`,
          replies: [
            { say: "I was the one humming", back: `*She stares at you.* Deliberately? That’s sharp practice. That’s disgraceful. What tune? I’ve a meeting at four.` },
            { say: "It was a fair game", back: `I’m sure. I’ve never met a fair game that didn’t leave somebody describing the furniture.` },
          ],
        },
      ],
    },
    views: {
      baizhan: `Bai Zhan taught me to ride, spit and pay on time. When the creditors came he stood in our hall with that spear, and he said, ‘She’s having her supper.’ They waited. Eleven grown men, in the rain! I ate as slowly as I could. I’ve never told him that I was watching his back the whole time, through the soup.`,
      fengzhi: `We met over a tax. She corrected my posture. I corrected her sums. Neither’s got over it. *Click.* Feng Zhi holds that city’s walls up with her bare hands, on no sleep, and she’d sooner be exiled again than hear me say so. So I’ve just paid the wall tax early. She’ll know. She’ll be livid.`,
      liuqing: `She bought herself. I’ve bought harbours and I’ve never made a purchase like that. I asked Liu Qing once what it cost, professionally, and she told me, to the coin. Then she told me what it cost after that. I haven’t used that figure anywhere. I pay her on the first of the month, before the staff.`,
      qingcheng: `Every merchant ought to have one person who won’t be charmed. Mine’s Gu Qingcheng. She once let me talk for an hour, thanked me, and named the exact sum I’d been hiding under the talk. I went home and doubled my accountants. Then I sent her a ham. It’s how one says, ‘Please never work for anyone else.’`,
      waner: `Wan’er owes me for eleven gowns. She pays in entrances. She sweeps into my sale room, she gasps at some dreadful vase, and it goes for triple. Then she comes round the back and takes her shoes off. She says I’m the only one who never asks if she’s all right. I’d put a stool out. I’d thought that covered it.`,
      sutang: `Su Tang sells information by the cup, and she undercharges! I told her that for the good of the market she must double it. She said, ‘Then the porters couldn’t have any, miss.’ I’d no answer. I looked up what my porters pay for tea. I’ve been buying it for them since. One sentence, that cost me.`,
      linyue: `I offered Lin Yue a clinic of her own. Marble steps, brass plate. She asked if the money could be bandages. I said there’d be nothing to see. She said, ‘You’d see people walking about.’ I’ve a great many things with my name on, Sect Master. I go down on market days and count the ones who aren’t limping.`,
      yingxue: `She burned my fur. I sent Ying Xue the best sable I had, and she wrote back, ‘Warm. Thank you. For about an hour.’ I was furious for a week. Then I had a coat made to her pattern. Hare, ugly as sin. I’ve worn it every winter since. If you tell her that, I’ll foreclose on you.`,
    },
  },
  pastime: {
    kind: "fish",
    title: "The Harbour Wall",
    place: "The east wall, low tide",
    start: [
      `Bring that bucket. I own every rope, crane and plank you can see from here, and I’ve never got a fish out of it that I didn’t pay for. That’s about to change.`,
      `Shoes off, Sect Master. Legs over the edge. This is Father’s rod, and if anyone from the guild comes by, we’re inspecting the wall.`,
      `I’ve worked out what a herring costs me caught this way. Rod, bait, two hours of my time. *Click.* Ninety silver each. Come on, hurry up!`,
    ],
    mid: [
      `Don’t twitch! It’s only browsing.`,
      `The moment it goes under, close the deal. No second thoughts.`,
      `That was a wave. I nearly signed for a wave.`,
      `Father used to say, let him think that it’s his idea.`,
      `Shh. Something down there’s doing its sums.`,
    ],
    splendid: [
      `Three out of three! *The honk goes clean across the harbour, and four gulls take off.* I don’t care who heard! Look at them! I’m going to wear one!`,
      `You pulled so fast that my hat went in. I’ll never see it again, and it was from the capital. I’ve never been so pleased with a loss. Again tomorrow.`,
      `We’re eating these on the wall with our fingers. I’ve sent back the cook. I told him that the owner’s in a meeting with her supper.`,
    ],
    fair: [
      `Some in the bucket, some still trading. I call that a steady quarter. The one that got away has my best hook in his lip. He’s wearing gold thread, that fish. He’s the best dressed thing in the bay.`,
      `That comes to about two hundred silver a mouthful. *She licks her thumb.* Worth it. Don’t tell the clerks. Do NOT tell the clerks.`,
      `It’s respectable. The old men along the wall nodded at us. They’ve never nodded at me before! They just used to stand up.`,
    ],
    poor: [
      `An empty bucket. In my own harbour! I’ll have the fish spoken to. *Then she leans back on her hands and looks at the masts.* I’ve lost two hours, and I can’t find where it hurts.`,
      `They ate the bait and left. No deposit, nothing signed. I’ve been doing business with amateurs for ten years, and I’ve just been cleaned out by a sprat.`,
    ],
    talks: [
      {
        id: "zhaolinyu_p_parcel",
        line: `A parcel turned up. Bonded warehouse, back wall, under some canvas. Addressed to Father. It’s been there for twenty years, waiting for somebody to pay the storage. I paid it. All of it. It’s a kite, Sect Master. It says, ‘For a girl of nine.’`,
        replies: [
          { say: "Have you flown it?", back: `It’s silk. It’s a goldfish with a very stupid face. *No beads, nothing. She is looking hard at the water.* He never said it was lost. He must’ve thought that I’d ask. I never knew that there was anything to ask for.`, later: `I flew the goldfish. Off this wall, at six in the morning, in my nightgown and Bai Zhan’s boots. The string snapped, over the bay. I let it go. I’ve had it, now.` },
          { say: "What did the storage come to?", back: `Four hundred and six. For a kite that cost him two. *It starts as a laugh.* I didn’t even argue! The clerk kept waiting for me to argue. I just stood there with my purse open like somebody’s aunt.` },
        ],
      },
      {
        id: "zhaolinyu_p_light",
        line: `See the end of the wall? I’m building something there. A light. The little boats come in blind on foggy nights and they can’t pay a pilot. I’ve hidden it in the accounts under ‘seagull prevention’. You mustn’t tell anybody.`,
        replies: [
          { say: "Why hide a kindness?", back: `Because I’ve a reputation! *She draws her knees up.* ...There was a boat last winter. Two brothers. I heard them shouting, and I couldn’t tell from where. I’d like to not hear that again.`, later: `The light’s lit. The fishwives have named it Old Goldtooth. They think that some eccentric paid for it. I stood behind them on the quay and agreed that he sounded awful.` },
          { say: "Let me pay for half", back: `Half! *Her hand goes to the abacus and comes away.* All right. But you’re down as a seagull. I’m sorry. It’s the only line I’ve got left with any room in it.` },
        ],
      },
      {
        id: "zhaolinyu_p_meng",
        line: `You see that old man with the pipe? That’s Meng. He’s told me I hold my rod like a parasol. Then he fixed my thumb. He’s no idea who I am. He thinks I gut herring for the Zhaos. He says that they’re hard, but they pay.`,
        replies: [
          { say: "Aren’t you going to tell him?", back: `And lose my thumb lessons? *She turns her face up to the sun.* He asked what I earn. I made up a figure. He was outraged for me. He says he’ll have a word with the old dragon herself, if he ever sees her.`, later: `Meng found out. I came down in the gold, straight from a launch, I’d forgotten. He looked at me for a bit. Then he said, ‘Your thumb’s slipped again, herring girl,’ and made room.` },
          { say: "Hard, but they pay", back: `I know! I’ve been awake since! *Click, without looking.* I had it embroidered on a cushion. I’ve been called a lot of things in this harbour, and that’s the first I’d put over the door.` },
        ],
      },
    ],
  },
};
