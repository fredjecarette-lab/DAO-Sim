// The Ascent (components/cultivation/AscentPage.tsx): what each realm of the path means, for the overview opened
// from Your Path. Index = realm (REALMS in gameData). Art: `ascent/<id>` (a painted emblem in a round seal, small)
// and `ascent/summit` (the page's header painting, 16:9 "mid"); until painted, the glyph stands in a seal.

export interface AscentRealm {
  id: string;
  glyph: string;
  lore: string;
}

export const ASCENT_REALMS: AscentRealm[] = [
  { id: "mortal_body", glyph: "身", lore: "Flesh, bone and breath, tempered until they can hold Qi without cracking. Every immortal began here; most of the world never leaves." },
  { id: "qi_condensation_1", glyph: "氣", lore: "The first thread of Qi gathered and kept in the dantian. A disciple can feel the world breathe for the first time." },
  { id: "qi_condensation_2", glyph: "氣", lore: "Qi runs the meridians in a slow circuit. The body grows light and the senses sharpen past any mortal’s." },
  { id: "qi_condensation_3", glyph: "氣", lore: "The Qi thickens into a mist within. Sects call it the threshold: one step from building a true foundation." },
  { id: "foundation", glyph: "基", lore: "The condensed Qi sets like stone poured beneath a hall. A life stretches past two centuries, and how well you built follows you." },
  { id: "golden_core", glyph: "丹", lore: "The foundation folds in on itself into a single golden core. Its grade is set once and colours everything after." },
  { id: "nascent_soul", glyph: "嬰", lore: "The core cracks and a small soul in your likeness opens its eyes inside it. The body can now fall without the cultivator falling." },
  { id: "soul_transformation", glyph: "化", lore: "The soul grows into the self and begins to touch the world’s own laws: wind, flame, the weight of a mountain." },
  { id: "void_tribulation", glyph: "劫", lore: "Heaven notices. Lightning comes to ask whether you should exist; those who answer well step through the void." },
  { id: "dao_sovereign", glyph: "尊", lore: "A Dao of one’s own, spoken aloud and obeyed by the land around it. Sects rise and fall at a Sovereign’s word." },
  { id: "mahayana", glyph: "乘", lore: "The great vehicle: a Dao wide enough to carry others. The world’s rules part around such a cultivator like water round a stone." },
  { id: "half_step_immortal", glyph: "半", lore: "One foot beyond the Heavens, one still in the world below. The Heavenly Script begins to read such names with care." },
  { id: "true_immortal", glyph: "仙", lore: "Free of birth and death. Few have stood here in ten thousand years, and the Script remembers every one of them." },
  { id: "eternal_dao_monarch", glyph: "皇", lore: "The last realm in any record, where a Dao no longer follows what Heaven writes, but answers it." },
  { id: "unbound_heaven", glyph: "無", lore: "The Script has ended and the sky holds no line for you. You stand in it anyway, and it is only sky." },
  { id: "world_bearer", glyph: "界", lore: "A small world turns within the dantian, with its own rain and its own mornings. It asks to be kept, not ruled." },
  { id: "primordial_origin", glyph: "源", lore: "The still water before the first word was written. Everything that ever was is a ripple on it, and it remembers each one." },
  { id: "nameless_dao", glyph: "名", lore: "The Dao that needs no name. You set yours down like a cup after tea, and find that nothing of you has gone." },
];

/** The five great stages' seals (REALM_STAGES in names.ts). */
export const STAGE_GLYPHS = ["凡", "靈", "聖", "仙", "外"] as const;
