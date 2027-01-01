// The second round for the game table (owner, 1 Jan 2027: “2 more day and 2 more night, the reaction ones and the outfits”):
// what each maiden wears, how she sits and how she takes a win or a loss. Read by scripts/table-figures-brief.ts.

/** The outfits you can choose for her that are painted seated: one a season, her regalia and the Lantern Festival's. */
export const OUTFITS = ["court", "festival", "winter", "spring", "summer", "autumn"] as const;
/** Where her first outfit of a season is not the one worn at the table (NOT_AT_TABLE in game/gameTable.ts). */
export const OUTFIT_INSTEAD: Record<string, string> = { chiyue_spring: "chiyue_spring2" };

export interface More {
  /** day3 and day4. */
  day: [dress: string, pose: string][];
  /** night3 and night4: pose and light only. */
  night: string[];
  /** She has won; he has won. */
  pleased: string;
  beaten: string;
  /** One pose for each of OUTFITS. */
  outfits: string[];
}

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
      "Chin on one hand, the other resting open on the table, festival light warm on her cheek.",
      "Hands tucked half into her cuffs on the table, the fur at her collar framing her face, leaning in for warmth.",
      "One hand catching the floating end of her gauze scarf, the other on the table; the scarf drifts over the edge.",
      "Her round fan laid flat on the table under one hand, her cheek on the other, at ease.",
      "Forearms crossed on the table, shawl slipping from one shoulder and over the edge, listening.",
    ],
  },
  chilian: {
    day: [
      ["A long black silk coat-dress, close at the waist, worn open over a crimson bodice, red lotus clasps.", "Sitting back on a straight arm, one hand braced on the table's edge, the other twirling a lock of hair. Amused and in no hurry."],
      ["A sleek dark red velvet gown with a high collar open in a narrow keyhole, gold vine work down both sleeves.", "Both forearms flat, hands crossed at the wrists and hanging over the edge, head low and tilted, sizing you up."],
    ],
    night: ["One elbow on the table, a wine cup held loosely by its rim, looking at you past it. Candlelight from the left, red shadow.", "Head resting on her folded arms, for once quiet, eyes half closed, hair spilling over the edge. Low ember light."],
    pleased: "A slow, wicked grin, chin lifted, one finger beckoning for her prize.",
    beaten: "Eyes narrowed, mouth open in outraged delight, one hand flat on the table as if to get up.",
    outfits: [
      "Enthroned: one arm along the table, hand over the edge, the other propping her jaw, the great sleeves spread on the wood.",
      "Leaning in on both elbows, laughing, firelight on her face, bangles at the edge.",
      "Cloak thrown back from one shoulder, one bare hand drumming on the table, the white fur hem over the edge.",
      "Shoulders turned, looking back at you over one of them, one arm along the table, the sheer red sleeve over the edge.",
      "Fanning herself with the round peony fan, the other forearm across the table, one eyebrow up.",
      "Draped along the table on one elbow, cheek on her hand, a bright maple leaf between two fingers over the edge.",
    ],
  },
  fengzhi: {
    day: [
      ["A slim ivory silk gown with a teal collar and cuffs, gold piping down every seam, a row of small jade buttons.", "Both elbows on the table, fingertips together in a steeple, looking over them: she has found the flaw in your plan."],
      ["A fitted midnight-teal gown with one shoulder in gold feather work, narrow sleeves to the knuckle.", "Resting her cheek on two fingers, the other hand sliding something small and golden across the table toward you: a coin. Fingers over the edge."],
    ],
    night: ["Taking off an earring, head bent to one side, the other forearm along the table. Gold candlelight from the right.", "Arms folded on the table, chin on them, watching you with unguarded fondness, a lock of hair over the edge. Violet dusk."],
    pleased: "A thin, entirely satisfied smile, one eyebrow up, a hand held out palm up: pay.",
    beaten: "Very still, lips pressed together, two fingers at the bridge of her nose, recounting everything.",
    outfits: [
      "Perfectly straight, hands folded on the table, gold scarves over the edge, chin level, eyes warm all the same.",
      "One elbow on the table, her hand under her chin, the other resting beside it, lantern glow on the gold thread.",
      "One gloved hand on the table, the other holding her cloak closed at the collar, a dry look.",
      "Her closed violet parasol lying across the table under both hands, its tassel over the edge.",
      "Leaning on one forearm, her round fan held at her shoulder, relaxed as she never is at court.",
      "Two fingers resting on the table as on a chosen square, violet sleeves over the edge, eyes lifted from the board to you.",
    ],
  },
  xuanji: {
    day: [
      ["A close olive-green silk dress with a low square neckline over cream lace, sleeves rolled to the elbow, a gold bangle.", "Pouring tea from a small pot held in one hand, the other steadying the lid, looking up with a half smile."],
      ["A sleek old-gold gown under a sleeveless dark green coat, bamboo leaves stitched along its edge.", "Arms folded on the table, leaning in to share a secret, one hand shielding the side of her mouth. A coat hem over the edge."],
    ],
    night: ["Sitting back, one hand loosening the jade flower from her hair, the other round a cup on the table. Amber lamplight.", "Chin on both hands, elbows wide, listening to you with a long, warm look. Firelight from the right."],
    pleased: "Head thrown back a little in a full, warm laugh, laugh lines deep, one hand on her chest.",
    beaten: "One eyebrow high, tongue in her cheek, shaking a finger at you: well, well.",
    outfits: [
      "Hands folded over her jade tablet on the table, the picture of a court matron but for the corner of her mouth.",
      "Chin on her hand, the other hand cradling a small glowing lotus lamp at the table's edge.",
      "Both hands round the little bronze hand-warmer on the table, steam rising past her smile, fur cuffs over the edge.",
      "Forearms on the table, a few fresh tea leaves between her fingers, holding them out for you to smell.",
      "Her round fan half hiding a smile, the other arm along the table, pale green sleeve over the edge.",
      "Offering you a peach across the table in one hand, her cheek on the other.",
    ],
  },
  lengshuang: {
    day: [
      ["A slender steel-blue gown with a wide silver belt, frost patterns climbing from the hem of each sleeve.", "One elbow on the table, chin on her closed hand, pretending not to watch you, eyes sliding back. The other hand over the edge."],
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
      "Her round fan laid down, both forearms on the table, sleeves of pale gauze over the edge, almost at peace.",
      "Grey fur collar up, one finger tracing frost along the table's edge, thinking three moves ahead.",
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
      "Cheek on her fist, smiling at the noise of the street, the other hand flat on the table.",
      "Cloak open, both forearms on the table, rubbing her hands warm, white fur over the edge.",
      "Leaning far in on one forearm, fresh from the saddle, a wind-blown look, bracer at the edge.",
      "Her fan pointed at you like a sword, the other hand gripping the edge, sheer red sleeve over it.",
      "One arm along the table, hand over the edge, eyes narrowed like a hunter's, a single leaf caught in her hair.",
    ],
  },
  yemo: {
    day: [
      ["A narrow plum silk gown, black lace from collar to shoulder, a long chain of black pearls.", "Winding the black pearls round one finger, the loop hanging over the edge, her temple on the other hand."],
      ["A sleek black velvet gown with wine-red lining showing at the cuffs, a gold orchid at the throat.", "One hand turned palm down as if to be kissed, held out over the table; the other arm along the edge."],
    ],
    night: ["Chin on her closed fan, both elbows on the table, a slow smile. Violet lamplight from the left.", "Sitting back, setting her rings one by one on the table, hand still over the last, eyes on you. One candle."],
    pleased: "Fan half open below her eyes, which say everything; a low laugh behind it.",
    beaten: "The fan snapped shut in one hand, brows high: genuinely, wonderfully surprised.",
    outfits: [
      "Every inch the empress: one hand over the edge, wrist loose, the other beneath her chin, looking down at you, entertained.",
      "Leaning in on one elbow, the lantern's gold on her face, the other hand over the edge.",
      "One hand stroking the white fur at her collar, the other idle on the table, unimpressed by winter.",
      "Her dark parasol closed beside her arm, chin on her hand, rose-coloured sleeves over the edge.",
      "Fanning slowly, heavy-lidded, one arm stretched along the table, red sleeve over the edge.",
      "Black fur collar open, a stick of candied hawthorn in one hand, holding it out to you with grave ceremony.",
    ],
  },
  huaqing: {
    day: [
      ["A close dark jade gown with a gold lattice at neck and cuffs, a single long strand of pearls.", "Resting her chin on her joined hands, elbows on the table, entirely attentive: you may take your time."],
      ["A sleek warm white silk gown with a green dragon curling round one sleeve, a gold belt.", "One hand resting lightly on the table as if to calm it, the other turning a jade seal by its cord, which hangs over the edge."],
    ],
    night: ["Holding a cup in both hands near her face, hair down, eyes smiling through the steam. Gold lamp from the right.", "One arm along the table, her head leaned on her hand, telling an old story. Firelight, green shadow."],
    pleased: "A gracious, sparkling smile, head inclined as if to an ovation, one hand over her heart.",
    beaten: "Eyebrows up, a slow nod of real respect, both hands opened on the table.",
    outfits: [
      "Hands folded, dragon sleeves spread over the edge, the calm at the centre of a court, warm eyes.",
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
    night: ["Both palms on the table, looking up at the sky beyond you, hair falling over the edge, wonder in her face. Starlight.", "Cheek on one hand, the other drawing a small line of light along the table's edge. Violet glow from below."],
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
    night: ["Both forearms on the table, hands loosely joined, silver-streaked hair down, speaking low and plainly. One gold candle.", "Chin on her fist, a rare, unhurried smile, the lines at her eyes deep, the other hand over the edge. Red moonlight."],
    pleased: "A short, satisfied laugh, chin up, one hand sweeping the table as if it were all hers.",
    beaten: "Leaning back, arms folded, a long look and the beginning of a grin: nobody has done that in an age.",
    outfits: [
      "Seated as on a throne, both arms laid along the table, great dark sleeves over the edge, commanding.",
      "One elbow on the table, hand near her cheek, the lantern's gold in the silver of her hair, mellow.",
      "Red cloak and heavy fur, one ringed hand flat on the table, daring the cold to try.",
      "Turned to the wind, one arm braced on the table, rose silk sleeve over the edge, a flower in her hair.",
      "Her round fan tapped against her chin, the other forearm on the table, sleeves pushed back, at leisure.",
      "A dark wine cup in one hand on the table, the other over the edge, red moon in her eyes.",
    ],
  },
};
