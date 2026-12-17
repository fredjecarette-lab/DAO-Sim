// ---------------------------------------------------------------------------
// CHAPTER VI · The Frost Crown (Golden Core → Nascent Soul) — days 2–4
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH06: MainStoryChapterDef = {
  id: "ch6_frost_crown",
  chapterNum: 6,
  title: "Chapter VI · The Frost Crown",
  realmTheme: "Golden Core → Nascent Soul · Frostveil Shattered Star Domain",
  unlockSummary: "Frostveil Shattered Star Domain · The Snow Queen · Letters in starlight",
  beats: [
    {
      id: "ch6_b1",
      title: "A Letter Written in Starlight",
      narrator:
        "On the first night of your Golden Core a star falls into your courtyard and leaves a letter in the snow, written in the Script's own characters, in the same small star-shaped hand you saw in the Tribunal's ledger. “Frostveil. The Snow Queen's wedding is written for the ninth snowfall. She has killed three men to avoid it. You are not the only reader.” The letter melts as you finish it. Bai Ruoxi, reading over your shoulder, goes pale: Frostveil is the home that sold her.",
      objectiveLabel: "Reach Golden Core, Layer 3",
      objectiveType: "layer",
      target: 48,
      more: 2,
      rewardInsight: 2,
      rewardStones: 1200,
      rewardResources: { cold_iron: 20, spirit_crystal: 6 },
    },
    {
      id: "ch6_b2",
      title: "Cousins of the Thunder Sabre",
      narrator:
        "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort, and she has duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border because every coin in Frostveil now goes to guarding a wedding. You feed his men before you speak to him. He remembers that.",
      objectiveLabel: "Reach Combat Lv.36 and recruit 5 companions",
      objectiveType: "combat_level",
      target: 36,
      more: 2,
      also: [{ objectiveType: "recruited", target: 5 }],
      rewardInsight: 2,
      rewardStones: 1280,
      rewardPills: { frostMarrowPill: 1, qiPill: 2 },
    },
    {
      id: "ch6_b3",
      title: "The Tomb of the Frost Emperor",
      narrator:
        "Ying Xue, a tundra ranger sworn to the Queen, leads you to a tomb beneath the glacier where, the Script says, Qin Haoran will find the Frost Emperor's sword, and with it the strength to win his bride. The tomb's guardians are still awake. When you reach the last chamber, the sword waits in the ice, humming toward a destiny that is not yours. Ying Xue watches you with a tracker's patience, waiting to see what kind of man you are when no one important is looking.",
      objectiveLabel: "Win 8 grove duels in total (World › Hunt)",
      objectiveType: "groves",
      target: 8,
      more: 2,
      rewardInsight: 2,
      rewardStones: 1360,
      rewardResources: { starsteel: 10, beast_core: 8 },
      choices: [
        {
          label: "[Immortal] Reseal the tomb; that blade would freeze a province",
          type: "right",
          r: 12,
          d: 0,
          fame: 14,
          setFlag: "frost_sword_sealed",
          outcomeText:
            "You pour your own Qi into the seals and leave the blade asleep. Ying Xue says nothing, but she takes the long way home so she can walk beside you.",
        },
        {
          label: "[Heavenly Demon] Take the sword and the luck asleep inside it",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 12,
          setFlag: "frost_sword_taken",
          outcomeText:
            "The blade bites your palm, then bows to you. When Qin Haoran reaches the tomb a day later, he finds an empty block of ice and a courteous note.",
        },
        {
          label: "[Fated Villain] Leave it there, with a flaw only you can see",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 12,
          setFlag: "frost_sword_cracked",
          outcomeText:
            "One fingertip along the steel leaves a fault no smith could find. Then you set the sword back exactly where the hero expects to discover it.",
        },
      ],
    },
    {
      id: "ch6_b4",
      title: "The Snow Queen",
      narrator:
        "Queen Leng Shuang receives you in a throne room so cold your breath falls as small crystals. She took her crown by killing three treacherous uncles, and she has no intention of handing it to a husband Heaven picked from a list. “Everyone tells me he is my destiny,” she says. “I have outlived three people who told me what my destiny was.” War-Queen Feng Ling of the Ashen Wastes is massing on her southern border, hoping the wedding will distract her. Stand with Frostveil, on whatever terms you choose.",
      objectiveLabel: "Resolve 5 domains (Frostveil Shattered Star Domain)",
      objectiveType: "conquered",
      targetId: "frostveil_domain",
      target: 5,
      rewardInsight: 2,
      rewardStones: 1450,
      rewardResources: { heaven_jade: 12, demon_core: 4 },
    },
    {
      id: "ch6_b5",
      title: "The Destined Duel on the Frozen Lake",
      narrator:
        "On the ninth snowfall Qin Haoran walks onto the frozen lake to duel the villain for the Queen's hand, before a crowd the Script has gathered to watch him win. He is a decent swordsman with an honest face, and he is entirely sure of the ending. You bow, and wait. The ice he chose for his triumph remembers the weight of three dead uncles, and Heaven, busy with its staging, forgot to check it. When the lake cracks under the hero's feet, the whole court sees which of you keeps his balance.",
      objectiveLabel: "Reach Golden Core, Layer 7 and open 32 acupoints",
      objectiveType: "layer",
      target: 52,
      more: 2,
      also: [{ objectiveType: "acupoints", target: 32 }],
      rewardInsight: 2,
      rewardStones: 1550,
      rewardPills: { breakPill: 1 },
      choices: [
        {
          label: "[Immortal] Pull him from the water and release his destiny",
          type: "right",
          r: 12,
          d: 0,
          fame: 16,
          setFlag: "qin_haoran_released",
          outcomeText:
            "You haul the hero out by his collar and let his borrowed fortune drift away on the wind. He thanks you through chattering teeth and goes home a free man, engaged to no one.",
        },
        {
          label: "[Heavenly Demon] Harvest his destiny while the lake takes his pride",
          type: "demon",
          r: 0,
          d: 15,
          infamy: 14,
          setFlag: "qin_haoran_harvested",
          outcomeText:
            "As he flounders, his gold thread snaps and you gather it in. He crawls out alive, ordinary and soaked; you walk off the lake carrying a destined consort's luck.",
        },
        {
          label: "[Fated Villain] Save him theatrically, and keep his destiny on loan",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 15,
          setFlag: "qin_haoran_exploited",
          outcomeText:
            "You rescue your rival before the whole court, and the court weeps at your grace. Qin Haoran swears a life-debt; his destiny still burns, now pointed wherever you point it.",
        },
      ],
    },
    {
      id: "ch6_b6",
      title: "The Face Beneath the Ice",
      narrator:
        "Your Nascent Soul opens its eyes inside your dantian, and it does not wear your borrowed face. It wears the old one: the founder of Cloudpeak, as he looked ten thousand years ago. Leng Shuang, keeping watch over your seclusion, sees it reflected in the frost on the walls and says nothing for a long while. That night War-Queen Feng Ling's banners cross the southern pass, and among her mercenaries rides a young general whose thread burns like a forge. The Script's next hero has found you first.",
      objectiveLabel: "Break through to Nascent Soul",
      objectiveType: "realm",
      target: 6,
      more: 1,
      rewardInsight: 3,
      rewardStones: 1700,
      rewardResources: { dragon_scale: 6, void_essence: 2 },
    },
  ],
};
