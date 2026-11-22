// More player replies for Pavilion gatherings, 12 per occasion (written with Gemini, Nov 2026).
// 12 NEW replies per occasion (48 total), non-overlapping with reference/gathering_replies_current.json.

import type { GatheringOccasion } from "../../types/game";
export type ReplyTone = "noble" | "charm" | "intimate" | "villain";

export const NEW_GATHERING_REPLIES: Record<
  GatheringOccasion,
  { tone: ReplyTone; label: string; prompt: string }[]
> = {
  banquet: [
    // noble (3)
    {
      tone: "noble",
      label: "Pour the first cup for the quietest guest at table",
      prompt: "The loudest voices never want for wine. Tonight the first pour belongs to the one who has borne the heaviest silence.",
    },
    {
      tone: "noble",
      label: "Honour the empty cup set for those we lost",
      prompt: "Before we eat, leave one cup untasted at the head of the table. Cloudpeak remembers everyone who carried us this far.",
    },
    {
      tone: "noble",
      label: "Compliment the kitchen and share the finest dish",
      prompt: "No cultivator climbs on pride alone. Pass the hot pot round, and save the choicest cuts for those who worked through dusk.",
    },
    // charm (3)
    {
      tone: "charm",
      label: "Challenge the table to a poetry duel",
      prompt: "One line each, and it must rhyme with the last. Whoever falters drinks a full cup.",
    },
    {
      tone: "charm",
      label: "Bet your finest jar on a chopsticks contest",
      prompt: "That last jade dumpling belongs to whoever catches it mid-air without using Qi. Show me steady hands, not realms.",
    },
    {
      tone: "charm",
      label: "Ask everyone to name the worst wine they ever drank",
      prompt: "Good vintage makes people polite, and politeness ruins a feast. Tell me the foulest brew you ever endured for duty.",
    },
    // intimate (3)
    {
      tone: "intimate",
      label: "Trade wine cups across the lantern light",
      prompt: "Your cup looks sweeter than mine. Trade with me, and let the rest of the table pretend they didn't notice.",
    },
    {
      tone: "intimate",
      label: "Feed a honeyed fruit to the guest beside you",
      prompt: "You've talked more than you've eaten all evening. Open up, or I'll keep offering until the whole table stares.",
    },
    {
      tone: "intimate",
      label: "Touch knees under the banquet table and smile",
      prompt: "Stay a little longer after the plates are cleared. This feast is only the prelude to the conversation I actually want.",
    },
    // villain (3)
    {
      tone: "villain",
      label: "Serve wine confiscated from a humbled rival",
      prompt: "Taste that carefully. It came from a rival cellar whose master swore Cloudpeak would never see autumn.",
    },
    {
      tone: "villain",
      label: "Toast the fools currently writing our obituary",
      prompt: "Drink to our enemies across the provinces. They are spending tonight rehearsing speeches for a victory they will never see.",
    },
    {
      tone: "villain",
      label: "Ask which seat at this table costs our foes the most sleep",
      prompt: "Look round this feast and tell me honestly: which one of us do you think gives the Tribunal the worst nightmares?",
    },
  ],

  hotspring: [
    // noble (3)
    {
      tone: "noble",
      label: "Let the mountain silence hold for a few breaths",
      prompt: "No reports and no blades by the water's edge. Lean back against the warm stone and let the spring take the ache from your shoulders.",
    },
    {
      tone: "noble",
      label: "Brew mountain tea on the flat rock beside the pool",
      prompt: "The mineral water wakes the meridians, but a clear tea keeps the head light. Pass your cups along the bank.",
    },
    {
      tone: "noble",
      label: "Thank everyone for carrying Cloudpeak's weight",
      prompt: "Out there we wear armour and titles. Here in the steam, let me simply say I am grateful you chose this mountain.",
    },
    // charm (3)
    {
      tone: "charm",
      label: "Float a lacquered tray of fruit across the pool",
      prompt: "Catch the tray before it drifts into the reeds, and you get first pick of the chilled plums. Mind the current.",
    },
    {
      tone: "charm",
      label: "Tease whoever is clinging to the cool edge",
      prompt: "You've walked through lightning and beast dens, yet a hot spring has you edging toward the shallows. Come into the deep water.",
    },
    {
      tone: "charm",
      label: "Challenge everyone to hold their breath under the waterfall",
      prompt: "The warm cascade clears a stubborn bottleneck faster than half a week of sitting. First one to flinch pours the next round.",
    },
    // intimate (3)
    {
      tone: "intimate",
      label: "Ease the knots from a tired shoulder in the water",
      prompt: "Turn round and stop guarding your back for once. Let me work the tension out of your shoulders while the water is hot.",
    },
    {
      tone: "intimate",
      label: "Brush a wet strand of hair away from their cheek",
      prompt: "The steam suits you far too well. Stay right where the lantern light hits the water; I'm not done looking.",
    },
    {
      tone: "intimate",
      label: "Guide their hand beneath the warm surface",
      prompt: "Every scar tells a story you never bother to mention. Stay close in the mist and let me learn the rest of them.",
    },
    // villain (3)
    {
      tone: "villain",
      label: "Remark on how calm a predator looks at rest",
      prompt: "Our rivals picture us plotting in dark cellars. It pleases me that we dismantle their empires while soaking in warm water.",
    },
    {
      tone: "villain",
      label: "Compare scars like trophies from old enemies",
      prompt: "Every mark the steam uncovers belongs to someone who underestimated us. Tell me which of them lived long enough to regret it.",
    },
    {
      tone: "villain",
      label: "Ask whose spirit vein should warm our next bathhouse",
      prompt: "Cloudpeak's spring is pleasant, yet the Nine Provinces hold finer veins. Name the domain whose waters we should claim next.",
    },
  ],

  council: [
    // noble (3)
    {
      tone: "noble",
      label: "Check the supply ledgers before any march",
      prompt: "Before we draw a single arrow on this map, show me the grain and medicine tallies. No disciple bleeds for an ill-fed plan.",
    },
    {
      tone: "noble",
      label: "Assign someone to argue against your own plan",
      prompt: "Tear my proposal apart right now while it is only ink on paper. I want our flaws found by friends, not by enemies.",
    },
    {
      tone: "noble",
      label: "Offer an honourable road out to wavering rivals",
      prompt: "Leave one gate open in the encirclement. Men who see a way to keep their dignity surrender far faster than men backed against a wall.",
    },
    // charm (3)
    {
      tone: "charm",
      label: "Slide a weiqi stone across the map with a grin",
      prompt: "Everyone looks ready for a funeral, and we haven't even lost a pawn. Watch what happens when we move this piece one square east.",
    },
    {
      tone: "charm",
      label: "Ask who wants the glory and who wants the quiet job",
      prompt: "One half of this operation wins songs in the teahouses, and the other half actually wins the war. Claim your roles.",
    },
    {
      tone: "charm",
      label: "Promise an absurdly good feast if the scheme holds",
      prompt: "If this gambit lands cleanly, I'm opening the cellar's oldest jars and letting the winner pick the menu. Now sharpen your pencils.",
    },
    // intimate (3)
    {
      tone: "intimate",
      label: "Quietly move a lamp closer to a weary advisor",
      prompt: "You've been reading cipher reports since before dawn. Take the seat beside me where the light is warmer; we'll finish the ledger together.",
    },
    {
      tone: "intimate",
      label: "Meet their eyes across the war table with quiet trust",
      prompt: "Everyone else sees territories and banners on this board. I only care that the people in this room walk back through our gate whole.",
    },
    {
      tone: "intimate",
      label: "Ask one trusted voice to linger after the council clears",
      prompt: "We'll settle the public decree in a moment. Stay behind when the maps are rolled; there is a private matter I trust only to you.",
    },
    // villain (3)
    {
      tone: "villain",
      label: "Leak a false timetable to bait their ambush",
      prompt: "Don't hide our weakness; polish it and hang a lantern over it. Let their scouts pay dearly for the exact lie we want them to believe.",
    },
    {
      tone: "villain",
      label: "Turn two rival factions against each other",
      prompt: "Why spend Cloudpeak steel when one well-placed letter can make two proud elders settle our account for us?",
    },
    {
      tone: "villain",
      label: "Let the self-styled hero think he outsmarted us",
      prompt: "Give Heaven's favourite a small victory on the border. Nothing fattens a harvest faster than letting a fool feel invincible.",
    },
  ],

  tryst: [
    // noble (4)
    {
      tone: "noble",
      label: "Unpin their hair with slow, unhurried hands",
      prompt: "Let me take the hairpins out tonight. You have carried your crown and your composure long enough for one day.",
    },
    {
      tone: "noble",
      label: "Draw the silk curtains against the wind and the world",
      prompt: "Everything beyond these curtains can wait until noon. Tonight there are no ledgers, no realms, and no hurry.",
    },
    {
      tone: "noble",
      label: "Trace the line of their palm and keep them warm",
      prompt: "Your hands are still cold from the mountain air. Stay under the quilt with me until the last chill is gone.",
    },
    {
      tone: "noble",
      label: "Promise to wake beside them before the first bell",
      prompt: "Don't slip away at first light out of habit. Stay until the morning bell, and let me make tea before the world remembers our names.",
    },
    // charm (4)
    {
      tone: "charm",
      label: "Tease them about who locked the bedchamber door first",
      prompt: "You bolted the latch before I had even set down my robe. Admit you've been waiting for this since afternoon.",
    },
    {
      tone: "charm",
      label: "Wager a kiss on who falls asleep last",
      prompt: "Every time you swear you're only staying for one cup of wine, we lose track of the candle. Care to wager how long this one lasts?",
    },
    {
      tone: "charm",
      label: "Steal the pillow and dare them to take it back",
      prompt: "If you want your side of the bed back, you'll have to come closer and negotiate properly.",
    },
    {
      tone: "charm",
      label: "Laugh softly as the last lantern flickers low",
      prompt: "The wick is giving us a very polite hint. Shall we indulge it, or make the dark earn its keep?",
    },
    // intimate (4)
    {
      tone: "intimate",
      label: "Kiss the pulse at the hollow of their throat",
      prompt: "Your breath always catches right here, no matter how composed you pretend to be. Don't hide it from me tonight.",
    },
    {
      tone: "intimate",
      label: "Untie their sash slowly beneath the red lantern",
      prompt: "No clever answers left? Good. Come closer into the crimson light and let your hands speak instead.",
    },
    {
      tone: "intimate",
      label: "Pull them flush against your chest under the silk",
      prompt: "I've wanted you this close since the moment you walked into the hall. Stay right here and let me take my time.",
    },
    {
      tone: "intimate",
      label: "Whisper their name until the candle gutters out",
      prompt: "Say my name the way you only do behind closed doors. Tonight belongs to us, and I am not sharing a single breath of it.",
    },
  ],
};
