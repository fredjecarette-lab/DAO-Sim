// More looks for every companion, as drop-in art (src/art/gemini/<category>/<id>_<slot>.webp): painted once, they
// join her rotation with no code. Brief: docs/gemini-content/COMPANION_ART_BRIEF.md (scripts/companion-art-brief.ts).
//
//   looks/<id>_<outfit>     3:4 portrait in another outfit; an everyday look, rotated with her usual poses.
//   boudoir/<id>_<theme>    3:4 intimate portrait (women); with her lingerie, only after her first night.
//   nights/<id>_<theme>     4:5 painting of a night with the Sovereign (women); fills the talk when it draws the
//                           curtain, after her first night. Tasteful: suggestion, never explicit.

export interface LookSlot {
  id: string;
  name: string;
  /** What to paint, for a woman and for a man (the brief). */
  her: string;
  him: string;
}

/** Everyday outfits, for every companion. Order is the rotation order. */
export const LOOK_OUTFITS: LookSlot[] = [
  {
    id: "festival",
    name: "Lantern Festival",
    her: "her best festival hanfu in her own colours, a paper lantern in hand, hair dressed with festival pins, lanterns and night market behind",
    him: "his best festival robes in his own colours, a paper lantern or wine jar in hand, lanterns and night market behind",
  },
  {
    id: "winter",
    name: "Winter Furs",
    her: "a fur-trimmed winter cloak over layered robes, snow in her hair, breath misting, a snowy courtyard with plum blossom",
    him: "a heavy fur-collared winter coat, snow on his shoulders, a snowy mountain path",
  },
  {
    id: "summer",
    name: "Summer Gauze",
    her: "light summer gauze robes, sleeves pushed up, a round fan, barefoot on a lotus-pond veranda in warm light",
    him: "light summer robes loosely tied, a fan or fishing rod, a willow-shaded riverbank",
  },
  {
    id: "travel",
    name: "On the Road",
    her: "practical travelling clothes, a wide bamboo hat with a veil, a bundle or sword on her back, a mountain road",
    him: "travelling clothes, bamboo hat, pack and weapon, a dusty mountain road",
  },
  {
    id: "court",
    name: "Court Regalia",
    her: "full ceremonial court dress, layered brocade, a gold headdress and long trailing sleeves, a palace hall",
    him: "full ceremonial court robes and official cap or crown, a palace hall",
  },
  {
    id: "battle",
    name: "War Dress",
    her: "battle attire suited to how she fights (armour, a cultivator's combat robes or an assassin's blacks), weapon ready, wind and banners",
    him: "battle armour suited to how he fights, weapon ready, wind and banners",
  },
];

/** Intimate portraits (women only): shown with her lingerie, after her first night. */
export const BOUDOIR_THEMES: LookSlot[] = [
  {
    id: "hotspring",
    name: "Hot Spring",
    her: "at a steaming mountain hot spring at night, a thin white bathing robe slipping from one shoulder, hair up and damp, a shy or teasing glance over her shoulder; steam and water veil her",
    him: "",
  },
  {
    id: "redsilk",
    name: "Red Silk",
    her: "reclining on a canopy bed in a sheer crimson silk robe, loosely tied, candlelight and half-drawn bed curtains, an inviting look",
    him: "",
  },
  {
    id: "hisrobe",
    name: "His Robe",
    her: "the morning after, wearing only the Sovereign's oversized black-and-gold outer robe, sleeves past her hands, tousled hair, sitting by a window at dawn with a warm smile",
    him: "",
  },
];

/** Night paintings with the Sovereign (women only), 4:5. He is seen from behind or in profile; she leads. */
export const NIGHT_THEMES: LookSlot[] = [
  {
    id: "curtain",
    name: "The Curtain",
    her: "in his arms at the edge of a canopy bed, his hand drawing the red silk curtain closed, her robe slipping from her shoulders, candlelight; a kiss about to happen",
    him: "",
  },
  {
    id: "moonbath",
    name: "Moonlit Spring",
    her: "sharing a moonlit hot spring with him, her back against his chest, his arms around her waist under the water, steam, bare shoulders, eyes half closed",
    him: "",
  },
  {
    id: "dawn",
    name: "Dawn Together",
    her: "waking in bed beside him at dawn, tangled in silk sheets, her head on his chest and her hair spread over him, soft light through paper screens",
    him: "",
  },
];

/**
 * Her own paintings for the Walk's intimate moments that shared a boudoir portrait (walkintimate/<id>_<slot>, 4:5,
 * women, after her first night); until painted, the moment shows the boudoir portrait it shared.
 */
export const WALK_INTIMATE_THEMES: LookSlot[] = [
  {
    id: "moonspring",
    name: "Moonlit Spring",
    her: "sitting at the edge of a steaming spring under the full moon, feet in the water, a thin bathing robe slipped off one shoulder, inviting him to cultivate with her",
    him: "",
  },
  {
    id: "waterfall",
    name: "Behind the Falls",
    her: "in a warm pool hidden behind a thin waterfall, hair loose and wet, bare shoulders beaded with spray, turning to him as he ducks through the falls",
    him: "",
  },
  {
    id: "storm",
    name: "Storm Shelter",
    her: "in a hunter's lodge in a storm, wringing the rain from her hair by the fire, rain-soaked, a red-curtained bed behind her, a frank look at him",
    him: "",
  },
  {
    id: "ribbon",
    name: "Red Ribbons",
    her: "among cushions in a candlelit ridge pavilion hung with red silk ribbons, in red lingerie of her own, the last ribbon looped loosely around her wrist for him to untie",
    him: "",
  },
  {
    id: "borrowedrobe",
    name: "The Borrowed Robe",
    her: "by a campfire wrapped in his black-and-gold robe, far too big for her, knees drawn up, the robe slipping open over her lingerie, sipping tea with an innocent look",
    him: "",
  },
];

/**
 * The seasons' outfits (game/seasons.ts), two a season, beyond the six above: Winter Furs and Summer Gauze are the
 * first set of their season. What each companion wears is written in data/seasons/<id>.ts (outfits) for the brief.
 * A seasonal outfit is worn only in its season, the Lantern Festival dress only on festival days (rotations; the
 * Gallery and her book keep them all).
 */
export const SEASON_LOOKS: { id: string; name: string }[] = [
  { id: "winter2", name: "Winter Robes" },
  { id: "spring", name: "Spring Outing" },
  { id: "spring2", name: "Spring Rain" },
  { id: "summer2", name: "Summer Evening" },
  { id: "autumn", name: "Autumn Leaves" },
  { id: "autumn2", name: "Harvest Moon" },
];
/** When a look is worn (absent: any day). */
export const LOOK_WORN: Record<string, "winter" | "spring" | "summer" | "autumn" | "festival"> = {
  festival: "festival",
  winter: "winter",
  winter2: "winter",
  spring: "spring",
  spring2: "spring",
  summer: "summer",
  summer2: "summer",
  autumn: "autumn",
  autumn2: "autumn",
};
/** Her two boudoir sets a season (boudoir/<id>_<season>_<1|2>, women, after her first night; painted as her realm-night paintings are). */
export const SEASON_BOUDOIR: { id: string; name: string; season: "winter" | "spring" | "summer" | "autumn" }[] = (["winter", "spring", "summer", "autumn"] as const).flatMap((season) =>
  [1, 2].map((n) => ({ id: `${season}_${n}`, name: `${season[0].toUpperCase()}${season.slice(1)} ${n === 1 ? "I" : "II"}`, season }))
);

/** A season's dawn (boudoir/<id>_<season>_dawn): an earlier painting of her season kept (owner, Dec 2026: “keep the
 *  old ones… they look good”), shown at the dawn of her Season's Eve. Painted only where one was kept; never briefed. */
export const SEASON_DAWN: { id: string; name: string; season: "winter" | "spring" | "summer" | "autumn" }[] = (["winter", "spring", "summer", "autumn"] as const).map((season) => ({
  id: `${season}_dawn`,
  name: `${season[0].toUpperCase()}${season.slice(1)} Dawn`,
  season,
}));

/** Earlier paintings kept beside their redraws (owner, Dec 2026), each with a place of its own: the dawn of the night it
 *  was painted for (`<night>_dawn`), or Chi Yue's face from before the grey (`_then`, game/realmHall.ts THEN_FACE; her
 *  ledge night takes two more). Known ids for the catalogue; not asked of Gemini. */
export const KEPT_ART: Record<string, string[]> = {
  boudoir: ["shenyi_spring_dawn", "shenyi_summer_dawn", "shenyi_autumn_dawn", "chiyue_spring_1_then", "chiyue_summer_2_then"],
  walkintimate: ["chiyue_storm_then"],
  unwrittennights: ["xiuyin_dawn", "qingmo_dawn"],
  realmnights: ["huaqing_silk_dawn", "huaqing_mirror_dawn", "chiyue_ledge_front", "chiyue_ledge_back"],
};

/** Personal scenes share the same unlock and gallery as her seasonal paintings. */
export const boudoirThemes = (id: string): {id: string; name: string}[] => id === "yunxi" ? [
  ...BOUDOIR_THEMES,
  { id: "moongate", name: "Black Lace by the Moon Gate" },
  { id: "lilac", name: "Lilac at the Window" },
] : BOUDOIR_THEMES;

/** The catalogue ids (art-intake, art-coverage): <companion id>_<slot>. */
export function companionArtIds(roster: { id: string; gender?: string }[]) {
  const women = roster.filter((c) => c.gender === "female");
  return {
    looks: roster.flatMap((c) => [...LOOK_OUTFITS, ...SEASON_LOOKS].map((o) => `${c.id}_${o.id}`)),
    boudoir: women.flatMap((c) => [...boudoirThemes(c.id), ...SEASON_BOUDOIR].map((t) => `${c.id}_${t.id}`)),
    nights: women.flatMap((c) => NIGHT_THEMES.map((t) => `${c.id}_${t.id}`)),
    walkintimate: women.flatMap((c) => WALK_INTIMATE_THEMES.map((t) => `${c.id}_${t.id}`)),
  };
}
