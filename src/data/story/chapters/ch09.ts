// ---------------------------------------------------------------------------
// CHAPTER IX · The Upper Tribunal (Void Tribulation → Dao Sovereign) — weeks 2–4
// The full reveal: Patriarch Cang, his first disciple, kneels before the whole Tribunal.
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Display names for the flags this chapter adds, and new wording for older ones that read too dark. */
export const CH09_FLAGS: Record<string, { label: string; desc: string }> = {
  jiang_wuya_released: { label: "Jiang Wuya: Released", desc: "You finished his grandfather's sword form for him, and he read the ledger and let his destiny go." },
  jiang_wuya_harvested: { label: "Jiang Wuya: Harvested", desc: "You took back the fortune three generations of other people's lives had paid for, and left him whole." },
  jiang_wuya_exploited: { label: "Jiang Wuya: Turned on His House", desc: "You lost to him gracefully, then aimed Heaven's hero at his grandfather's ledgers." },
  ch9_wuya_bride: { label: "The Bride Answered", desc: "You stepped aside, and Shen Yi, his written bride, beat the Script's final hero herself." },
  cang_released: { label: "The First Disciple Forgiven", desc: "You broke Cang's bargain, and he grew old in an hour, holding your sleeve." },
  cang_devoured: { label: "Ten Thousand Years Reclaimed", desc: "You read his victims' names aloud and took back every year he had bought with their lives." },
  cang_kept: { label: "The Penitent Patriarch", desc: "Cang kept his throne, and spends his stolen years undoing his own work at your word." },
  ch9_cang_confessed: { label: "The Verdict Read Aloud", desc: "Cang read the Script's crimes to his own Tribunal and walked down the stair a mortal." },
};

export const CH09: MainStoryChapterDef = {
  id: "ch9_upper_tribunal",
  chapterNum: 9,
  title: "Chapter IX · The Upper Tribunal",
  realmTheme: "Void Tribulation → Dao Sovereign · Upper Realm Sovereign Citadel",
  unlockSummary: "Upper Realm Sovereign Citadel · Patriarch Cang · Why Cloudpeak burned",
  beats: [
    {
      id: "ch9_b1",
      title: "Stairs Above the Clouds",
      narrator:
        "There is a stair to the Upper Realm that no one from below has climbed in three thousand years, and you climb it with your court behind you, in no particular hurry. The first hundred steps are older than the rest, cut in a style no mason has used in ten thousand years, and your feet remember the uneven one before you reach it. Cardinal Yin is waiting at the top with the Tribunal's guard; by the time you reach the last step, he has decided to be somewhere else. The Citadel beyond is white jade and silence, and its people line the avenues to stare at the upstart villain from below who arrived on foot. Gu Qingcheng walks beside you with her hood down for the first time since she fled this place, and when someone in the crowd whispers her name, she smiles like a drawn knife.",
      variants: [
        {
          flag: "hua_qian_turned",
          narrator:
            "There is a stair to the Upper Realm that no one from below has climbed in three thousand years, and you climb it with your court behind you, in no particular hurry. The first hundred steps are older than the rest, cut in a style no mason has used in ten thousand years, and your feet remember the uneven one before you reach it. The Tribunal's registry has listed you dead since the Crimson Gorge, on the word of the best assassin it ever hired, so Cardinal Yin, waiting at the top with the guard, wears the face of a clerk watching a closed entry walk up and ask for directions. Hua Qian waves to him. By the last step he has decided to be somewhere else. The Citadel beyond is white jade and silence, and its people line the avenues to stare at a dead villain who arrived on foot. Gu Qingcheng walks beside you with her hood down for the first time since she fled this place, and smiles like a drawn knife.",
        },
      ],
      objectiveLabel: "Mountain Gate Lv.5 and Void Tribulation, Layer 3",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 5,
      also: [{ objectiveType: "layer", target: 75, more: 2 }],
      rewardInsight: 2,
      rewardStones: 3600,
      rewardResources: { immortal_wood: 8, heaven_jade: 16 },
    },
    {
      id: "ch9_b2",
      title: "The Purest Blade",
      narrator:
        "Shen Yi, the Nine-Heavens sword fairy, is sent to arrest you before you reach the Tribunal's hall. She is the purest blade in the Upper Realm, the Script's chosen bride for its final hero, and she has never once disobeyed. She searches the Tribunal's registry for your crimes, back through every volume to the first, and finds your page scraped blank in a book older than the Tribunal itself. “You do not exist,” she says, sword raised. “Then I cannot be arrested,” you answer mildly, and the purest blade in the Upper Realm hesitates. Hesitation, in a perfect blade, is a crack, and you have always known what cracks are for: they are where a sealed thing first breathes.",
      objectiveLabel: "Reach Combat Lv.58",
      objectiveType: "combat_level",
      target: 58,
      more: 2,
      rewardInsight: 2,
      rewardStones: 3800,
      rewardPills: { breakPill: 1, clarityPill: 2 },
    },
    {
      id: "ch9_b3",
      title: "The Chronicler and the Blind Oracle",
      narrator:
        "In the Tribunal's archive, the chronicler Qing Mo keeps history in an ink that binds whatever it records. She shows you a shelf where one volume has been scraped so thoroughly the paper is thin as breath: the founding of Cloudpeak. You take it from her and open it to the right page without looking, and she watches your hands the way a scholar watches someone handle a book they wrote themselves. Beside her sits Mo Qing, a blindfolded star-oracle who has not spoken in a century, and who speaks now. “The Starfall Saintess read this page before it was scraped,” he says. “She has waited five hundred years for someone to come and ask what was on it.” Then he turns his blindfold toward you, and bows, lower than he has ever bowed to the Patriarch.",
      objectiveLabel: "Open 48 acupoints",
      objectiveType: "acupoints",
      target: 48,
      more: 3,
      rewardInsight: 2,
      rewardStones: 4000,
      rewardScrolls: { insightScroll: 2, meditationScroll: 1 },
    },
    {
      id: "ch9_b4",
      title: "The Empress and the Spymaster",
      narrator:
        "Empress Hua Qing has ruled the Upper Heavens for three thousand years at Patriarch Cang's side, hating him with the patience of a glacier, and she hates Gu Qingcheng, who walked out of her court with its ledgers, almost as much. The two women face each other across the Jade Hall until the lanterns flicker. Then Qingcheng lays the last ledger on the table: every bargain Cang struck with the Script, every year of life he bought, every hero he planted. The Empress reads it very slowly, and a decade's enmity becomes an evening's alliance. Only then does she look at you, and frown, like a woman who has found a seal older than her throne on a decree she thought she wrote. Marshal Ling Xiao, listening at the door, unbuckles his Tribunal sash.",
      objectiveLabel: "Recruit 16 companions and share 15 bond scenes in all",
      objectiveType: "recruited",
      target: 16,
      also: [{ objectiveType: "bond_scenes", target: 15, more: 1 }],
      rewardInsight: 2,
      rewardStones: 4200,
      rewardResources: { void_essence: 8, world_tree_bark: 2 },
    },
    {
      id: "ch9_b5",
      title: "The Saint-Son",
      narrator:
        "Jiang Wuya, Patriarch Cang's grandson and the Tribunal's Saint-Son, is the most perfectly written hero you have met: flawless cultivation, flawless manners, and a flawless destiny that ends with him slaying the demon of Cloudpeak before all the heavens. He challenges you in the Jade Hall exactly as the Script intended, and opens with the Founding Form, the sword art every child in the Citadel is told the Patriarch invented. You know it better than he does. You taught it to a boy with ink on his fingers ten thousand years ago, and never finished the seventh stance; there is still a gap in it the shape of that night. He has read none of the Script (his grandfather made sure), and he believes every word he says about justice. When Shen Yi refuses to stand at his side, he looks at her like a man discovering that his story has been rewritten without him.",
      objectiveLabel: "Reach Void Tribulation, Layer 7",
      objectiveType: "layer",
      target: 79,
      more: 2,
      rewardInsight: 3,
      rewardStones: 4450,
      rewardPills: { daoFruitPill: 1, tribulationPill: 1 },
      choices: [
        {
          label: "Finish the Founding Form for him, then hand him the ledger",
          type: "right",
          r: 14,
          d: 0,
          fame: 20,
          setFlag: "jiang_wuya_released",
          outcomeText:
            "You close the gap in the seventh stance, and his sword turns gently out of his hand. You do not humiliate him. You hand him Qingcheng's ledger instead, and the Saint-Son reads his grandfather's bargains on his knees before all the heavens. When his destiny drifts loose, he lets it go himself. “Teach me the rest of the form,” he says at last. “Someday,” you answer, and mean it.",
        },
        {
          label: "Break him in one stroke and take back what his family's luck cost",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 18,
          setFlag: "jiang_wuya_harvested",
          outcomeText:
            "One stroke, through the gap in the seventh stance, and his sword is on the floor. Then you take back three generations of Heaven's favour, bought with planted villains and burned villages, and keep it. Jiang Wuya is left standing, unhurt, an ordinary young man whose sword suddenly feels heavy. “Other people paid for that,” you tell him, not unkindly. “Now you know what it weighed.” The judges in white do not breathe. Above them, a pen scratches in anger.",
        },
        {
          label: "Lose by a hair before all the heavens, then show the winner his house",
          type: "neutral",
          r: 8,
          d: 9,
          influence: 18,
          setFlag: "jiang_wuya_exploited",
          outcomeText:
            "You lose the duel by a hair, gracefully, and the Jade Hall cheers its hero on schedule. That night you show the victorious Saint-Son what his grandfather has done, ledger by ledger, and step back. By morning Heaven's final hero is tearing through the Tribunal's archives with all the righteous fury it gave him, aimed, for once, at the right people.",
        },
        {
          label: "Step aside, and let Shen Yi, his written bride, answer his challenge",
          type: "neutral",
          r: 10,
          d: 6,
          influence: 16,
          setFlag: "ch9_wuya_bride",
          outcomeText:
            "You bow to Shen Yi and step back. The purest blade in the Upper Realm, written to adore him, draws on the Script's final hero and beats him in eleven strokes. His halo gutters out like a lamp in the wind: no destiny survives being refused by the woman written to love it. He is left alive and ordinary on the floor of the Jade Hall, and when she offers her hand, he takes it.",
        },
      ],
    },
    {
      id: "ch9_b6",
      title: "The First Disciple",
      narrator:
        "The Tribunal convenes in the Verdict Hall to sentence the upstart of Cloudpeak, two hundred judges in white, and Patriarch Cang comes down from his hall of stopped clocks to read the verdict himself. He reaches the foot of the dais, looks at you, and the scroll slips out of his hand. Then the founder of the Upper Tribunal kneels on its floor. “Master.” He was your first disciple: the boy whose hand you held on the brush the summer he was too small to reach the desk, the careful upright hand in the Tribunal's first ledger, the boy with the torch. On the night you reached for the page, the Script answered the question you never had: betray the villain, it offered him, and live for as long as you serve the story. You could have killed them all that night. You did not raise your hand against children you had raised. Two hundred judges understand at once that the upstart is older than their hall, their laws and every name in their histories, and behind you your court sees your face, and finally understands why you do not sleep. “I am sorry,” Cang says, and draws his sword, because the Script has written this scene too.",
      objectiveLabel: "Resolve 8 domains (Upper Realm Sovereign Citadel)",
      objectiveType: "conquered",
      targetId: "immortal_citadel",
      target: 8,
      rewardInsight: 3,
      rewardStones: 4700,
      rewardResources: { chaos_ore: 4, immortal_wood: 10 },
      choices: [
        {
          label: "Cut the bargain, not the man, and let him grow old in your hands",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "cang_released",
          outcomeText:
            "You break the bargain instead of the man. Ten thousand borrowed years leave him in a single breath, and the Patriarch of the Upper Realm becomes a very old student kneeling before his teacher. He dies an hour later, holding your sleeve. Near the end he asks whether you remember his name. You have never once forgotten it. Two hundred judges watch you close his eyes, and not one of them calls you an upstart again.",
        },
        {
          label: "Read his victims' names aloud, then take back every year he bought",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 20,
          setFlag: "cang_devoured",
          outcomeText:
            "His sword never clears the scabbard. The Tribunal's own ledger lists what each year cost: a sister here, a village there, four thousand planted heroes and the villains they were fed. You read every name aloud, and for each one you take back a year. It takes until dawn. The old man crumbles to dust among his stopped clocks, and ten thousand years of stolen time settle in your soul, as heavy as the names that paid for them.",
        },
        {
          label: "Spare him, keep him on his throne, and make him unwrite his own work",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "cang_kept",
          outcomeText:
            "You let him live and keep his title, and you take up the leash the Script used to hold. The Upper Tribunal still sits and still judges, and does not know whose verdicts it reads; the first one reverses every Correction Cang ever signed. He will spend his stolen years undoing his own work, one ruling at a time. He thanks you anyway. He has been waiting ten thousand years for you to tell him what to do.",
        },
        {
          label: "Hand him the verdict scroll, and have him read the Script's crimes aloud",
          type: "neutral",
          r: 10,
          d: 8,
          influence: 20,
          setFlag: "ch9_cang_confessed",
          outcomeText:
            "The Script wrote a verdict scene, so you give it one. You put the scroll back in your first disciple's hands and have him read, before two hundred judges, every bargain he struck with Heaven and every life it cost. He reads for three days. On the fourth the Tribunal dissolves itself, and the bargain, which only ever held while he served the story, quietly lets go. Cang walks down the stair a mortal, to rebuild the villages his heroes burned.",
        },
      ],
    },
    {
      id: "ch9_b7",
      title: "Dao Sovereign",
      narrator:
        "With the Tribunal broken, Ling Xiao brings Cardinal Yin down the Verdict Stair in chains. He was caught, of all places, in Qing Mo's archive, scraping his own name out of the ledgers. Empress Hua Qing has Cloudpeak's founding volume rebound and your name written back on its first page, in the oldest ink the archive keeps. Then you sit in seclusion on the Citadel's highest terrace and let the Dao settle into your bones. You do not sleep much, and whenever you look up, someone from your court is sitting on the terrace step, saying nothing, staying. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a single line of the Script's characters, in the small star-shaped hand you first saw in a ledger in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. The Empress orders the Citadel's last gate opened.",
      variants: [
        {
          flag: "cang_released",
          narrator:
            "You bury your first disciple on the Citadel's highest terrace, under his own name, the one you never forgot, and the Tribunal's judges carry the stones themselves. Ling Xiao brings Cardinal Yin down the Verdict Stair in chains; he was caught in Qing Mo's archive, scraping his own name out of the ledgers. Empress Hua Qing has Cloudpeak's founding volume rebound with your name on its first page. Then you sit in seclusion beside the grave and let the Dao settle into your bones. You do not sleep much, and whenever you look up, someone from your court is sitting on the terrace step, saying nothing, staying. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a single line of the Script's characters, in the small star-shaped hand you first saw in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. The Empress orders the Citadel's last gate opened.",
        },
        {
          flag: "cang_devoured",
          narrator:
            "Every clock in Cang's hall stopped again at the hour he crumbled. Ling Xiao brings Cardinal Yin down the Verdict Stair in chains; he was caught in Qing Mo's archive, scraping his own name out of the ledgers, and when he sees you he begins, without being asked, to recite his crimes. Empress Hua Qing has Cloudpeak's founding volume rebound with your name on its first page. Then you sit in seclusion on the highest terrace while ten thousand reclaimed years settle in your soul, every one of them with a name attached. You do not sleep much; whenever you look up, someone from your court is on the terrace step, staying. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a line of the Script's characters, in the small star-shaped hand you first saw in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. The Empress orders the Citadel's last gate opened.",
        },
        {
          flag: "cang_kept",
          narrator:
            "Patriarch Cang brings Cardinal Yin down the Verdict Stair himself, in chains, and reads out the charges in a voice that has stopped shaking. The Cardinal was caught in Qing Mo's archive, scraping his own name out of the ledgers; Cang caught him, and seemed to enjoy it. The Tribunal's first new verdict restores Cloudpeak's founding volume, with your name on its first page in the oldest ink the archive keeps. Then you sit in seclusion on the highest terrace while your first disciple keeps the door, as he did once, a very long time ago, before the torch. You do not sleep much. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a single line of the Script's characters, in the small star-shaped hand you first saw in a ledger in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. Empress Hua Qing orders the Citadel's last gate opened.",
        },
        {
          flag: "ch9_cang_confessed",
          narrator:
            "The Verdict Hall stands empty, its two hundred chairs turned to the wall, and somewhere far below the clouds an old mortal is carrying stones to a burned village. Ling Xiao brings Cardinal Yin down the Verdict Stair in chains; he was caught in Qing Mo's archive, trying to scrape his name out of the confession Cang read, and learning that her ink does not scrape. Empress Hua Qing has Cloudpeak's founding volume rebound with your name on its first page. Then you sit in seclusion on the highest terrace. You do not sleep much, and whenever you look up, someone from your court is on the terrace step, saying nothing, staying. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a single line of the Script's characters, in the small star-shaped hand you first saw in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. The Empress orders the Citadel's last gate opened.",
        },
      ],
      objectiveLabel: "Break through to Dao Sovereign",
      objectiveType: "realm",
      target: 9,
      more: 1,
      rewardInsight: 3,
      rewardStones: 5000,
      rewardResources: { void_essence: 10, dragon_scale: 12 },
    },
  ],
};
