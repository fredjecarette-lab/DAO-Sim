// Installs the Sovereign's name variables ({name}, {fullName}, {surname}) on every static story
// registry, so each reads the name chosen in character creation (see game/playerName.ts). Imported
// once by App before the game state is built. The big talk files install their own after loading
// (loadCompanionTalks), and the Lore Archive installs on the entries it builds.
import { installNameVariables } from "../game/playerName";
import { COMPANION_PACKS, COURT_SCENES, JOINT_SCENES, PAIR_ARCS, REACH_OUTS } from "./companions";
import { CHOICE_CONSEQUENCES } from "./consequences/choices";
import { MEND_SCENES } from "./consequences/mends";
import { COMPANION_ENDINGS } from "./consequences/endings";
import { EPILOGUE_TEXT } from "./consequences/epilogue";
import { CHAPTER_RECALLS, MAIN_STORY_CHAPTERS } from "./mainStory";
import { DISPATCH_TEMPLATES } from "./storyQuests";
import { DOMAIN_COURTS } from "./domains";
import { MAIDEN_QUESTLINES } from "./skillsAndQuests";
import { VENTURES } from "./patronage/ventures";
import { ZONES } from "./martial/zones";
import { OFFICES } from "./throne/offices";
import { PETITIONS } from "./throne/petitions";

export const NAME_VARIABLE_ROOTS: unknown[] = [
  COMPANION_PACKS, COURT_SCENES, JOINT_SCENES, PAIR_ARCS, REACH_OUTS,
  CHOICE_CONSEQUENCES, MEND_SCENES, COMPANION_ENDINGS, EPILOGUE_TEXT,
  MAIN_STORY_CHAPTERS, CHAPTER_RECALLS, DISPATCH_TEMPLATES, DOMAIN_COURTS, MAIDEN_QUESTLINES,
  VENTURES, ZONES, OFFICES, PETITIONS,
];
for (const root of NAME_VARIABLE_ROOTS) installNameVariables(root);
