// =============================================================================
// MAIN STORY — "Sovereign of the Fated Dao" (12 chapters, see docs/STORY_BIBLE.md)
//
// One beat = one scene. `narrator` sets the scene (shown on the Dao Path while the
// objective is open, and again when it completes); `choices` resolve the big
// decisions. Chapters end on the realm breakthroughs of the bible's outline.
// Objective types and their meaning: see StoryObjectiveType in src/types/game.ts
// ("layer" = realmIndex × 9 + layer, e.g. Foundation layer 5 = 4×9+5 = 41).
// Choice tags: [Immortal] = right, [Heavenly Demon] = demon, [Fated Villain] = neutral.
// =============================================================================

import type { MainStoryChapterDef } from "../types/game";
import * as M01 from "./story/chapters/ch01";
import * as M02 from "./story/chapters/ch02";
import * as M03 from "./story/chapters/ch03";
import * as M04 from "./story/chapters/ch04";
import * as M05 from "./story/chapters/ch05";
import * as M06 from "./story/chapters/ch06";
import * as M07 from "./story/chapters/ch07";
import * as M08 from "./story/chapters/ch08";
import * as M09 from "./story/chapters/ch09";
import * as M10 from "./story/chapters/ch10";
import * as M11 from "./story/chapters/ch11";
import * as M12 from "./story/chapters/ch12";

const CHAPTER_MODULES: Record<string, unknown>[] = [M01, M02, M03, M04, M05, M06, M07, M08, M09, M10, M11, M12];
export const MAIN_STORY_CHAPTERS: MainStoryChapterDef[] = CHAPTER_MODULES.map((m, i) => m[`CH${String(i + 1).padStart(2, "0")}`] as MainStoryChapterDef);
type FlagMeta = Record<string, { label: string; desc: string }>;
/** Flags a chapter file names or renames (its CHNN_FLAGS export), merged over the list below. */
const CHAPTER_FLAGS: FlagMeta = Object.assign({}, ...CHAPTER_MODULES.map((m, i) => (m[`CH${String(i + 1).padStart(2, "0")}_FLAGS`] as FlagMeta | undefined) ?? {}));

/** Display names for the flags the main story's choices set (merged into STORY_FLAG_META). */
const BASE_FLAG_META: Record<string, { label: string; desc: string }> = {
  vow_unwritten: { label: "Vow of the Unwritten", desc: "You swore that no one would die to feed Heaven's story." },
  vow_devour: { label: "The Wolf Reads the Herd", desc: "You resolved to feed on the luck of Heaven's chosen." },
  vow_villain: { label: "The Courteous Villain", desc: "You chose to play the villain's role better than its author." },
  lin_yue_sheltered: { label: "Shelter on the Broken Stair", desc: "You loosened the black knot in Lin Yue's thread and took her in." },
  lin_yue_anchor_held: { label: "The Anchor in Your Courtyard", desc: "You took in Lin Feng's luck anchor, and kept the tether." },
  lin_yue_rescued_by_villain: { label: "The Villain's Rescue", desc: "The ‘demon’ of Cloudpeak saved the hero's sister, and the valley heard of it." },
  lin_feng_broken_in_ring: { label: "The Third Fall", desc: "You let Lin Feng win twice, then broke him in the final." },
  lin_feng_released: { label: "Lin Feng: Released", desc: "You returned the exiled genius's stolen luck to Azure Mist." },
  lin_feng_harvested: { label: "Lin Feng: Harvested", desc: "You drew the first Son of Destiny's fortune into yourself." },
  lin_feng_exploited: { label: "Lin Feng: Left to Grow", desc: "You gave his luck to his sister and left him to grow for a later harvest." },
  hua_qian_spared: { label: "The Burned Contract", desc: "You let the Blood-Lotus assassin walk free." },
  hua_qian_bound: { label: "A Knife That Chose Its Master", desc: "Hua Qian now kills for you rather than for coin." },
  hua_qian_turned: { label: "Reported Dead", desc: "Your hired ‘death’ convinced someone above the clouds." },
  chu_tianming_released: { label: "Chu Tianming: Released", desc: "His peach-blossom luck bloomed the whole Gorge instead." },
  chu_tianming_harvested: { label: "Chu Tianming: Harvested", desc: "You inhaled the wanderer's peach-blossom fortune." },
  chu_tianming_exploited: { label: "Chu Tianming: Sent Wandering", desc: "His destined treasures now stumble onto your doorstep." },
  mirror_returned: { label: "Lot Forty-One Returned", desc: "You exposed the rigged auction and left the heiress her treasure." },
  mirror_claimed: { label: "Lot Forty-One Claimed", desc: "You outbid the hero by one copper coin." },
  mirror_swapped: { label: "Lot Forty-One Swapped", desc: "The hero bought a fake; the real mirror is in your sleeve." },
  fang_yi_released: { label: "Fang Yi: Released", desc: "His heavenly eye closed, and his debts were paid." },
  fang_yi_harvested: { label: "Fang Yi: Harvested", desc: "You took the appraiser's luck like a stone from its setting." },
  fang_yi_exploited: { label: "Fang Yi: Your Appraiser", desc: "The trash young master appraises every auction for Cloudpeak." },
  mu_qingyang_released: { label: "Mu Qingyang: Released", desc: "The cauldron's stolen fortune went back to the Sanctuary's herbs." },
  mu_qingyang_harvested: { label: "Mu Qingyang: Harvested", desc: "You drank the heaven-sent cauldron's hunger." },
  mu_qingyang_exploited: { label: "Mu Qingyang: Your Alchemist", desc: "The boy and his cauldron now brew for Cloudpeak." },
  correction_shielded: { label: "Stood in Front", desc: "You took Heaven's first great Correction on yourself." },
  correction_devoured: { label: "Ate the Sentence", desc: "You swallowed the Correction's ink at your Golden Core." },
  correction_inverted: { label: "A Betrayal Staged for the Sky", desc: "Heaven recorded a betrayal that never happened." },
  frost_sword_sealed: { label: "The Frost Tomb Resealed", desc: "You left the Frost Emperor's sword asleep." },
  frost_sword_taken: { label: "The Frost Emperor's Sword", desc: "You took the hero's destined blade before he arrived." },
  frost_sword_cracked: { label: "A Flaw in the Ice", desc: "You left the destined blade with a flaw only you can see." },
  qin_haoran_released: { label: "Qin Haoran: Released", desc: "The destined consort went home engaged to no one." },
  qin_haoran_harvested: { label: "Qin Haoran: Harvested", desc: "You walked off the frozen lake with his destiny." },
  qin_haoran_exploited: { label: "Qin Haoran: Life-Debt", desc: "Your rescued rival's destiny now points where you point it." },
  dugu_xue_tempered: { label: "A Sword That Protects", desc: "You fought Dugu Xue until dawn without striking to kill." },
  dugu_xue_blooded: { label: "Blood Trial Kin", desc: "You and Dugu Xue bled to the edge and both stood." },
  dugu_xue_intrigued: { label: "The Deliberate Feint", desc: "You lost the first exchange on purpose, and she noticed." },
  duan_lie_released: { label: "Duan Lie: Released", desc: "The war-god's ten thousand battles finally rest." },
  duan_lie_harvested: { label: "Duan Lie: Harvested", desc: "You took the war-god's fortune on the field of empty banners." },
  duan_lie_exploited: { label: "Duan Lie: Your General", desc: "The war-god fights the sky that used him, on your battlefield." },
  lantern_souls_freed: { label: "The Lantern Opened", desc: "You freed the souls the Script killed off the page." },
  lantern_souls_devoured: { label: "The Erased Made Flesh", desc: "You gave the erased villains' hatred a body." },
  lantern_souls_sworn: { label: "Witnesses in Every Graveyard", desc: "The lantern's dead now watch the provinces for you." },
  ye_xuan_released: { label: "Ye Xuan: Released", desc: "The hidden bloodline burned away and left a young man his name." },
  ye_xuan_harvested: { label: "Ye Xuan: Harvested", desc: "You drank a bloodline Heaven spent nineteen years growing." },
  ye_xuan_exploited: { label: "Ye Xuan: The Indebted Prince", desc: "Two rulers in the Velvet Abyss, and one master." },
  jiang_wuya_released: { label: "Jiang Wuya: Released", desc: "The Saint-Son read the ledger and let his destiny go." },
  jiang_wuya_harvested: { label: "Jiang Wuya: Harvested", desc: "You took Heaven's final hero to the last thread." },
  jiang_wuya_exploited: { label: "Jiang Wuya: Turned on His House", desc: "Heaven's hero did your work against his grandfather." },
  cang_released: { label: "The First Disciple Forgiven", desc: "Patriarch Cang grew old in an hour, holding your sleeve." },
  cang_devoured: { label: "Ten Thousand Years Reclaimed", desc: "You took back every year the Script paid your betrayer." },
  cang_kept: { label: "The Leash Changes Hands", desc: "The Upper Tribunal now rules in your name." },
  xing_lan_unbound: { label: "Xing Lan: Unbound", desc: "You cut the golden chain of Heaven's favourite daughter." },
  xing_lan_harvested: { label: "Xing Lan: A Gift of Destiny", desc: "She gave you the fortune she never wanted." },
  xing_lan_allied: { label: "Xing Lan: Co-Conspirator", desc: "Two readers, one Script." },
  chiyue_pact_free: { label: "Chi Yue's Pact: Freedom", desc: "You promised to free every fate, hers included." },
  chiyue_pact_feast: { label: "Chi Yue's Pact: The Feast", desc: "You promised her a share of the Scribe's remains." },
  chiyue_pact_pen: { label: "Chi Yue's Pact: The Pen", desc: "You promised her the pen, and she enjoyed the lie." },
  echoes_released: { label: "The Echoes Released", desc: "Eight destinies fell on the provinces as an impossible spring." },
  echoes_harvested: { label: "The Last Sentence Devoured", desc: "You consumed every Echo of Heaven's heroes." },
  echoes_exploited: { label: "The Echo Guard", desc: "Heaven's perfect heroes march under your banner." },
  ending_pen_broken: { label: "Ending: The Pen Broken", desc: "You broke the Pen of Heaven; fate is free for everyone." },
  ending_script_devoured: { label: "Ending: The New Dao", desc: "You devoured the Script and became the Dao." },
  ending_pen_kept: { label: "Ending: The Hidden Author", desc: "You kept the pen, and every story now ends well for you." },
};
export const MAIN_STORY_FLAG_META: Record<string, { label: string; desc: string }> = { ...BASE_FLAG_META, ...CHAPTER_FLAGS };

/**
 * The main story remembers (Session 6). At the start of each chapter, one line recalls how the last
 * chapter's decisive choice turned out, keyed by that choice's flag. Shown in the Dao Path on the
 * chapter's first beat. Each line reads true whatever else the player chose.
 */
export const CHAPTER_RECALLS: Record<number, Record<string, string>> = {
  2: {
    lin_yue_sheltered:
      "Lin Yue has stopped flinching at footsteps on the stair. The evening the Script set for her death came and went while she was grinding herbs in your kitchen, and she never knew.",
    lin_yue_anchor_held:
      "Three broken swords still lie on your stair where the Lin clan's men dropped them, and Lin Yue sleeps soundly without knowing why. Your fist stays closed round the knot in her thread. Whenever her brother draws his sword far away it tugs, and her death stays worth nothing to the Script.",
    lin_yue_rescued_by_villain:
      "The valley still tells the story of the ‘demon’ who saved Lin Feng's sister, and every telling makes you a little kinder. Lin Yue tells it best. The Script, which wrote her evening very differently, has gone quiet about her for now.",
  },
  3: {
    lin_feng_released:
      "Azure Mist's lotus springs still run clear where Lin Feng's luck fell on them, and the ring on his finger has not said a word since. The Script has noticed the gap where its first hero stood, and it is already writing the next.",
    lin_feng_harvested:
      "The first Son of Destiny's fortune still hums in your meridians like a second pulse. Below Azure Mist an ordinary young man is learning to live with an empty ring, and the Script has smeared his name and moved on.",
    lin_feng_exploited:
      "Lin Yue walks in her brother's luck now: the sick she tends recover a little faster than they should. Lin Feng is climbing again on his own two feet, and if the Script tries to feed him a second time, you will know exactly where to come and collect.",
  },
  4: {
    chu_tianming_released:
      "Every lotus in the Gorge bloomed at once the day you let Chu Tianming's charm go, and the springs still smell faintly of peach. He has gone to court someone the slow way, and for once the Script has nothing to say about it.",
    chu_tianming_harvested:
      "The peach-blossom charm you tore out in the Gorge has not quite settled: envoys lose their place mid-sentence when you smile, and you have learned to smile carefully. It has not chosen for anyone since. Chu Tianming sings for his supper in border taverns, and is sometimes refused.",
    chu_tianming_exploited:
      "The first of Chu Tianming's lucky finds arrived this month: a sealed manual in your own hand, carried off your burning mountain ten thousand years ago by a sect that still laughs at Cloudpeak, wrapped in a grateful letter. He has no idea whose doorstep his luck keeps tripping over.",
  },
  5: {
    fang_yi_released:
      "Fang Yi weighs silk for the guilds now, honestly, with his debts paid and his heavenly eye shut. The Metropolis has already forgotten the trash young master's great revenge, because it never happened.",
    fang_yi_harvested:
      "Since the Metropolis you can tell a forgery across a room; the appraiser's luck sits behind your eyes like a jeweller's loupe. Fang Yi has gone home to be the Fang clan's third son again.",
    fang_yi_exploited:
      "Fang Yi's appraisals arrive every week in a trembling hand, every forgery in the Metropolis marked in red. He thinks you saved him. In a sense you did; you simply kept the receipt.",
  },
  6: {
    correction_shielded:
      "Your Golden Core formed around the scar the Correction left, and it aches before storms. Everyone who stood behind you that day remembers it, and so, you suspect, does the sky.",
    correction_devoured:
      "The word sealed in your black-gold core turns over in the night, in a script only Heaven and you can read. The sky has not tried another Correction since. It is thinking.",
    correction_inverted:
      "Somewhere in Heaven's ledger a betrayal at Cloudpeak is entered in good faith, and it never happened. The one the sky chose for it has not left your side since, and Heaven is still waiting for a knife that will never come.",
  },
  7: {
    qin_haoran_released:
      "Frostveil's destined consort went home engaged to no one, and the wedding the Script wrote for this spring will not take place. The lake has frozen smooth again over the place where his story ended.",
    qin_haoran_harvested:
      "A destined consort's luck still lies cold along your meridians, like frost that will not melt. Qin Haoran guards a border fort now, ordinary and dry, and the Script has crossed out his wedding.",
    qin_haoran_exploited:
      "Qin Haoran writes every month to ask where you would like his destiny pointed next. Frostveil's court calls you the most gracious man alive; the life-debt in his letters says otherwise, very politely.",
  },
  8: {
    duan_lie_released:
      "Duan Lie wrote to ask what grows in stony ground. His ten thousand remembered battles are at rest, and the Wastes are quieter than they have been in a generation.",
    duan_lie_harvested:
      "Sometimes, on the edge of sleep, you remember a battle you never fought: the war-god's borrowed victories, settling in your soul beside the names of the sons who paid for them. Duan Lie has gone home mortal and lighter, and his twelve banners have gone home to their villages.",
    duan_lie_exploited:
      "Duan Lie drills a war-god's army in your name now, against the sky that used him. He thinks the war was his idea. You have not corrected him.",
  },
  9: {
    ye_xuan_released:
      "Ye Xuan eats at the Empress's table now, a young man with his mother's eyes and no destiny at all. The Velvet Abyss has one ruler again, and a guest it will not forget.",
    ye_xuan_harvested:
      "The Abyss still bows when your name is spoken, to the guest who walked out of the eclipse carrying a bloodline Heaven spent nineteen years growing. The hidden emperor is only a foundling again.",
    ye_xuan_exploited:
      "The Velvet Abyss has two thrones now, and both crowned heads answer your letters before they answer each other's. Ye Xuan wears his prince's crown carefully, as if it might be taken back, and Ye Mo watches him wear it with something very like pride.",
  },
  10: {
    cang_released:
      "Your first disciple died very old, an hour after you broke his bargain, holding your sleeve. You have told no one what he said in that hour. The Tribunal's stair stands open to anyone who climbs.",
    cang_devoured:
      "Ten thousand years of stolen time sit heavy in your soul, and every clock in the Tribunal stopped at the hour Cang crumbled. Heaven has lost the hand that ruled the Upper Realm for it.",
    cang_kept:
      "The Upper Tribunal still sits and still judges, and does not know whose verdicts it reads aloud. Cang knows. He signs each one with a hand that has stopped shaking, and the first of them reversed every Correction he ever sealed.",
    ch9_cang_confessed:
      "The Verdict Hall stands empty, its chairs turned to the wall, and your first disciple is an old mortal now, carrying stones to a burned village. He read the Script's crimes aloud for three days. No one in the Upper Realm will ever be able to say they did not hear.",
  },
  11: {
    xing_lan_unbound:
      "Xing Lan has found her first grey hair and shown it to everyone. Heaven's favourite daughter is five hundred years old and, for the first time, getting older, and she has never been happier about anything.",
    xing_lan_harvested:
      "The brightest fortune the Script ever wrote burns in you now, and Xing Lan, free and sharp-tongued, has taken to correcting your posture. Heaven has no favourite daughter any more.",
    xing_lan_allied:
      "Xing Lan still wears her golden thread and lies to Heaven with it daily on your behalf. She reports that the Script suspects nothing, and that this is the funniest thing she has ever done.",
    ch10_xing_lan_ended:
      "Heaven's beloved Saintess is dead and buried with every honour, and the Script has closed her book with a flourish. Xing Lan, one day older each morning and entirely unwatched, has taken to reading her own eulogies aloud at breakfast.",
  },
  12: {
    echoes_released:
      "Eight young men who were once heroes are scattered across the provinces, free, and none of them knows why spring came early this year. The Script has spent its last heroes. Only the author is left.",
    echoes_harvested:
      "Eight heroes' stories are folded into your soul, and some nights you dream their endings. The Script has spent its last heroes. Only the author is left.",
    echoes_exploited:
      "Heaven's perfect heroes march ahead of your banner, silent and unwritten. The Script has spent its last heroes on you. Only the author is left.",
    ch11_echoes_bestowed:
      "Eight women the Script once wrote as prizes carry eight heroes' destinies now, and not one of them has spent a thread the way it was meant to be spent. The Script has spent its last heroes. Only the author is left.",
  },
};

/** The recall line for a chapter (1-based), from the flags the player set, or null. */
export function chapterRecall(chapterNum: number, flags: string[]): string | null {
  const lines = CHAPTER_RECALLS[chapterNum];
  if (!lines) return null;
  const f = flags.find((x) => lines[x]);
  return f ? lines[f] : null;
}
