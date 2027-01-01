// The second round for the game table (owner, 1 Jan 2027: “2 more day and 2 more night, the reaction ones and the outfits”):
// what each maiden wears, how she sits and how she takes a win or a loss. Read by scripts/table-figures-brief.ts.

export interface More {
  /** day3 and day4. */
  day: [dress: string, pose: string][];
  /** night3 and night4: pose and light only. */
  night: string[];
  /** She has won; he has won. */
  pleased: string;
  beaten: string;
  /** One pose for each of SEATED_OUTFITS (src/data/tableSeats.ts). */
  outfits: string[];
}

/** Painted once and not placed: what went wrong, and the line that stands in for the first one where its idea was at fault. */
export const AGAIN: Record<string, { mind: string; line?: string }> = {
  yunxi_day3: {
    mind: "The grey dress went into the grey background and could not be cut out. Nothing in this picture is grey: dress, sash and lace each in a clear colour.",
    line: "**Day.** A narrow gown of deep teal silk embroidered with white cranes, a wide neckline edged in white lace, sleeves tight to the wrist. *Pose:* Sitting tall, one hand lifting a teacup to her lips, eyes on you over the rim; the other forearm lies along the table. A white sash end falls over the edge.",
  },
  yunxi_spring: { mind: "Her left sleeve and the scarf's fringe were as pale and grey as the background and were lost. Give them a clear blue, with a firm edge all round. She also sat smaller than in her other pictures: her face is a fifth of the height." },
  fengzhi_day1_beaten: {
    mind: "The fingers ran into her nose. Both hands stay away from her face.",
    line: "from `fengzhi_day1`, **you have beaten her.** Very still, lips pressed together, one eyebrow up, looking down at the table where it went wrong; one hand lies flat on the edge, fingers spread.",
  },
  fengzhi_night1_beaten: {
    mind: "A finger ran into her eye. Both hands stay away from her face.",
    line: "from `fengzhi_night1`, **you have beaten her.** Very still, lips pressed together, one eyebrow up, looking down at the table where it went wrong; one hand lies flat on the edge, fingers spread.",
  },
  fengling_night1_beaten: {
    mind: "The fingers tangled at her mouth. Both hands stay away from her face.",
    line: "from `fengling_night1`, **you have beaten her.** Head thrown back a little, laughing in disbelief, both forearms on the table, one hand open, palm up: how?",
  },
  huaqing_night1_pleased: { mind: "This was another painting: other hair, other dress, other light. Put `huaqing_night1` beside it and change only what the line says." },
  huaqing_night1_beaten: { mind: "Another painting again, and the fingers were bent the wrong way. Put `huaqing_night1` beside it; both hands relaxed, palms down on the table." , line: "from `huaqing_night1`, **you have beaten her.** Eyebrows up, a slow nod of real respect, both hands resting on the table." },
};

export const MORE: Record<string, More> = {
  yunxi: {
    day: [
      ["A narrow pearl-grey silk gown embroidered with cranes in silver thread, a wide neckline edged in lace, sleeves tight to the wrist.", "Sitting tall, one hand lifting a teacup to her lips, eyes on you over the rim; the other forearm lies along the table. A silver sash end falls over the edge."],
      ["A sleek two-tone gown, deep lake blue below a white silk bodice, a fine silver chain across the collarbones.", "Caught mid-sentence, leaning in on one elbow, that hand open as she explains something; the other hand flat on the table, fingers over the edge."],
    ],
    night: ["Both hands round a small warm lamp on the table, her face lit by it, looking up at you. Warm light from below, blue night behind.", "Leaning on one forearm, drawing a pin out of her hair with the other hand, one long lock already down over the edge. Moonlight from the left."],
    pleased: "A surprised, open smile she tries to hide behind her fingertips, eyes bright.",
    beaten: "Lips parted, a faint blush, looking down at the table where it went wrong, one hand drawn back to her collar.",
    outfits: [
      "Upright and formal, hands laid one over the other on the table, wide sleeves over the edge, a small private smile under the crown.",
      "Both hands cupped round a candied plum on the table as if it were treasure, head lifted, laughing at something behind you.",
      "Hands tucked half into her cuffs on the table, the fur at her collar framing her face, leaning in for warmth.",
      "One hand catching the floating end of her gauze scarf, the other on the table; the scarf drifts over the edge.",
      "Her round fan held flat against her collarbone in one hand, the other trailing its fingertips along the edge, eyes closed in the breeze.",
      "Drawing her shawl back up over one shoulder with the opposite hand, turned three-quarters, its other end over the edge.",
    ],
  },
  chilian: {
    day: [
      ["A long black silk coat-dress, close at the waist, worn open over a crimson bodice, red lotus clasps.", "Sitting back on a straight arm, one hand braced on the table's edge, the other twirling a lock of hair. Amused and in no hurry."],
      ["A sleek dark red velvet gown with a high collar open in a narrow keyhole, gold vine work down both sleeves.", "Turned away with her back half to you, looking round past a raised shoulder, one hand flat on the table behind her, the trailing cuff over the edge."],
    ],
    night: ["One elbow on the table, a wine cup held loosely by its rim, looking at you past it. Candlelight from the left, red shadow.", "Head resting on her folded arms, for once quiet, eyes half closed, hair spilling over the edge. Low ember light."],
    pleased: "A slow, wicked grin, chin lifted, one finger beckoning for her prize.",
    beaten: "Eyes narrowed, mouth open in outraged delight, one hand flat on the table as if to get up.",
    outfits: [
      "Both arms spread wide, a hand planted at each side of the table, head high: all of it is hers. The great sleeves fall over the edge.",
      "One finger crooked to call you closer, arm outstretched over the table, mid-laugh; the other hand at her hip.",
      "Blowing a small flame alight over her cupped palm, the cloak thrown back from that shoulder, its white fur hem over the edge.",
      "Shoulders turned, looking back at you over one of them, one arm along the table, the sheer red sleeve over the edge.",
      "Fanning herself with the round peony fan, the other forearm across the table, one eyebrow up.",
      "Holding a bright maple leaf up between two fingers before one eye, looking at you past it; the other forearm across the table, sleeve over the edge.",
    ],
  },
  fengzhi: {
    day: [
      ["A slim ivory silk gown with a teal collar and cuffs, gold piping down every seam, a row of small jade buttons.", "Both elbows on the table, fingertips together in a steeple, looking over them: she has found the flaw in your plan."],
      ["A fitted midnight-teal gown with one shoulder in gold feather work, narrow sleeves to the knuckle.", "Sliding a single gold coin across the table toward you under one fingertip, arm straight, the other hand held behind her back. A wager."],
    ],
    night: ["Taking off an earring, head bent to one side, the other forearm along the table. Gold candlelight from the right.", "Arms folded on the table, chin on them, watching you with unguarded fondness, a lock of hair over the edge. Violet dusk."],
    pleased: "A thin, entirely satisfied smile, one eyebrow up, a hand held out palm up: pay.",
    beaten: "Very still, lips pressed together, two fingers at the bridge of her nose, recounting everything.",
    outfits: [
      "Perfectly straight, hands folded on the table, gold scarves over the edge, chin level, eyes warm all the same.",
      "Counting lanterns beyond you with one raised finger, lips parted, the other hand holding back her sleeve over the edge.",
      "One gloved hand on the table, the other holding her cloak closed at the collar, a dry look.",
      "Her closed violet parasol lying across the table under both hands, its tassel over the edge.",
      "Leaning on one forearm, her round fan held at her shoulder, relaxed as she never is at court.",
      "Two fingers resting on the table as on a chosen square, violet sleeves over the edge, eyes lifted from the board to you.",
    ],
  },
  xuanji: {
    day: [
      ["A close olive-green silk dress with a low square neckline over cream lace, sleeves rolled to the elbow, a gold bangle.", "Pouring tea from a small pot held in one hand, the other steadying the lid, looking up with a half smile."],
      ["A sleek old-gold gown under a sleeveless dark green coat, bamboo leaves stitched along its edge.", "Leaning in on one elbow to share a secret, the other hand shielding the side of her mouth, eyes sliding to one side. A coat hem over the edge."],
    ],
    night: ["Sitting back, one hand loosening the jade flower from her hair, the other round a cup on the table. Amber lamplight.", "Chin on both hands, elbows wide, listening to you with a long, warm look. Firelight from the right."],
    pleased: "Head thrown back a little in a full, warm laugh, laugh lines deep, one hand on her chest.",
    beaten: "One eyebrow high, tongue in her cheek, shaking a finger at you: well, well.",
    outfits: [
      "Hands folded over her jade tablet on the table, the picture of a court matron but for the corner of her mouth.",
      "Holding a small glowing lotus lamp out over the table on both open palms, head bowed to it, lit gold from below.",
      "Both hands round the little bronze hand-warmer on the table, steam rising past her smile, fur cuffs over the edge.",
      "Forearms on the table, a few fresh tea leaves between her fingers, holding them out for you to smell.",
      "Her round fan half hiding a smile, the other arm along the table, pale green sleeve over the edge.",
      "Tossing a peach in the air from one hand and watching it, pleased, the other hand flat on the table.",
    ],
  },
  lengshuang: {
    day: [
      ["A slender steel-blue gown with a wide silver belt, frost patterns climbing from the hem of each sleeve.", "Both arms crossed high at her chest, resting on the table's edge only by the elbows, one eyebrow raised: convince me."],
      ["A sleek white silk dress with long ice-blue gloves and a collar of small crystals.", "Drawing off one glove, finger by finger, over the table; the empty glove hangs over the edge."],
    ],
    night: ["Both hands round a steaming cup, shoulders down, hair loose, a real warmth in her face. One warm lamp in blue night.", "Sitting upright, one hand held out palm up on the table with a small flower of frost on it, for you. Cold moonlight."],
    pleased: "Chin up, a very small, very proud smile, a sparkle of frost at her fingertips on the table.",
    beaten: "Looking sharply away, colour high in her cheeks, arms crossed on the table.",
    outfits: [
      "A queen in audience: back straight, both hands flat on the table, sleeves over the edge, eyes softer than her posture.",
      "Looking at her own hand in the lantern light, then up at you, caught; the other arm along the table.",
      "One hand holding the white fur at her throat, the other on the table, breath showing faintly in the cold.",
      "Leaning in on one forearm, riding gloves lying by her hand and over the edge, wind still in her hair.",
      "Cooling her own neck with the round fan, head turned in profile, the other hand gathering her long hair aside; a pale gauze sleeve over the edge.",
      "Catching a falling yellow leaf on her open palm at shoulder height and looking at it in surprise; the other hand holds the grey fur collar shut.",
    ],
  },
  fengling: {
    day: [
      ["A close-cut rust-red riding coat, high collar open, bronze buckles, a dark sash tight at the waist.", "Turned side-on, one elbow hooked on the table, tossing a bronze coin in that hand, grinning."],
      ["A sleek dark bronze silk gown, bare shoulders, a wolf-tooth necklace, a broad leather cuff on each wrist.", "Her arm up on its elbow, hand open, inviting you to arm-wrestle instead; the other hand grips the edge."],
    ],
    night: ["A cup raised to you, the other forearm along the table, hair loose over one shoulder. Campfire light from the right.", "Head on her arm along the table, looking up sideways, half asleep and smiling, fingers over the edge. Low embers."],
    pleased: "Fist up, teeth showing in a huge grin, leaning in to be congratulated.",
    beaten: "Both hands in her hair, elbows on the table, laughing in disbelief.",
    outfits: [
      "Regalia worn like armour: one fist on the table, the other hand on her hip, great red sleeves over the edge.",
      "Singing along with the street, one palm slapping the time on the table, the other arm flung wide.",
      "Cloak open, both forearms on the table, rubbing her hands warm, white fur over the edge.",
      "Leaning far in on one forearm, fresh from the saddle, a wind-blown look, bracer at the edge.",
      "Her fan pointed at you like a sword, the other hand gripping the edge, sheer red sleeve over it.",
      "One arm along the table, hand over the edge, eyes narrowed like a hunter's, a single leaf caught in her hair.",
    ],
  },
  yemo: {
    day: [
      ["A narrow plum silk gown, black lace from collar to shoulder, a long chain of black pearls.", "Drawing the black pearls out to their full length between her two hands, head tilted, the loop hanging over the edge."],
      ["A sleek black velvet gown with wine-red lining showing at the cuffs, a gold orchid at the throat.", "One hand turned palm down as if to be kissed, held out over the table; the other arm along the edge."],
    ],
    night: ["Lighting a long thin taper from the lamp, face bent near the flame, eyes lifted to you; the other hand shields it. Violet dark, one point of gold.", "Sitting back, setting her rings one by one on the table, hand still over the last, eyes on you. One candle."],
    pleased: "Fan half open below her eyes, which say everything; a low laugh behind it.",
    beaten: "The fan snapped shut in one hand, brows high: genuinely, wonderfully surprised.",
    outfits: [
      "Every inch the empress: both hands raised to set her phoenix crown a hair straighter, elbows out, gold sleeves falling to the table and over the edge.",
      "Lifting a paper mask away from her face by its edge, one eye already showing; the other hand flat on the table.",
      "One hand stroking the white fur at her collar, the other idle on the table, unimpressed by winter.",
      "Both hands stacked on the handle of her closed dark parasol, set upright before her like a sword, rose-coloured sleeves over the edge.",
      "Fanning slowly, heavy-lidded, one arm stretched along the table, red sleeve over the edge.",
      "Black fur collar open, a stick of candied hawthorn in one hand, holding it out to you with grave ceremony.",
    ],
  },
  huaqing: {
    day: [
      ["A close dark jade gown with a gold lattice at neck and cuffs, a single long strand of pearls.", "Writing in the air above the table with one finger, the other hand holding back her wide cuff, as one explains a law to someone she likes."],
      ["A sleek warm white silk gown with a green dragon curling round one sleeve, a gold belt.", "One hand resting lightly on the table as if to calm it, the other turning a jade seal by its cord, which hangs over the edge."],
    ],
    night: ["Holding a cup in both hands near her face, hair down, eyes smiling through the steam. Gold lamp from the right.", "One arm along the table, her head leaned on her hand, telling an old story. Firelight, green shadow."],
    pleased: "A gracious, sparkling smile, head inclined as if to an ovation, one hand over her heart.",
    beaten: "Eyebrows up, a slow nod of real respect, both hands opened on the table.",
    outfits: [
      "One hand raised, palm out, granting you leave to speak, the other on her belt clasp; the dragon sleeve falls over the edge.",
      "Leaning in a little from all that gold, one hand under her chin, pleased to be out among people.",
      "Cloak clasped at the throat, one hand on the table, the other holding its white hem, patient as snow.",
      "Sleeves pushed up, wrists on the table, a sprig of green herbs between her fingers over the edge.",
      "Her round fan resting against her shoulder, the other forearm on the table, pale green gauze over the edge.",
      "Gold sleeves along the table like a throne's arms, one hand over the edge, a mother of nations at rest.",
    ],
  },
  xinglan: {
    day: [
      ["A slim silver-grey gown fading to violet at the cuffs, a collar of tiny stars, a crescent pendant.", "Holding the crescent pendant up by its chain and looking at you past it; the other arm on the table, sleeve over the edge."],
      ["A sleek night-blue silk dress with a sheer star-dusted shawl, long fitted sleeves.", "Leaning on one elbow, temple against her knuckles, counting off three fingers of the other hand: three moves."],
    ],
    night: ["Both palms on the table, looking up at the sky beyond you, hair falling over the edge, wonder in her face. Starlight.", "Gathering all her long hair over one shoulder with both hands, head tipped, looking at you from under her lashes. Violet night, a warm lamp behind."],
    pleased: "One corner of her mouth up, eyes closed, a finger raised: as foretold.",
    beaten: "Eyes wide, lips apart, leaning forward: this was not written anywhere.",
    outfits: [
      "Still as a star chart, hands one over the other, star-sewn sleeves over the edge, one eyebrow a little up.",
      "Turning to you from the lanterns, chin over her shoulder, one arm along the table.",
      "Deep in white fur, both hands close together on the table, a snowflake watched on one fingertip.",
      "One hand lifted as if a petal had just left it, the other on the table, lavender sleeve over the edge.",
      "Her fan held low, leaning in on the other forearm, an amused, level look.",
      "A small brass star ring turned between two fingers, the other sleeve over the edge, reading you instead.",
    ],
  },
  chiyue: {
    day: [
      ["A sleek dark garnet gown with black leather at the shoulders and a collar of old gold coins.", "One fist under her jaw, elbow on the table, weighing you up; the other hand, heavy with rings, over the edge."],
      ["A close black silk gown with one red sleeve, a gold crescent brooch at the waist.", "Pushing something unseen away across the table with one finger, dismissive; her other arm folded before her, sash over the edge."],
    ],
    night: ["Combing out her silver-streaked hair with a horn comb, head to one side, the other hand flat on the table. One gold candle.", "Holding her gold crescent crown in both hands on the table, turning it over, a rare, unhurried smile. Red moonlight."],
    pleased: "A short, satisfied laugh, chin up, one hand sweeping the table as if it were all hers.",
    beaten: "Leaning back, arms folded, a long look and the beginning of a grin: nobody has done that in an age.",
    outfits: [
      "One arm flung out, pointing past you: an order given. The other fist stands on the table, great dark sleeve over the edge.",
      "Head thrown back in a deep laugh, a hand pressed to her ribs, the other slapping the table; lantern gold in the silver of her hair.",
      "Red cloak and heavy fur, one ringed hand flat on the table, daring the cold to try.",
      "Turned to the wind, one arm braced on the table, rose silk sleeve over the edge, a flower in her hair.",
      "Her round fan held overhead against the sun, squinting up at it, the other sleeve pushed back, that hand over the edge.",
      "Turned in profile to look up at the moon, hands clasped round her own forearms on the table, dark red sleeves over the edge.",
    ],
  },
};
