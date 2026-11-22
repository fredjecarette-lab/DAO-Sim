// Dumps compact game reference data (companions, items, monsters, realms…) as JSON for content
// writers working outside the repo (e.g. Gemini).  npx tsx scripts/gemini-reference.ts <outDir>
import "../src/data/nameVariables";
import { writeFileSync, mkdirSync } from "fs";
import { defaultState, normalizeState, REALMS, PILLS, TRAINING_MISSIONS } from "../src/data/gameData";
import { DISHES } from "../src/data/skills/recipes";
import { CROP_DEFS } from "../src/data/skills/farming";
import { SPIRIT_PETS } from "../src/data/skills/milestones";
import { GATHERING_THOUGHTS, GATHERING_NARRATION } from "../src/data/companions/gatheringLines";
import { FORGE_RECIPES } from "../src/data/craftingData";
import { COMPANION_PACKS, COMPANION_LIVING, loadCompanionTalks } from "../src/data/companions";
import { RESOURCE_LIST } from "../src/data/craftingData";
import { ZONES } from "../src/data/martial/zones";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { COMPANION_GIFT_CATALOG, getCompanionCourtingProfile } from "../src/data/guidedDialogue";
import { GATHERING_REPLIES } from "../src/data/companions/gatheringLines";
import { buildDurationMs } from "../src/data/timedActions";

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const w = (f: string, d: unknown) => writeFileSync(`${out}/${f}`, JSON.stringify(d, null, 1));

await loadCompanionTalks();
const s = normalizeState(JSON.parse(JSON.stringify(defaultState())));
const companions = s.companions.map((c: any) => {
  const p: any = COMPANION_PACKS[c.id] ?? {};
  const l: any = COMPANION_LIVING[c.id];
  return {
    id: c.id, name: c.name, gender: c.gender, title: c.title, sectRole: c.sectRole, combatRole: c.combatRole, homeRealmId: c.homeRealmId,
    ageText: p.ageText, arrivesInChapter: p.chapter, staysInDomain: !!c.staysInDomain,
    voice: p.voice, bio: p.bio, personalityTags: p.personalityTags, likes: p.likes, dislikes: p.dislikes,
    favoriteThings: p.favoriteThings, petPeeves: p.petPeeves, spicyQuirk: p.spicyQuirk,
    interRomance: p.interRomance,
    milestones: (p.milestones ?? []).map((m: any) => ({ stage: m.stageNum, title: m.title })),
    idleThoughtsSample: (p.idleThoughts ?? []).slice(0, 3),
    existingBreakthroughReaction: l?.reactions?.breakthrough,
    existingReactions: l?.reactions,
    lovedGifts: getCompanionCourtingProfile(c, s).lovedGifts,
    likedGifts: getCompanionCourtingProfile(c, s).likedGifts,
  };
});
w("companions.json", companions);
w("realms.json", REALMS.map((r: any, i: number) => ({ index: i, name: r.name, titlePrefix: r.titlePrefix })));
w("items.json", RESOURCE_LIST.map((r: any) => ({ key: r.key, name: r.name, tier: r.tier, category: r.category ?? r.kind, skill: r.skill, desc: r.desc })));
w("gift_catalog.json", COMPANION_GIFT_CATALOG);
w("zones_and_monsters.json", ZONES.map((z: any) => ({
  id: z.id, name: z.name, realmIndex: z.realmIndex, material: z.material,
  monsters: [...z.monsters, z.elite, z.boss].map((m: any) => ({ id: m.id, name: m.name, title: m.title, rank: m.rank, kind: m.kind, drops: m.drops })),
})));
w("skills.json", Object.entries(SKILL_DEFS).map(([id, d]: any) => ({ id, name: d.name, group: d.group, desc: d.desc ?? d.blurb })));
w("gathering_replies_current.json", GATHERING_REPLIES);
w("build_timers_current.json", Array.from({ length: 10 }, (_, i) => ({ toLevel: i + 1, seconds: Math.round(buildDurationMs(i + 1) / 1000) })));
w("crafted_and_grown.json", { pills: PILLS.map((p: any) => ({ key: p.key ?? p.id, name: p.name })), dishes: DISHES.map((d: any) => ({ id: d.id, name: d.name, reqLevel: d.reqLevel })), crops: Object.entries(CROP_DEFS).map(([k, c]: any) => ({ key: k, name: c.name })), forgeRecipes: FORGE_RECIPES.map((r: any) => ({ id: r.id, name: r.name })) });
w("expeditions_current.json", TRAINING_MISSIONS);
w("spirit_pets.json", SPIRIT_PETS.map((p: any) => ({ id: p.id, skill: p.skill, name: p.name, effectText: p.effectText, desc: p.desc })));
w("blueprints.json", FORGE_RECIPES.map((r: any) => ({ id: r.id, name: r.name, tier: r.tier, slot: r.slot, cityExclusive: r.cityExclusive ?? null, legendary: !!r.legendary, dropOnly: !!r.dropOnly, line: r.line ?? null })));
w("gathering_thoughts_current.json", GATHERING_THOUGHTS);
w("gathering_narration_current.json", GATHERING_NARRATION);
console.log(companions.length, "companions");
