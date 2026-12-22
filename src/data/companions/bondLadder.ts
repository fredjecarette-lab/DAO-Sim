// The Bond Ladder: what each companion's bond unlocks (written with Gemini, Nov 2026).
// Rung teasers for her five milestone scenes, a signature perk that grows with the bond, the
// keepsake she gives at the top, a gift hint and her own gift replies. Effects: game/bondLadder.ts.

export type PerkType =
  | "qi_gain"
  | "meditation_xp"
  | "breakthrough_odds"
  | "alchemy_preserve"
  | "forge_preserve"
  | "cooking_quality"
  | "garden_yield"
  | "gather_speed"
  | "market_discount"
  | "renown_gain"
  | "stone_income"
  | "combat_attack"
  | "combat_hp"
  | "crit_chance"
  | "drop_chance";

export interface BondLadderEntry {
  companionId: string;
  /** Exactly 5, rung 1→5, matching her/his milestone scenes in order. */
  rungTeasers: [string, string, string, string, string];
  perk: PerkType;
  /** Only for gather_speed: "mining" | "logging" | "foraging" | "fishing" | "hunting". */
  skill?: string;
  /** Short line shown under the perk, in-world. */
  perkFlavour: string;
  keepsake: { name: string; desc: string };
  giftHint: string;
  lovedGiftReply: { text: string; thought: string };
  likedGiftReply: { text: string; thought: string };
}

export const BOND_LADDER: BondLadderEntry[] = [
  /* --------------------------------------------------------------- 1. Lin Yue */
  {
    companionId: "linyue",
    rungTeasers: [
      "She brews something bitter, and insists you finish it.",
      "Rain, the herb terrace, and something she's been meaning to say.",
      "A long night, and someone who refuses to leave your side.",
      "Lanterns, and a door she leaves open.",
      "A promise written where the Script can't erase it.",
    ],
    perk: "breakthrough_odds",
    perkFlavour: "She checks your meridians before every seclusion, and nothing gets past her.",
    keepsake: {
      name: "Dew-Thread Pulse Charm",
      desc: "A braid of her own Gentle Dew Qi wound round a jade bead. She ties it to your wrist so she can feel your pulse from across the mountain.",
    },
    giftHint: "Treasures quiet blooms that open under moonlight and soft incense.",
    lovedGiftReply: {
      text: "*She holds the {gift} close as if it might bruise.* “You remembered... I only mentioned it once, and I was half asleep.”",
      thought: "He listens even when I mumble. That's dangerous.",
    },
    likedGiftReply: {
      text: "*She tucks the {gift} into her medicine satchel with a small, pleased nod.* “This will be useful. Thank you, truly.”",
      thought: "Useful and from him. Two good things at once.",
    },
  },

  /* ------------------------------------------------------------- 2. Ye Wan'er */
  {
    companionId: "waner",
    rungTeasers: [
      "A critic on the balcony who sees right through your mask.",
      "She calls your bluff, and collects her favourite kind of silence.",
      "For once, the silk fan drops from her face.",
      "The velvet curtains draw, and the audience is dismissed.",
      "A crimson vow from a woman who never kneels by accident.",
    ],
    perk: "stone_income",
    perkFlavour: "She knows which rival treasury is carelessly guarded before the ink dries.",
    keepsake: {
      name: "Crimson-Tasselled Balcony Fan",
      desc: "Her own lacquered folding fan, weighted along the ribs with thin steel. She presses it into your palm so you always hold the best seat in the house.",
    },
    giftHint: "Admires midnight flowers and heady smoke meant for closed chambers.",
    lovedGiftReply: {
      text: "*Ye Wan'er lifts the {gift} to her lips, eyes gleaming over the rim.* “Oh, my saint~ Now that is a bribe worthy of an encore.”",
      thought: "He knows my tastes alarmingly well. I almost don't want to tease him for it.",
    },
    likedGiftReply: {
      text: "*She turns the {gift} between crimson-tipped fingers with a purr.* “Thoughtful, {name}~ Keep practising and you might spoil me properly.”",
      thought: "Not bad at all. He pays attention when he thinks I'm not looking.",
    },
  },

  /* ------------------------------------------------------------ 3. Su Qingxue */
  {
    companionId: "qingxue",
    rungTeasers: [
      "A narrow ledger full of neat, disapproving observations.",
      "Falling snow, steel at your throat, and neither of you blinking.",
      "A childhood memory she has never spoken aloud before.",
      "Her frost blade rests across the table, untouched.",
      "Two swords angled toward the same distant horizon.",
    ],
    perk: "combat_hp",
    perkFlavour: "Her frost-jade guard drills teach your ribs to turn blows that would fell lesser elders.",
    keepsake: {
      name: "Azure Frost Sword-Tassel",
      desc: "Braided from pale silk that never melts in summer heat. She knots it onto your hilt after deciding your back is worth guarding.",
    },
    giftHint: "Respects frost-pure blossoms and clean, unblemished furnace pills.",
    lovedGiftReply: {
      text: "*Su Qingxue accepts the {gift} with both hands, her posture softening by half an inch.* “Point one: this is exceptional. Point two: I am grateful, Sect Master {surname}.”",
      thought: "He chose with discipline rather than flattery. I did not expect my pulse to move.",
    },
    likedGiftReply: {
      text: "*She inspects the {gift} briskly and inclines her head.* “Acceptable quality. I shall put it to proper use.”",
      thought: "Carefully chosen. I will enter a favourable note in the margin.",
    },
  },

  /* ------------------------------------------------------------- 4. Shen Lian */
  {
    companionId: "shenlian",
    rungTeasers: [
      "Late office hours where the teacher is not the one asking questions.",
      "A warm elixir tested directly off her fingertips.",
      "One scorched page she kept through twenty years of exile.",
      "Twin cauldrons simmering long after the courtyard lamps go dark.",
      "She claims her rightful seat beside the Nine Tripods.",
    ],
    perk: "alchemy_preserve",
    perkFlavour: "Her nine-tripod flame control coaxes a second brew from herbs anyone else would scorch.",
    keepsake: {
      name: "Twin-Flame Cauldron Key",
      desc: "A warm jade token carved with an apothecary's seal. She hangs it round your neck so every furnace in her hall answers your hand.",
    },
    giftHint: "Delights in sultry dark blossoms and fragrant inner-chamber smoke.",
    lovedGiftReply: {
      text: "*Shen Lian breathes in the {gift} and smiles slowly.* “Trying to raise my pulse, little Sovereign? Careful. I know far better ways to return the favour.”",
      thought: "Not a trace of prudishness in him. Twenty years of exile suddenly feel worth the wait.",
    },
    likedGiftReply: {
      text: "*She weighs the {gift} on her palm like an apothecary grading rare root.* “Clean Qi, decent fire. You've been paying attention in my hall.”",
      thought: "A thoughtful little Sovereign. I'll brew him something extra smooth tonight.",
    },
  },

  /* ------------------------------------------------------------- 5. Bai Ruoxi */
  {
    companionId: "ruoxi",
    rungTeasers: [
      "Forty-seven chalk tallies carved into the arena wall.",
      "One hard-won point, and a wager she intends to collect.",
      "Quiet hands wrapping bruised knuckles after dusk.",
      "The bout ends, and the victor names her terms.",
      "A spear planted firmly on your right flank.",
    ],
    perk: "combat_attack",
    perkFlavour: "Her relentless arena spars strip every wasted inch out of your strikes.",
    keepsake: {
      name: "Frostveil Spear-Grip Wrap",
      desc: "Tough cured hide scored with forty-seven tiny notches. She winds it round your weapon shaft so your grip never slips in rain or blood.",
    },
    giftHint: "Favours fiery crimson fruit and bold midnight petals.",
    lovedGiftReply: {
      text: "*Bai Ruoxi catches the {gift} one-handed, blinks once, and hides a fierce grin.* “Good pick. Sharp taste. That puts you ahead by one.”",
      thought: "He didn't bring me silk ribbons. He brought something with bite. Good.",
    },
    likedGiftReply: {
      text: "*She nods shortly and stows the {gift} at her belt.* “Useful. Better than small talk.”",
      thought: "Practical. No wasted effort. I can respect that.",
    },
  },

  /* ---------------------------------------------------------- 6. Gu Qingcheng */
  {
    companionId: "qingcheng",
    rungTeasers: [
      "A polite audit that misses not a single loose copper.",
      "Every clause negotiated down to the breath.",
      "For one rare afternoon, the ledgers stay shut.",
      "A third clause written in neither black ink nor red.",
      "She signs her name as a partner, never a prize.",
    ],
    perk: "renown_gain",
    perkFlavour: "Her couriers make sure every teahouse in nine provinces tells your victories properly.",
    keepsake: {
      name: "Phoenix Cipher Seal",
      desc: "A heavy carnelian stamp bearing her private mark. With it in your sleeve, half the informants from Qingyun to the Upper Court answer your call.",
    },
    giftHint: "Appreciates sultry dark flowers and fine parlour incense.",
    lovedGiftReply: {
      text: "*Gu Qingcheng examines the {gift} with a slow, possessive smile.* “An excellent investment, my lord. Expect generous interest before the week is out.”",
      thought: "He knows how to court a woman who prices empires. Dangerous man.",
    },
    likedGiftReply: {
      text: "*She sets the {gift} neatly beside her cipher book.* “Duly entered on the credit side, Sect Master. My thanks.”",
      thought: "Measured, tasteful, and well-timed. The ledger balances nicely.",
    },
  },

  /* --------------------------------------------------------------- 7. Su Tang */
  {
    companionId: "sutang",
    rungTeasers: [
      "Hot tea, sharper ears, and every rumour on the mountain.",
      "The one secret she refuses to trade for any price.",
      "A quiet confession from the girl who never forgets a face.",
      "For once, she lets the kettle boil over.",
      "She takes her seat at the head of the teacup court.",
    ],
    perk: "cooking_quality",
    perkFlavour: "Between gossip and teacups, she knows every secret spice in the Spirit Kitchen.",
    keepsake: {
      name: "Peach-Glaze Teacup",
      desc: "Her favourite crackled porcelain cup, never chipped through a hundred chaotic mornings. She gives it to you so you always have a warm pour waiting.",
    },
    giftHint: "Loves starlit blossoms and sweet-smelling chamber incense.",
    lovedGiftReply: {
      text: "*Su Tang gasps, nearly drops her tray, and hugs the {gift} to her apron.* “For me?! You didn't hear it from me, Sect Master, but you just outbid half the sect in one stroke!”",
      thought: "He actually brought my favourite. I'm keeping this on my pillow and telling nobody.",
    },
    likedGiftReply: {
      text: "*She beams and tucks the {gift} beside the tea caddy.* “Ooh, that's worth at least four pots of good oolong! Thank you, Sect Master!”",
      thought: "He's sweet when he isn't terrifying the elders. Mostly.",
    },
  },

  /* --------------------------------------------------------------- 8. Lu Chen */
  {
    companionId: "luchen",
    rungTeasers: [
      "His first lesson has nothing to do with swinging a sword.",
      "Nine proud forms met by a single steady finger.",
      "He asks you to teach him how to stop flinching.",
      "Wine spilled on stone under an open sky, brother to brother.",
      "A sworn blade standing fast at Cloudpeak's gate.",
    ],
    perk: "gather_speed",
    skill: "mining",
    perkFlavour: "He swings a pick in the spirit veins with the same stubborn zeal he brings to sword drills.",
    keepsake: {
      name: "Sworn-Brother Wine Bowl",
      desc: "A chipped stoneware bowl from the night he swore his oath beside you. He keeps the matching half so neither of you ever drinks alone.",
    },
    giftHint: "Lights up at hearty mountain roots and honest cultivation pills.",
    lovedGiftReply: {
      text: "*Lu Chen's eyes go wide as saucers as he salutes with the {gift}.* “Big Brother {surname}! Master always said true brothers share their finest tonic; I won't waste a drop!”",
      thought: "Big Brother really looks out for me. I'll train twice as hard tomorrow!",
    },
    likedGiftReply: {
      text: "*He grins broadly, lifting the {gift} before clapping a fist to his chest.* “Thanks, Big Brother! Just what I needed before afternoon forms!”",
      thought: "Nothing beats training when someone actually notices your effort.",
    },
  },

  /* -------------------------------------------------------------- 9. Han Feng */
  {
    companionId: "hanfeng",
    rungTeasers: [
      "A drinking contest the old guard never expected to lose.",
      "Heavy iron palms meeting stillness like deep water.",
      "An old marching song hummed low after the lanterns dim.",
      "Sorghum wine poured onto earth for comrades long gone.",
      "The blood banner raised once more beside a worthy commander.",
    ],
    perk: "gather_speed",
    skill: "fishing",
    perkFlavour: "An old soldier with a wine gourd knows how to wait out the wariest carp in the pond.",
    keepsake: {
      name: "Seasoned Sorghum Gourd",
      desc: "Dark, lacquer-smooth from twenty years on the road. He passes you his spare flask, smelling faintly of good grain wine and mountain iron.",
    },
    giftHint: "Appreciates hearty roots for the sinews and solid Qi elixirs.",
    lovedGiftReply: {
      text: "*Han Feng lets out a low whistle and tucks the {gift} behind his sash.* “Now that's proper gear, Commander. Keeps an old guard's joints moving. Heh.”",
      thought: "Kid's got a commander's eye for what his men actually need.",
    },
    likedGiftReply: {
      text: "*He weighs the {gift} once and nods with a rough grin.* “Decent stuff. Beats cold rations any day. Heh.”",
      thought: "Thoughtful of him. Worth sharing the good gourd tonight.",
    },
  },

  /* ---------------------------------------------------------- 10. Fairy Yun Xi */
  {
    companionId: "yunxi",
    rungTeasers: [
      "The valley mist curls round your sleeves as if listening.",
      "A century of serene distance broken in a single breath.",
      "She speaks quietly of the small hands she once sheltered.",
      "Warm mist rises beneath the secluded lotus eaves.",
      "A guardian who chooses to bind her veil to yours.",
    ],
    perk: "qi_gain",
    perkFlavour: "Her gentle mist arrays draw clean spiritual current straight down from Azure Mist's peaks.",
    keepsake: {
      name: "Azure Mist Silk Ribbon",
      desc: "Woven from cloud-thread cool as dawn dew. When draped over your meditation mat, mountain Qi gathers without effort.",
    },
    giftHint: "Inclined toward pale frost-pure blooms and refined Qi pills.",
    lovedGiftReply: {
      text: "*Fairy Yun Xi receives the {gift} with unhurried grace, her eyes warming.* “A rare piece of discernment, Sect Master. You carry older manners than your years suggest.”",
      thought: "How effortlessly he knows what calms a century of quiet. It unsettles me less each day.",
    },
    likedGiftReply: {
      text: "*She inclines her head, receiving the {gift} as a faint curl of mist brushes her wrist.* “You are courteous as ever. I accept it gladly.”",
      thought: "Gentle attention, never rushed. I find myself looking forward to his visits.",
    },
  },

  /* ------------------------------------------------------------- 11. Ming Yue */
  {
    companionId: "mingyue",
    rungTeasers: [
      "Four silk strings naming every secret in the pavilion.",
      "A low note that catches right beneath your ribs.",
      "She finally tells you the truth of the river boat.",
      "The pipa rests in its case; tonight needs no strings.",
      "Her song belongs to one court, and she chose the key.",
    ],
    perk: "meditation_xp",
    perkFlavour: "Her evening pipa melodies quiet stray thoughts until meditation flows like water.",
    keepsake: {
      name: "Star-Silk Pipa Pick",
      desc: "Carved from pale tortoise-shell and warmed by years against her thumb. She slips it into your sleeve so you carry her keynote wherever you sit.",
    },
    giftHint: "Drawn to midnight petals and lingering velvet incense.",
    lovedGiftReply: {
      text: "*Ming Yue hums a warm low note as she cradles the {gift}.* “Mm... right on pitch, darling. You always know which chord makes me lean closer.”",
      thought: "He didn't guess. He listened. That's a far rarer talent than playing well.",
    },
    likedGiftReply: {
      text: "*She smiles lazily, tapping a rhythm beside the {gift}.* “How sweet of you, darling. I'll owe you a tune after sundown.”",
      thought: "A lovely gesture. Warm, unhurried, just like his low note.",
    },
  },

  /* ------------------------------------------------------------- 12. Hua Qian */
  {
    companionId: "huaqian",
    rungTeasers: [
      "Four quiet attempts, each one a shade closer than the last.",
      "A cold fingertip tracing exactly where a blade would go.",
      "Plum blossoms left where knives used to lie.",
      "Twenty-three blades laid down on the bedside table.",
      "The shadow chooses whose hand she answers to.",
    ],
    perk: "crit_chance",
    perkFlavour: "She points out the hairline gap in every guard; once you see it, you never miss.",
    keepsake: {
      name: "Pressed Plum-Blossom Knife",
      desc: "A slender throwing needle etched with a single five-petal bloom. She places it in your palm handle-first: her highest possible trust.",
    },
    giftHint: "Quietly favours frost-clean blossoms and pure Qi elixirs.",
    lovedGiftReply: {
      text: "*Hua Qian pauses, touches the {gift} lightly, and looks straight up at you.* “Good taste. Dangerous.” *The corner of her mouth moves once, before she can stop it.* “Stay.”",
      thought: "He remembers small things. I will keep this one.",
    },
    likedGiftReply: {
      text: "*She pockets the {gift} in one silent motion.* “Useful. Noted.”",
      thought: "No wasted words, no wasted gift. Good.",
    },
  },

  /* ------------------------------------------------------------ 13. Xie Wuyou */
  {
    companionId: "xiewuyou",
    rungTeasers: [
      "A weiqi board, and his first defeat in twenty years.",
      "A polite trap you saw through three moves early.",
      "Lightning on a clear night, and an old sin confessed.",
      "Ink and blood sealed with a smile no one else trusts.",
      "A brother who finally sits with his back to the door.",
    ],
    perk: "stone_income",
    perkFlavour: "His shadow ledgers turn rival blunders directly into Cloudpeak's treasury.",
    keepsake: {
      name: "Obsidian Weiqi Stone",
      desc: "Cool black river-slate worn glossy by his thumb during a hundred schemes. He leaves it beside your inkstone as pledge of an unbroken game.",
    },
    giftHint: "Values restorative roots and clean Qi elixirs for late-night planning.",
    lovedGiftReply: {
      text: "*Xie Wuyou snaps his fan shut over the {gift} and bows a fraction deeper than protocol demands.* “The Annals of Ash say a wise lord feeds his strategist before midnight. You spoil me, my lord.”",
      thought: "He knows I skip supper when working the boards. Worth a thousand polite phrases.",
    },
    likedGiftReply: {
      text: "*He tucks the {gift} neatly into his sleeve with a faint smile.* “Most considerate, my lord. I shall repay it in rival coin.”",
      thought: "Calculated kindness, yet genuine all the same. Fascinating man.",
    },
  },

  /* ------------------------------------------------------- 14. Demoness Chi Lian */
  {
    companionId: "chilian",
    rungTeasers: [
      "Steam, red wine, and a contest of who looks away first.",
      "She commands you to kneel, and waits to see if you dare.",
      "Beneath the heat, an old wound no one in her court names.",
      "Crimson silk parts through rising spring mist.",
      "A demoness claims the only partner bold enough to stay.",
    ],
    perk: "qi_gain",
    perkFlavour: "Her crimson-lotus heat currents keep your dantian surging long after seclusion ends.",
    keepsake: {
      name: "Crimson-Lotus Hairpin",
      desc: "Carved from warm blood-jade that never chills. She slides it into your collar so every realm smells the Gorge's sovereign upon you.",
    },
    giftHint: "Craves sultry midnight flowers and intoxicating chamber smoke.",
    lovedGiftReply: {
      text: "*Chi Lian traces the {gift} along her collarbone, eyes narrowing with wicked pleasure.* “Well, well, boy. Are you courting a demoness, or bribing her to behave? Neither works. Come closer anyway.”",
      thought: "Three hundred years and he still manages to surprise me. Infuriating.",
    },
    likedGiftReply: {
      text: "*She laughs low through the steam and accepts the {gift}.* “Passable tribute, boy. Bring it yourself next time.”",
      thought: "At least he has style. Most men bring gold like dull merchants.",
    },
  },

  /* ---------------------------------------------------------- 15. Zhao Linyu */
  {
    companionId: "zhaolinyu",
    rungTeasers: [
      "A lamplit appraisal where neither of you mentions money.",
      "Compound interest collected with surprising warmth.",
      "The one vault ledger marked strictly not for sale.",
      "A private viewing behind locked gilded doors.",
      "Her golden seal pressed beside yours for good.",
    ],
    perk: "market_discount",
    perkFlavour: "A word from the Golden Vault shaves merchant mark-ups across every harbour stall.",
    keepsake: {
      name: "Gilded Abacus Bead",
      desc: "A single solid-gold bead strung on red cord, taken from her personal ledger frame. She hands it to you to prove one account is beyond counting.",
    },
    giftHint: "Treasures dark velvety flowers and rare parlour incense.",
    lovedGiftReply: {
      text: "*Zhao Linyu clicks one abacus bead, stops over the {gift}, and sets the frame aside completely.* “Noted. And... thank you. That wasn't a cheap gesture.”",
      thought: "Stop pricing it, Linyu. Just admit your heart jumped.",
    },
    likedGiftReply: {
      text: "*She inspects the {gift} briskly and smiles.* “Let's call it a fair dividend, Sovereign. Well chosen.”",
      thought: "Good eye for quality. I knew backing him was my sharpest deal.",
    },
  },

  /* ------------------------------------------------------------- 16. Liu Qing */
  {
    companionId: "liuqing",
    rungTeasers: [
      "A cup poured deliberately wrong to see if you notice.",
      "Secrets traded in whispers closer than business requires.",
      "Lanterns counted across the water from a quieter shore.",
      "The door locks early, and no other guests are admitted.",
      "Two names set beneath one wax seal of her own choosing.",
    ],
    perk: "market_discount",
    perkFlavour: "Her whisper network tells you every seller's lowest price before you even open your purse.",
    keepsake: {
      name: "Plum-Wax Signet Ring",
      desc: "Slender silver inlaid with a plum blossom that opens hidden doors in Jade Metropolis. She slips it onto your finger without asking a fee.",
    },
    giftHint: "Fancies dark midnight blossoms and warm silk-chamber incense.",
    lovedGiftReply: {
      text: "*Liu Qing lets out a soft hum, brushing her cheek near the {gift}.* “Shall we say... someone has been studying my private ledgers, my dear? How terribly flattering.”",
      thought: "A gift with no strings and no invoice. I could almost get used to this.",
    },
    likedGiftReply: {
      text: "*She lifts an eyebrow with languid warmth as she takes the {gift}.* “For me, patron? Three guesses what you're hoping for in return… hm?”",
      thought: "Thoughtful, smooth, and well-mannered. I do like him.",
    },
  },

  /* ------------------------------------------------------------- 17. Bai Zhan */
  {
    companionId: "baizhan",
    rungTeasers: [
      "Dry road rations shared beside a quiet campfire.",
      "A caravan spear tested honestly against a Sovereign.",
      "A creased letter he has carried for miles without reading.",
      "Salt, blood, and an oath sworn on the open highway.",
      "A sworn brother who guards every mile of your road.",
    ],
    perk: "gather_speed",
    skill: "logging",
    perkFlavour: "Years of clearing storm-felled timber off caravan passes make his axe work look effortless.",
    keepsake: {
      name: "Ironwood Road-Tally",
      desc: "A notched escort token smoothed by ten years of rain and saddle leather. He presses it into your fist as a brother's pass.",
    },
    giftHint: "Welcomes hearty spirit roots and dependable Qi pills for long marches.",
    lovedGiftReply: {
      text: "*Bai Zhan nods once, grips the {gift} firmly, and gives a rare, warm smile.* “Good root for a long road, Brother. Much obliged.”",
      thought: "He thinks ahead for the people guarding his flanks. Good man to ride with.",
    },
    likedGiftReply: {
      text: "*He gives a crisp nod and stows the {gift} in his pack.* “Road's long. This helps. Thanks, Captain.”",
      thought: "Solid and practical. Just how I like it.",
    },
  },

  /* ---------------------------------------------------- 18. Princess Feng Zhi */
  {
    companionId: "fengzhi",
    rungTeasers: [
      "Dusk over the weiqi board, and a move she did not foresee.",
      "A royal jade seal pressed twice when once would do.",
      "Her formal hairpins finally come undone.",
      "The high observatory after midnight, far from every courtier.",
      "An exiled princess crowns a shadow empire beside you.",
    ],
    perk: "market_discount",
    perkFlavour: "Her harbour charters waive the steepest levies at every merchant gate.",
    keepsake: {
      name: "Half-Moon Jade Seal",
      desc: "A smaller twin to her governing stamp, cool and immaculate. She sends it under private wax so Jade Metropolis's vaults recognise your word.",
    },
    giftHint: "Favours dark imperial blossoms and refined velvet incense.",
    lovedGiftReply: {
      text: "*Feng Zhi taps her seal once against her lip, then sets it down to touch the {gift}.* “It is decreed that your taste is dangerously sound; I truly love it.”",
      thought: "I dropped the royal plural again. He has that effect far too easily.",
    },
    likedGiftReply: {
      text: "*She accepts the {gift} with a cool, pleased tilt of her head.* “Acceptable tribute. We… I am pleased you thought of it.”",
      thought: "Graceful, understated, and never presumptuous. Well played.",
    },
  },

  /* ------------------------------------------------------------- 19. Yao Ling */
  {
    companionId: "yaoling",
    rungTeasers: [
      "Three hundred quiet springs tucked behind a bright smile.",
      "Morning dew on the terrace, and fingertips brushing leaves.",
      "She shows you where her oldest roots truly lie.",
      "A night-blooming flower that opens only for two.",
      "A shared grove planted in both your names.",
    ],
    perk: "garden_yield",
    perkFlavour: "She hums to the Herb Terraces at dawn, and every bed puts out extra shoots.",
    keepsake: {
      name: "Living Lingzhi Sprig",
      desc: "A tiny luminous sprout that never wilts in your pouch. She pressed a drop of her own dew into its root so Cloudpeak's soil stays fertile.",
    },
    giftHint: "Beams at moonlit blossoms and gentle fragrant incense.",
    lovedGiftReply: {
      text: "*Yao Ling bounces on her heels and cups the {gift} like a baby sprout.* “Sunlight! Oh, smell that! Even the terrace moss is jealous! Mm-hm!”",
      thought: "Three hundred springs and nobody ever brought me something this lovely just to see me grin!",
    },
    likedGiftReply: {
      text: "*She hums happily, tucking the {gift} behind her ear, then into her basket.* “Ooh, fresh! Thank you, Sunlight! The seedlings say thank you too!”",
      thought: "Warm hands, warm gifts. Best Sunlight in three centuries.",
    },
  },

  /* -------------------------------------------------------------- 20. Xiu Yin */
  {
    companionId: "xiuyin",
    rungTeasers: [
      "A bamboo flute played deliberately half a tone askew.",
      "A single rest note held long enough to hear two heartbeats.",
      "Two names written tiny in the margin of her chart.",
      "Two melodies answering each other in quiet counterpoint.",
      "She draws a permanent seat for herself inside your circle.",
    ],
    perk: "meditation_xp",
    perkFlavour: "Her geometric Qi diagrams align your breathing until every cycle wastes nothing.",
    keepsake: {
      name: "Bamboo Array Compass",
      desc: "A palm-sized disc of lacquered bamboo etched with hairline meridians. She calibrated it to your exact breathing rhythm.",
    },
    giftHint: "Values pure frost blossoms and clean, balanced Qi pills.",
    lovedGiftReply: {
      text: "*Xiu Yin freezes, cradling the {gift} with careful symmetry.* “It is... harmonious. Lovely… efficient, I mean. Thank you, Sovereign. Mm.”",
      thought: "My pulse is off-tempo by three beats. He did that on purpose.",
    },
    likedGiftReply: {
      text: "*She measures the {gift} with a small, pleased nod.* “Well balanced. I will keep it on my drafting desk. Mm.”",
      thought: "Neat and thoughtful. That fits the array nicely.",
    },
  },

  /* --------------------------------------------------------------- 21. Gu Wen */
  {
    companionId: "guwen",
    rungTeasers: [
      "Bitter tea poured with a physician's uncompromising frown.",
      "Acupuncture needles set cleanly against martial stubbornness.",
      "Twenty years later, he faces the testimony he once gave.",
      "Ink and blood sealing a brotherhood past old regrets.",
      "Cloudpeak's sworn physician takes his watch for good.",
    ],
    perk: "alchemy_preserve",
    perkFlavour: "His scrupulous apothecary weights stop a single grain of rare herb from burning away.",
    keepsake: {
      name: "Emerald-Ink Prescription Folio",
      desc: "A pocket-bound manual of his cleanest meridian formulas, annotated in cramped, dry wit. He hands it over because he trusts your restraint.",
    },
    giftHint: "Respects genuine restorative roots and cleanly refined Qi pills.",
    lovedGiftReply: {
      text: "*Gu Wen holds the {gift} to the light, gives an approving grunt, and nods.* “Hm. Unadulterated quality. You're learning, Patient. My thanks, Brother.”",
      thought: "He actually checked the grade before bringing it. Rare discipline.",
    },
    likedGiftReply: {
      text: "*He sets the {gift} beside his mortar with dry satisfaction.* “Hm. Serviceable stock. Better than half the pedlars at Qingyun.”",
      thought: "Saves me a trip to the valley. Thoughtful.",
    },
  },

  /* ------------------------------------------------------- 22. Matron Xuan Ji */
  {
    companionId: "xuanji",
    rungTeasers: [
      "Afternoon drowsiness beside a steaming sanctuary spring.",
      "Two cups of tea left to cool while neither of you moves.",
      "She sets an old widow's ring gently on the tray.",
      "Warm water at a late hour when the sanctuary sleeps.",
      "One quiet scandal she decides the elders may whisper about.",
    ],
    perk: "breakthrough_odds",
    perkFlavour: "Her century-steeped spring infusions calm rebellious Qi at the brink of ascension.",
    keepsake: {
      name: "Sanctuary Lotus Tea-Strainer",
      desc: "Woven from fine silver wire that smells permanently of spring mist. She sends it so your tea before seclusion is always clear.",
    },
    giftHint: "Enjoys lush midnight blossoms and calming chamber incense.",
    lovedGiftReply: {
      text: "*Matron Xuan Ji pours a slow cup before smiling over the {gift}.* “Mm. Smooth, young man. You've a dangerous instinct for what pleases an older woman.”",
      thought: "Not hurried, not clumsy. Two hundred years and he still makes me smile.",
    },
    likedGiftReply: {
      text: "*She sets the {gift} beside the teapot with a warm chuckle.* “Mm. We'll see if you keep up such manners. Thank you, young man.”",
      thought: "Polite hands, warm intent. Tea tastes better when he visits.",
    },
  },

  /* ------------------------------------------------------------ 23. Qin Shuang */
  {
    companionId: "qinshuang",
    rungTeasers: [
      "A broken sparring rack and a fiercely kept tally.",
      "Pinned to the sand, and she refuses to admit who won.",
      "The lightning scar she never shows to rivals.",
      "Thunder rattles the eaves, and she does not leave.",
      "Two equal blades answering the same storm.",
    ],
    perk: "crit_chance",
    perkFlavour: "Her thunder-sabre tempo teaches you to strike in the half-beat before a foe recovers.",
    keepsake: {
      name: "Crackling Brass Tally-Ring",
      desc: "A scarred thumb-ring scratched with scores from a dozen duels. She tosses it at your chest because you're the only rival who kept up.",
    },
    giftHint: "Grins at fiery crimson fruit and bold midnight flowers.",
    lovedGiftReply: {
      text: "*Qin Shuang catches the {gift}, freezes, and goes bright red to her collar.* “H-hey! That's… fine, that counts as a point for you! Don't grin like that!”",
      thought: "How did he know I like these?! That's forty-three to him and I'm not saying it aloud!",
    },
    likedGiftReply: {
      text: "*She nods briskly, turning the {gift} over while trying to look unimpressed.* “Not bad! Good fuel before we spar again!”",
      thought: "Actually really nice. Next bout I'm going easy… no I'm not!",
    },
  },

  /* ------------------------------------------------------------- 24. Ying Xue */
  {
    companionId: "yingxue",
    rungTeasers: [
      "Strict rules for sharing a single winter brazier.",
      "Fresh snow, fresh blood, and a tracker who never misses.",
      "She speaks of what the northern wind once carried off.",
      "Cold outside the tent; one thick pelt inside.",
      "A lone tundra hound decides Cloudpeak is home.",
    ],
    perk: "gather_speed",
    skill: "hunting",
    perkFlavour: "She reads wind and spoor before you even leave the ridge, cutting every hunt short.",
    keepsake: {
      name: "Red-Thread Bone Whistle",
      desc: "Carved from snow-hare bone and bound in red cord. One low breath calls her out of any fog on the mountain.",
    },
    giftHint: "Softens for moonlit dew-blooms and warm chamber incense.",
    lovedGiftReply: {
      text: "*Ying Xue sniffs the {gift} once, then looks up at you with quiet, fierce eyes.* “Wind's warm tonight, Big Cat. I'll bring you a fat pheasant tomorrow.”",
      thought: "Don't know how to say thank you right. I'll hunt him something good instead.",
    },
    likedGiftReply: {
      text: "*She gives a short nod and wraps the {gift} in clean oilcloth.* “Good find, Big Cat. Keeps well.”",
      thought: "He remembered I was on watch. Not bad.",
    },
  },

  /* ----------------------------------------------------------- 25. Yan Feiyan */
  {
    companionId: "yanfeiyan",
    rungTeasers: [
      "A squashed steamed bun kept warm inside an iron coat.",
      "A marshal's spar where nobody pulls a punch.",
      "Three thousand names he still recites without a roll.",
      "Blood pressed to the legion banner beside a new brother.",
      "The vanguard stands again behind a lord who feeds his men.",
    ],
    perk: "combat_hp",
    perkFlavour: "His iron-ration conditioning hardens your breath and stance through brutal campaigns.",
    keepsake: {
      name: "Tattered Vanguard Sash",
      desc: "Faded crimson cloth mended three times with soldier's twine. He ties it round your bracer; only sworn brothers wear his banner's colour.",
    },
    giftHint: "Respects hearty restorative roots and reliable Qi pills.",
    lovedGiftReply: {
      text: "*Yan Feiyan blinks down at the {gift}, then snaps a crisp salute.* “Good stock, My Lord. Have you eaten yet? Noted, carry on, and thanks.”",
      thought: "A commander who checks on his marshal's health is rare as spring rain.",
    },
    likedGiftReply: {
      text: "*He nods once and pockets the {gift} beside his ration pouch.* “Noted. Useful on the march. Much obliged, My Lord.”",
      thought: "Clean gift, no pomp. I can trust a man like that.",
    },
  },

  /* ----------------------------------------------------- 26. Queen Leng Shuang */
  {
    companionId: "lengshuang",
    rungTeasers: [
      "An audience behind closed ice doors, without a single courtier.",
      "An iron gauntlet dropped softly between two sovereigns.",
      "Thirty-one unsent letters folded inside a frost desk.",
      "A single hearth lit inside the coldest palace in the north.",
      "Two crowns sharing one long, unhurried winter.",
    ],
    perk: "forge_preserve",
    perkFlavour: "Frostveil cold-quenching seals fine spirit ore so nothing cracks in the trough.",
    keepsake: {
      name: "Frostveil Signet Clasp",
      desc: "White-gold forged like a splinter of winter starlight. She sends it under her private seal, warmer to the touch than any rumour claims.",
    },
    giftHint: "Approves of pure snow-cold blossoms and unblemished Qi pills.",
    lovedGiftReply: {
      text: "*Queen Leng Shuang studies the {gift} through a long silence, then lets her shoulders lower.* “You have uncommon judgement, Sovereign. I am pleased. That is all.”",
      thought: "I almost used the royal plural. He makes the ice palace feel far less empty.",
    },
    likedGiftReply: {
      text: "*She inclines her crowned head by a precise degree as she accepts the {gift}.* “Adequate… more than adequate. We thank you.”",
      thought: "Restrained and spotless. He understands how to address a queen.",
    },
  },

  /* ------------------------------------------------------------- 27. Dugu Xue */
  {
    companionId: "duguxue",
    rungTeasers: [
      "Her forty-first attempt, and a grin through split knuckles.",
      "She calls your guard sloppy, and steps in far closer than steel.",
      "A quiet memory of a boy who used to hum in the dark.",
      "Embers, dried blood, and two swords leaning against the wall.",
      "She swears her edge to the only blade that answered back.",
    ],
    perk: "crit_chance",
    perkFlavour: "Her tomb-bred killing instinct sharpens every decisive opening into a clean finish.",
    keepsake: {
      name: "Notched Tomb Whetstone",
      desc: "Dark slate worn hollow in the centre by a decade of sharpening. She tosses it to you; she never lets anyone else touch her whetstone.",
    },
    giftHint: "Grins at fiery crimson fruit and dark midnight petals.",
    lovedGiftReply: {
      text: "*Dugu Xue laughs aloud, tossing the {gift} once in her palm.* “By the Tomb, you actually brought something with heat! Sit down. You earned a drink.”",
      thought: "Not afraid of fire, not afraid of me. Good edge on this one.",
    },
    likedGiftReply: {
      text: "*She gives a sharp nod and tucks the {gift} into her coat.* “Solid. Saves me hunting for it.”",
      thought: "No fuss. I like that.",
    },
  },

  /* ------------------------------------------------------------- 28. Yan Ming */
  {
    companionId: "yanming",
    rungTeasers: [
      "Spilled ale, glowing coals, and a laugh that shakes the rafters.",
      "Hot metal hissed cool, and neither of you stepped back.",
      "The twelfth hairline crack she refused to hide.",
      "Banked coals glowing steady long after the hammer rests.",
      "The mistress of the volcanic forge claims her inner hearth.",
    ],
    perk: "forge_preserve",
    perkFlavour: "Her volcanic eye reads the ingot's colour so not a sliver of rare metal burns to slag.",
    keepsake: {
      name: "Ember-Quenched Hammer Charm",
      desc: "A thumb-sized bronze hammer cast from her favourite volcanic melt. She loops it on leather round your neck for steady hands at the anvil.",
    },
    giftHint: "Loves bold midnight flowers and warm, rich chamber incense.",
    lovedGiftReply: {
      text: "*Yan Ming lets out a big, earthy laugh and wipes soot from her cheek before taking the {gift}.* “Oh, Sovereign, you smooth devil! Careful. You'll soften my temper if you keep that up.”",
      thought: "Most men hand a smith coal and call it romance. He brought me something gorgeous.",
    },
    likedGiftReply: {
      text: "*She grins warmly and sets the {gift} on a clean rag away from the bellows.* “Well now, that's a fine bit of folding. Thanks, Sovereign.”",
      thought: "Good heat, good manners. I'll make his next blade sing.",
    },
  },

  /* ------------------------------------------------------------- 29. Tie Shan */
  {
    companionId: "tieshan",
    rungTeasers: [
      "A cauldron of stew big enough for twenty hungry men.",
      "Forty-two quiet notches on the back of an iron shield.",
      "He splits the last dry ration without thinking twice.",
      "An oath struck like iron at the Grand Mountain Gate.",
      "A silent watch kept together until first light.",
    ],
    perk: "cooking_quality",
    perkFlavour: "Thirty years on siege walls taught him how to turn humble rations into hearty, bone-mending stew.",
    keepsake: {
      name: "Iron-Gate Ladle Token",
      desc: "A small forged-iron charm hammered from a cracked shield rim. He hands it over gruffly: proof you always have a bowl and a wall at your back.",
    },
    giftHint: "Values hearty roots and honest Qi pills that keep a watchman standing.",
    lovedGiftReply: {
      text: "*Tie Shan looks at the {gift}, nods slowly, and pats your shoulder hard enough to rattle bone.* “Good root, Sect Master. I'll put some in tonight's pot too.”",
      thought: "Good lad. Looks after his elders without making a speech about it.",
    },
    likedGiftReply: {
      text: "*He grunts approvingly and pockets the {gift}.* “Solid. Thanks, Sect Master.”",
      thought: "Useful. Doesn't waste words.",
    },
  },

  /* ---------------------------------------------------- 30. War-Queen Feng Ling */
  {
    companionId: "fengling",
    rungTeasers: [
      "Drums outside the tent on day one of an unusual siege.",
      "Ash on her lips, and a laugh louder than the horn.",
      "She lets you turn the first page of a battered war-book.",
      "A tiger-pelt divan where commands turn surprisingly soft.",
      "Thirteen banners lowered under one shared oath.",
    ],
    perk: "combat_attack",
    perkFlavour: "Her twelve-banner shock drills put ruthless momentum behind every vanguard blow.",
    keepsake: {
      name: "Twelve-Banner War Horn",
      desc: "A carved bronze belt-horn dented from six campaigns. She sends it by fast rider so her banners know your charge as hers.",
    },
    giftHint: "Relishes dark sultry blooms and heady tent incense.",
    lovedGiftReply: {
      text: "*War-Queen Feng Ling barks a delighted belly laugh and holds the {gift} high.* “Ha! Now THAT is how you court a war-queen, villain! Pour two cups. Tonight's truce is yours.”",
      thought: "Bold, wicked, and he didn't flinch once. Thirteen banners couldn't buy a grin like this.",
    },
    likedGiftReply: {
      text: "*She nods with a crooked grin and tucks the {gift} beside her war-maps.* “Good plunder, villain. Keep it coming.”",
      thought: "Knows how to spoil a woman without bowing like a courtier.",
    },
  },

  /* ------------------------------------------------------------- 31. Mei Ying */
  {
    companionId: "meiying",
    rungTeasers: [
      "Nine gleaming reflections, and only one of them is real.",
      "A kiss she never scripted, and cannot quite laugh away.",
      "A soft lantern left waiting outside a ghost's quiet door.",
      "For once, every sleeve is empty and every tail is still.",
      "The last nine-tails claims first place in the inner court.",
    ],
    perk: "drop_chance",
    perkFlavour: "Nine centuries of fox-instinct smell hidden cores and relics before the dust even settles.",
    keepsake: {
      name: "Violet Fox-Fire Bell",
      desc: "A tiny silver bell that chimes only when treasure or lies are near. She ties it to your sash with a dramatic flourish, and very steady fingers.",
    },
    giftHint: "Purrs over dark midnight flowers and intoxicating chamber smoke.",
    lovedGiftReply: {
      text: "*Mei Ying's tails flare once in delight before she drapes herself over the table beside the {gift}.* “Oh, darling liar, how deliciously corrupt of you~ Almost makes me forget to play hard to catch.”",
      thought: "Quiet, heart. Nine hundred years old and blushing over a single gift. How undignified.",
    },
    likedGiftReply: {
      text: "*She twirls the {gift} with a theatrical flourish and a genuine smile.* “Charming, little villain. A fox always remembers who feeds her well.”",
      thought: "Sweet, sly, and attentive. I really am in trouble.",
    },
  },

  /* -------------------------------------------------------------- 32. Shu Yao */
  {
    companionId: "shuyao",
    rungTeasers: [
      "Four quiet syllables spoken through a four-century veil.",
      "Cold lips warming beside a steady soul-lantern.",
      "Something solid offered to hands used to holding mist.",
      "Borrowed warmth held close until the lantern dims at dawn.",
      "A wedding veil lifted solely because she chose the groom.",
    ],
    perk: "garden_yield",
    perkFlavour: "Her pale soul-lanterns coax night-blooming terrace herbs to double before sunrise.",
    keepsake: {
      name: "Pale-Paper Soul Lantern",
      desc: "A palm-sized lantern whose flame never burns the fingers or flickers in rain. She gives it so your way home is never dark.",
    },
    giftHint: "Cherishes moonlit dew-petals and gentle, lingering incense.",
    lovedGiftReply: {
      text: "*Shu Yao bows gracefully, her soul-lantern brightening to warm gold around the {gift}.* “If it please you, this one has waited four centuries for a hand so thoughtful.”",
      thought: "Even a ghost can feel warmth when remembered with such quiet care.",
    },
    likedGiftReply: {
      text: "*She inclines her veiled head with dry, tender courtesy, cradling the {gift}.* “You are most kind. This one shall set it beside the lantern.”",
      thought: "No fear in his hands, only steadiness. That is rarer than jade.",
    },
  },

  /* -------------------------------------------------------------- 33. Yan Luo */
  {
    companionId: "yanluo",
    rungTeasers: [
      "A grim dare accepted without blinking.",
      "A midnight mock trial where the verdict surprises everyone.",
      "A second name inked calmly into an executioner's ledger.",
      "An old blood-marshal's cloak shared against the chill.",
      "The headsman steps forward as counsel for the defence.",
    ],
    perk: "drop_chance",
    perkFlavour: "Nothing falls on a battlefield without his grim ledger claiming every last spoil.",
    keepsake: {
      name: "Blank-Page Ledger Strip",
      desc: "A narrow slip of black-bordered court paper signed in his neat judicial hand. A reminder that your debt with the Abyss is settled.",
    },
    giftHint: "Accepts hearty mountain roots and pure Qi pills without fuss.",
    lovedGiftReply: {
      text: "*Yan Luo inspects the {gift} as though weighing evidence, then lets out a quiet, unnerving chuckle.* “Verdict: generous. Entered in your favour, my lord.”",
      thought: "Most men bring a headsman bribes. He brings medicine. Curious.",
    },
    likedGiftReply: {
      text: "*He gives a measured nod and files the {gift} inside his coat.* “Received and logged. Mercy is repaid in kind.”",
      thought: "Orderly and sincere. Worth keeping on the right side of the ledger.",
    },
  },

  /* -------------------------------------------------------- 34. Empress Ye Mo */
  {
    companionId: "yemo",
    rungTeasers: [
      "An undecided board between two smiling predators.",
      "A gilded nail lifting your chin just to test your pulse.",
      "Tribute laid at an obsidian throne, on your own terms.",
      "The Empress clears her entire court with one lazy wave.",
      "Consort in name, equal in shadow, both ways round.",
    ],
    perk: "stone_income",
    perkFlavour: "Tribute routes from the Velvet Abyss quietly skim surplus stones into Cloudpeak's vaults.",
    keepsake: {
      name: "Obsidian Fingernail Guard",
      desc: "Black jade filigree from her left hand, warm from twelve centuries on the throne. She drops it into your wine cup as an unmistakable mark of favour.",
    },
    giftHint: "Amused by dark midnight orchids and velvet chamber smoke.",
    lovedGiftReply: {
      text: "*Empress Ye Mo leans back against obsidian cushions, turning the {gift} with genuine amusement.* “I was prepared to be bored this evening. You ruined that beautifully.”",
      thought: "Twelve hundred years, and he still makes me drop the imperial plural.",
    },
    likedGiftReply: {
      text: "*She smiles languidly, fingers lingering near yours as she receives the {gift}.* “Adequate tribute… no, rather clever tribute. Stay for one cup.”",
      thought: "Polite teeth, sharp instincts. A dangerous friend to keep.",
    },
  },

  /* ------------------------------------------------------------- 35. Shen Yi */
  {
    companionId: "shenyi",
    rungTeasers: [
      "Item one on a very formal list of celestial grievances.",
      "A sudden lapse of ceremony in the pouring rain.",
      "She remembers a mortal farmer's face the Tribunal forgot.",
      "Ceremonial ribbons unknotted one careful bow at a time.",
      "A celestial sword choosing a path with no master's stamp.",
    ],
    perk: "combat_attack",
    perkFlavour: "Her Nine-Heavens sword forms strip away hesitation until every strike lands true.",
    keepsake: {
      name: "White-Crane Sword Ribbon",
      desc: "Spotless silk once tied to a Tribunal decree-blade, now re-dyed with a single cloudpeak gold thread. She fastens it to your sleeve herself.",
    },
    giftHint: "Honours pure snow-white blossoms and clean furnace pills.",
    lovedGiftReply: {
      text: "*Shen Yi bows crisply, then flushes as her voice softens.* “By the Pavilion's rites, this one should decline, except I truly wish to keep the {gift}. Thank you.”",
      thought: "I broke protocol again and said what I felt. Why am I smiling?",
    },
    likedGiftReply: {
      text: "*She accepts the {gift} with straight shoulders and earnest eyes.* “This one receives your courtesy with gratitude.”",
      thought: "Sincere and uncluttered. Far truer than Upper Court flattery.",
    },
  },

  /* ------------------------------------------------------------- 36. Qing Mo */
  {
    companionId: "qingmo",
    rungTeasers: [
      "A historical entry marked sharply in red as disputed.",
      "Margin notes written closer and closer to your name.",
      "An ancient debt paid with a single borrowed brush.",
      "One night she deliberately leaves out of the Annals.",
      "Your true name entered in ink no Tribunal can blot.",
    ],
    perk: "renown_gain",
    perkFlavour: "What she inscribes in the Binding Annals becomes the truth the Nine Provinces remember.",
    keepsake: {
      name: "Binding-Ink Brush Rest",
      desc: "Carved from pale archive jade stained permanently dark at the notch. She gifts it so every history you write has a steady place to rest.",
    },
    giftHint: "Appreciates crisp frost blossoms and pure clarity pills.",
    lovedGiftReply: {
      text: "*Qing Mo adjusts her sleeve, ink-stained fingers pausing over the {gift}.* “Strictly speaking, gifts to a chronicler invite bias; make a footnote that I am entirely biased.”",
      thought: "Six hundred years of dry parchment, and he brings me something alive.",
    },
    likedGiftReply: {
      text: "*She sets the {gift} squarely beside her inkstone.* “The record suggests you possess reasonable discernment. Accepted.”",
      thought: "Orderly, clean, no ink smudges. A commendable choice.",
    },
  },

  /* ------------------------------------------------------------ 37. Ling Xiao */
  {
    companionId: "lingxiao",
    rungTeasers: [
      "Eleven terse military reports, and the twelfth he tore up.",
      "For the first time in a century, the marshal drinks deep.",
      "Four hundred fallen names spoken aloud in the rain.",
      "Sworn brotherhood beneath a scorched cloud banner.",
      "The hundredth game played between equals who no longer salute.",
    ],
    perk: "combat_hp",
    perkFlavour: "His cloud-legion defensive posture keeps your guard unbroken under crushing odds.",
    keepsake: {
      name: "Scorched Cloud-Legion Medallion",
      desc: "Heavy brass singed at one corner from the day he left the Tribunal. He sets it in your palm: his word that his banner never turns back.",
    },
    giftHint: "Values sturdy mountain roots and dependable Qi elixirs.",
    lovedGiftReply: {
      text: "*Ling Xiao snaps a crisp salute, then breaks into a rare, quiet smile over the {gift}.* “Superior supply, Commander. Honour demands I match it on the field.”",
      thought: "A leader who remembers his officers off-duty earns more than obedience.",
    },
    likedGiftReply: {
      text: "*He inclines his head briskly and stores the {gift}.* “Well received. Good discipline.”",
      thought: "Practical and unadorned. Exactly how a campaign gift should be.",
    },
  },

  /* -------------------------------------------------------------- 38. Mo Qing */
  {
    companionId: "moqing",
    rungTeasers: [
      "A laughing abbot, spilled wine, and a cracked astrolabe.",
      "He tells you to stop reading omens and ask him yourself.",
      "Small keepsakes his old disciples hid under the floor.",
      "An oath sworn beneath the one nameless star in the sky.",
      "Together you clear a blank space in the heavens.",
    ],
    perk: "meditation_xp",
    perkFlavour: "His star-chart cadence aligns your breathing with the quiet gaps between constellations.",
    keepsake: {
      name: "Uncharted Brass Astrolabe Ring",
      desc: "A single rotating ring missing every orthodox star-mark. He gives it to you with a wry grin: for charting seasons nobody wrote down.",
    },
    giftHint: "Enjoys hearty mountain roots and smooth Qi pills under the stars.",
    lovedGiftReply: {
      text: "*Mo Qing turns his blindfolded head toward the {gift} and chuckles softly.* “Ah, young master. The stars didn't forecast this, which makes it doubly welcome.”",
      thought: "Seven hundred years of reading fate, and a surprise still warms old bones.",
    },
    likedGiftReply: {
      text: "*He weighs the {gift} gently in both palms.* “Seasonable and kind, young master. My thanks.”",
      thought: "Good timing, good heart. The nameless star shines clear tonight.",
    },
  },

  /* ------------------------------------------------------ 39. Empress Hua Qing */
  {
    companionId: "huaqing",
    rungTeasers: [
      "Nineteen terse moves before she bothers to look up.",
      "A kiss she insists was merely a political test.",
      "A second teacup set deliberately beside her own.",
      "For one quiet evening, the Cloud Crown rests on the shelf.",
      "Two sovereign thrones linked across a single gate.",
    ],
    perk: "renown_gain",
    perkFlavour: "Even a subtle nod from the Cloud Throne doubles the weight of your name across the realms.",
    keepsake: {
      name: "Cloud-Throne Porcelain Cup",
      desc: "One half of an imperial tea pair untouched for three millennia. She sends it by personal envoy so your table always carries Upper Realm authority.",
    },
    giftHint: "Respects fiery imperial fruit and dark midnight orchids.",
    lovedGiftReply: {
      text: "*Empress Hua Qing regards the {gift} with a perfectly straight face, then moves it to the centre of her desk.* “You have nerve, and worse, you have taste. Sit down.”",
      thought: "Three thousand years of sycophants, and the villain brings the only honest gift.",
    },
    likedGiftReply: {
      text: "*She gives a crisp, economical nod over the {gift}.* “Well judged. I shall see that the favour is returned in kind.”",
      thought: "No clumsy grovelling. I could grow dangerously fond of his directness.",
    },
  },

  /* ----------------------------------------------------- 40. Saintess Xing Lan */
  {
    companionId: "xinglan",
    rungTeasers: [
      "For once, she lets someone else make the opening move.",
      "The single step she couldn't read in any margin.",
      "Tomorrow's page left deliberately blank on the table.",
      "An unplanned breath that startles her into silence.",
      "A story neither Heaven nor solitude gets to write alone.",
    ],
    perk: "breakthrough_odds",
    perkFlavour: "She spots every rigged crack in a heavenly tribulation before the first cloud gathers.",
    keepsake: {
      name: "Blank Margin Slip",
      desc: "A strip of starfall parchment immune to heavenly ink. She folds it into your sleeve so your next breakthrough belongs to your pen alone.",
    },
    giftHint: "Prefers frost-pure blooms and refined Qi pills with no flourishes.",
    lovedGiftReply: {
      text: "*Saintess Xing Lan opens her mouth to finish your sentence, sees the {gift}, and stops dead.* “...That wasn't on today's page. Don't look so pleased with yourself. Thank you.”",
      thought: "Five hundred years and I didn't see a gift coming. I hope I never see him coming.",
    },
    likedGiftReply: {
      text: "*She takes the {gift} with dry amusement.* “Acceptable revision to a dull afternoon. Noted in the margin.”",
      thought: "Unexpectedly considerate. Better than anything the Script ever drafted.",
    },
  },

  /* ----------------------------------------------------- 41. Matriarch Chi Yue */
  {
    companionId: "chiyue",
    rungTeasers: [
      "Old wine, older scars, and stories of the sky before it tore.",
      "You call her thirty-thousand-year bluff without flinching.",
      "A quiet funeral she never allowed herself to attend.",
      "Crimson eclipse light spilling across an ancient bedchamber.",
      "Two rebels standing shoulder to shoulder at the edge of Heaven.",
    ],
    perk: "qi_gain",
    perkFlavour: "A sliver of her sky-tearing eclipse Qi makes mountain veins surge beneath your feet.",
    keepsake: {
      name: "Sky-Tear Obsidian Shard",
      desc: "A smooth splinter chipped from the rim of the ancient eclipse. She drops it into your palm because you're the only soul who remembers the old sky with her.",
    },
    giftHint: "Relishes dark decadent blooms and rich chamber incense.",
    lovedGiftReply: {
      text: "*Matriarch Chi Yue laughs softly, inhaling the {gift} with bone-dry delight.* “Oh, boy. Still bringing a lady midnight flowers after ten thousand years? Pull up a cushion.”",
      thought: "He still remembers how to make thirty millennia feel short. Good boy.",
    },
    likedGiftReply: {
      text: "*She waves a languid hand, accepting the {gift} with an amused glint.* “Decent manners, boy. Better than the last three Immortal Monarchs managed.”",
      thought: "Still charming, still sharp. I'm glad he came back.",
    },
  },
];
