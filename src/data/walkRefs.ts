// How each companion speaks of the chapters of their own tale when one comes back on the Walk (data/walkMoments.ts):
// a phrase in their mouth (“the night the lightning came for me”), never the chapter's title. One per chapter, in
// order, with the mood of the day it names, so the way a memory is brought up fits it (no one laughs out loud
// remembering the hour it nearly all went wrong).
export type RefMood = "early" | "hard" | "won" | "tender";

export interface WalkRef {
  ref: string;
  mood: RefMood;
}

const r = (ref: string, mood: RefMood): WalkRef => ({ ref, mood });

export const TALE_WALK_REFS: Record<string, WalkRef[]> = {
  linyue: [r("the week you mended my roof before it could fall", "early"), r("the day I took the sickroom and you let me", "won"), r("the night the lightning came for me and you stood in front of it", "hard"), r("the day I stopped being anyone’s ending", "tender")],
  sutang: [r("the week we built the kitchen screens", "early"), r("the night we caught the mole in the kitchen", "won"), r("the night they tried to buy me with poison", "hard"), r("the day you gave me a chair in the Shadow Hall", "won")],
  waner: [r("the night I gave you three greedy elders in a bow", "won"), r("the night you showed me the page with my name on it", "hard"), r("the night I turned the poisoned cup round", "won"), r("the night I chose the front row", "tender")],
  qingxue: [r("the day you mended my frost blade", "early"), r("the morning the betrothal letter came", "hard"), r("the lotus rites, when I did not need saving", "won"), r("the day I laid my token on the Grand Elder’s table", "won")],
  luchen: [r("the day we cut practice swords for the juniors", "early"), r("the day the Alliance tried to buy me", "hard"), r("the night I saw your real face", "hard"), r("the dawn we forged the twin swords", "tender")],
  hanfeng: [r("the first batch of sorghum for the dead", "early"), r("the gauntlets for the pups", "early"), r("the day Gao Shun came for my head and left with a full gourd", "hard"), r("the stone at Black Reed Pass", "tender")],
  yunxi: [r("the day I planted my lotuses in your spring", "early"), r("the lesson where you corrected a form I had taught for eighty years", "won"), r("the day Feng’er came to the gate", "hard"), r("the night I recast the oldest ward", "won")],
  shenlian: [r("the twenty years of notes I wrote down again", "early"), r("the six hours across the cauldron", "tender"), r("the day they came for my notes with my master’s cauldron in tow", "hard"), r("the day I built a cauldron of my own", "won")],
  ruoxi: [r("the day you reweighted my glaive", "early"), r("the letter about my grandmother’s art", "hard"), r("the day the envoys came and you let me fight my own battle", "won"), r("the day I wrote Unbowed Frost", "won")],
  mingyue: [r("the day you mended my pipa and kept its voice", "early"), r("the banquet where the charm found me again", "hard"), r("the chord that turned the peach blossoms round", "won"), r("the night I sent my songs to Liu Qing", "tender")],
  huaqian: [r("the hides on your windowsill", "early"), r("the second moon", "hard"), r("the night the guild master came over your wall", "hard"), r("the night you died for me", "tender")],
  xiewuyou: [r("the first page of the Ledger, silver under the moon", "early"), r("the Grand Elder’s recipe for pickled radish", "won"), r("the day Han Feng found my seal on his exile", "hard"), r("the day I struck my name from the Registry", "tender")],
  chilian: [r("the spring you heated for me", "early"), r("the day the Flower-Reaper found you in my spring", "won"), r("the voice in the steam", "hard"), r("the night I put my flame in your palm", "tender")],
  qingcheng: [r("the first cipher we broke together", "early"), r("the night I found Cloudpeak in the oldest ledger", "hard"), r("the night we sold one ledger twice", "won"), r("the night we signed our terms in the ashes", "tender")],
  zhaolinyu: [r("the night we dressed a worthless inkstone up as a treasure", "early"), r("auction night, when the hall laughed at the wrong man", "won"), r("the run on the Vault", "hard"), r("the day I closed my father’s page", "won")],
  liuqing: [r("the rumour I sold Fang Yi, with a chamber pot at the bottom of it", "won"), r("the first lantern reports", "early"), r("the night the Pavilion burned", "hard"), r("the day I signed my own name", "tender")],
  baizhan: [r("the first convoy over the seven passes", "early"), r("the day the lucky strike rang off my spear", "won"), r("Tiger-Throat Pass", "hard"), r("the oath at the Mountain Gate", "tender")],
  fengzhi: [r("the day I handed the city to Zhao Linyu with two fingers", "early"), r("the Windfall Tariff", "won"), r("the edict from my brothers", "hard"), r("the treaty: two queens, one city", "won")],
  yaoling: [r("the day we planted my little siblings", "early"), r("the contest at Cinnabar Pill Valley", "won"), r("the night I nearly withered and you held my heart", "hard"), r("the dawn I moved my root", "tender")],
  xiuyin: [r("the day we opened the Mist Pavilion", "early"), r("the fortress I drew for a borrowed hero", "hard"), r("the night I edited Heaven", "won"), r("the day I cleared Song Heng’s name", "tender")],
  guwen: [r("the free clinic at the gate", "early"), r("the forged ledger in my own handwriting", "hard"), r("the day I bowed to my student and meant it", "hard"), r("the night Shen Lian called me a sanctimonious mushroom", "won")],
  xuanji: [r("the night the spring came up beside the Herb Terrace", "early"), r("the afternoon I told a young hero no and poured him tea", "won"), r("the day the white robes came back for Song Heng’s springs", "hard"), r("the night I read his letter", "tender")],
  qinshuang: [r("the sabre that didn’t crack", "early"), r("the storm when I felt Heaven lean", "won"), r("the avalanche, when you held my wrist", "hard"), r("the forty-second duel", "won")],
  yingxue: [r("the wolf-pelt cloak", "early"), r("the empty vault I left for Qin Haoran", "won"), r("the third tomb", "hard"), r("the day we carried Ying Lu home", "tender")],
  yanfeiyan: [r("the first broth for the Legion", "early"), r("the banner I lost on purpose", "won"), r("the ration list", "hard"), r("the day the banner went up over the Gate", "tender")],
  lengshuang: [r("the night We told you what Our physicians whisper", "hard"), r("the night we read my uncles’ letters", "hard"), r("the night on the broken wall", "won"), r("the dawn my hands were warm", "tender")],
  duguxue: [r("the night of whetstone and wine", "early"), r("the tablet in the Tomb", "hard"), r("Ashfall Pass, when he said it word for word", "won"), r("the sword with no name", "tender")],
  yanming: [r("the day I tore your forge down to the stones", "early"), r("the night you told me about the halberd", "hard"), r("the day Emberthroat woke", "hard"), r("the first ring of the bell", "tender")],
  tieshan: [r("the first night on the rampart", "early"), r("the boy’s letter", "hard"), r("the arrow at Ashfall", "won"), r("the night we held the Gate", "won")],
  fengling: [r("the night you read the widows’ ledger aloud", "tender"), r("the kneeling at Ashfall, turned upside down", "won"), r("the three captains and the Tribunal gold", "hard"), r("the crooked thirteenth banner", "tender")],
  meiying: [r("the fortieth illusion and the cup of tea", "early"), r("the rescue that was written, and the mirror", "won"), r("the reliquary", "hard"), r("the night I let every glamour fall", "tender")],
  shuyao: [r("the lantern that would not light", "early"), r("the wedding speech I let him finish", "won"), r("the night the groom came back", "hard"), r("the letter I read aloud to you", "tender")],
  yanluo: [r("the day we found Gao Ren’s name", "early"), r("the purse I took to betray the man who paid it", "won"), r("the palace steps", "won"), r("the last page and its sentence", "tender")],
  yemo: [r("the night we rewrote every cipher", "early"), r("the Cardinal’s letters in the brazier", "hard"), r("coup night, and tea at the usurper’s feet", "won"), r("the day I left my throne to look the Cardinal in the eye", "tender")],
  shenyi: [r("the farmer’s field", "hard"), r("the Correction Ledger", "hard"), r("the speech I finished for him, word for word", "won"), r("the verdict I gave you on the cloud-steps", "tender")],
  qingmo: [r("the three hundred pages", "early"), r("the locked page with my sister’s name", "hard"), r("the plain line I wrote with your reed pen", "won"), r("the name beneath the blot", "tender")],
  lingxiao: [r("the morning you stood in the ranks", "early"), r("the ashes of Riverbend", "hard"), r("the escort that didn’t die", "won"), r("the banner over the new Riverbend", "tender")],
  moqing: [r("the night we tuned the astrolabe", "early"), r("the prophecy I gave the Saint-Son, perfectly", "won"), r("the night I took the blindfold off", "tender"), r("the night I gave your name back", "tender")],
  huaqing: [r("the audience without flattery", "early"), r("the cipher ledgers at my own table", "hard"), r("the crown on the floor", "won"), r("the Sky Gate", "tender")],
  xinglan: [r("the conversation no one wrote", "early"), r("the burned page in the observatory", "hard"), r("the star-seal breaking", "won"), r("the page we signed together", "tender")],
  chiyue: [r("the alliance, asked twice", "tender"), r("the letter to Chi Lian", "hard"), r("the Echo Tide", "won"), r("the night I opened the wound in the sky for you", "tender")],
};

/** For anyone without words of their own: a tale's chapters run the start, the turn, the worst, the end. */
export const TALE_REFS_FALLBACK: WalkRef[] = [
  r("the night all my trouble began", "early"),
  r("the first time you took my side", "early"),
  r("the hour it nearly all went wrong", "hard"),
  r("the day it was finally over", "won"),
];
export const MILESTONE_REFS: WalkRef[] = [r("the day everything changed between us", "tender"), r("the day I stopped pretending", "tender"), r("that day, just the two of us", "tender")];
export const TALK_REFS: WalkRef[] = [r("the night we talked till the lamp went out", "early"), r("that evening we sat up talking", "early"), r("the first time you really listened", "tender"), r("that long talk of ours", "early")];
export const LIFE_REFS: WalkRef[] = [r("that plain, ordinary day of ours", "early"), r("that lazy morning at the Abode", "early"), r("that quiet afternoon with nothing in it", "early")];
