// Where each skill is worked (playtest: "the actual crafting and actions happen in the respective building").
// Character › Life keeps each skill's record (level, what each level opens, mastery); the work itself is
// done at its place: gathering at the Spirit Vein (fishing by the Spirit Kitchen's pond), the crafts in their
// halls, Body Tempering at the Training Grounds, Dao Rites at the Ancestral Shrine by the Mountain Gate,
// Meditation in your Cave Abode and the combat arts on the hunting grounds.
// `sub` uses the jump routes; "gather:<skill>" and "training:temper" open a hall on that skill or tab.
import type { IdleSkillId, JumpTarget } from "../../types/game";

export interface SkillPlace {
  /** "the Spirit Vein" (reads after "at"). */
  place: string;
  /** Button label, short. */
  cta: string;
  tab: JumpTarget;
  sub: string;
}

const gather = (skill: string): SkillPlace => ({ place: "the Spirit Vein", cta: "To the Spirit Vein", tab: "sect", sub: `gather:${skill}` });
const hunt: SkillPlace = { place: "the hunting grounds", cta: "To the hunting grounds", tab: "expeditions", sub: "groves" };

export const SKILL_PLACE: Record<IdleSkillId, SkillPlace> = {
  blade: hunt,
  flyingsword: hunt,
  spellcraft: hunt,
  might: hunt,
  ironbody: hunt,
  vitality: hunt,
  meditation: { place: "your Cave Abode", cta: "To your Abode", tab: "cultivate", sub: "abode" },
  tempering: { place: "the Training Grounds", cta: "To the Training Grounds", tab: "sect", sub: "training:temper" },
  rites: { place: "the Ancestral Shrine by the Mountain Gate", cta: "To the Shrine", tab: "sect", sub: "gate:offer" },
  mining: gather("mining"),
  logging: gather("logging"),
  foraging: gather("foraging"),
  hunting: gather("hunting"),
  fishing: { place: "the Spirit Kitchen's pond", cta: "To the Kitchen pond", tab: "sect", sub: "kitchen:fishing" },
  farming: { place: "the Herb Terrace", cta: "To the Herb Terrace", tab: "sect", sub: "farm" },
  alchemy: { place: "the Alchemy Hall", cta: "To the Alchemy Hall", tab: "sect", sub: "alchemy" },
  forging: { place: "the Artifact Forge", cta: "To the Forge", tab: "sect", sub: "forge" },
  scribing: { place: "the Talisman Workshop", cta: "To the Workshop", tab: "sect", sub: "scrolls" },
  cooking: { place: "the Spirit Kitchen", cta: "To the Kitchen", tab: "sect", sub: "kitchen" },
};
