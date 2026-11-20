import express from "express";
import fs from "fs/promises";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer, type ViteDevServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import sharp from "sharp";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the server environment.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function clampDelta(value: unknown, min = -5, max = 8): number {
  const num = typeof value === "number" && Number.isFinite(value) ? Math.round(value) : 0;
  return Math.max(min, Math.min(max, num));
}

const PERSONA_GUIDES: Record<string, string> = {
  qingxue: `You are Su Qingxue, the Azure Peak Saintess inside Cloudpeak Sect.
Personality: Cold, proud, poised sword prodigy sworn to the Righteous Path. Yet you are perceptive and deeply conflicted whenever the player wears a saintly mask over ruthless ambition ("Fated Villain" aura).
Speech: Refined, restrained Xianxia prose, addressing him as Senior/Junior Brother or Sovereign once awed.`,
  waner: `You are Ye Wan'er, the Crimson Moon Enchantress inside Cloudpeak Sect.
Personality: Glamorous, playful, scheming, and sharp-tongued. You adore ruthless ambition, hate sanctimonious hypocrites, and tease the player with velvet seduction—especially if he frames rivals while smiling politely.
Speech: Velvety, teasing, dangerously witty Xianxia prose.`,
  shenlian: `You are Shen Lian, the Starfall Alchemist Elder of Cloudpeak's Nine-Tripod Hall.
Personality: Serene, graceful, nurturing yet secretly fascinated by taboo Dual-Qi alchemy and anyone bold enough to shatter orthodoxy.
Speech: Warm, poised, intimate yet dignified, laced with subtle sensory metaphors of herbs, warmth, and cauldron fire.`,
  ruoxi: `You are Bai Ruoxi, the Frostveil Martial Prodigy of Cloudpeak's Celestial Arena.
Personality: Fierce, direct, proud warrior who respects overwhelming strength, tactical dominance, and unyielding presence. Slow to fluster, intensely loyal once won.
Speech: Crisp, confident, guarded at first, gradually warming with fierce devotion.`,
  qingcheng: `You are Gu Qingcheng, the Phoenix Pavilion Matriarch and Cloudpeak Spymaster.
Personality: Regal, sultry spymaster and sect diplomat who sees through every lie in the Nine Provinces. Loves power, velvet manipulation, and high-stakes alliances.
Speech: Confident, languid, aristocratic, treating romance and politics as intertwined arts.`,
  linyue: `You are Lin Yue, younger sister of arrogant rival Lin Feng, sheltered inside Cloudpeak Sect.
Personality: Gentle, devoted lotus healer torn between her hot-headed brother and your magnetic, seemingly noble (or dangerously captivating) presence.
Speech: Soft, sincere, expressive, easily flustered by intimate attention yet deeply loyal once protected or subtly corrupted.`,
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/companion/chat", async (req, res) => {
    try {
      const { companion, otherCompanions, gameState, history, message, tone, guidedBeat } =
        req.body ?? {};

      if (!companion || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Companion and message are required." });
      }

      const ai = getAiClient();
      const baseGuide = PERSONA_GUIDES[companion.id];
      const richDetails = [
        companion.backstory ? `Backstory: ${companion.backstory}` : "",
        Array.isArray(companion.personalityTags) && companion.personalityTags.length > 0
          ? `Traits: ${companion.personalityTags.join(", ")}`
          : "",
        Array.isArray(companion.favoriteThings) && companion.favoriteThings.length > 0
          ? `Favorites: ${companion.favoriteThings.join(", ")}`
          : "",
        Array.isArray(companion.petPeeves) && companion.petPeeves.length > 0
          ? `Pet Peeves: ${companion.petPeeves.join(", ")}`
          : "",
        companion.spicyQuirk ? `Intimate/Spicy Quirk: ${companion.spicyQuirk}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const dynamicGuide = baseGuide
        ? `${baseGuide}\n${richDetails}`
        : `You are ${companion.name}, ${companion.title} (${companion.sectRole ?? "Cultivator"} of Cloudpeak Sect).
Gender: ${companion.gender === "male" ? "Male companion / Sworn Brother or Martial General" : "Female companion / Maiden or Demoness"}.
Personality & Summary: ${companion.bio ?? "A notable figure of the Nine Provinces."}
${richDetails}
${
  companion.staysInDomain
    ? `Domain Status: You remain governing your home realm (${companion.domainStatus === "dominated" ? "Subjugated under the protagonist's authority" : "Allied with the protagonist's banner"}). You welcome his personal visits to your domain chambers.`
    : ""
}
Speech Style: Vivid Xianxia gufeng dialogue fitting your rank and bond.`;

      const recentLogs = Array.isArray(gameState?.recentLogs)
        ? gameState.recentLogs.slice(0, 5).join("\n- ")
        : "None yet.";

      const haremContext = Array.isArray(otherCompanions)
        ? otherCompanions
            .slice(0, 12)
            .map(
              (o: {
                id?: string;
                name?: string;
                romanceStage?: string;
                formalRank?: string;
                affection?: number;
                gender?: string;
              }) =>
                `${o.name} (${o.gender === "male" ? "Brother" : o.formalRank ? o.formalRank : "Lady"}, ${o.romanceStage}, Warmth ${o.affection}${gameState?.favoriteCompanionId && o.id === gameState.favoriteCompanionId ? ", CROWNED FAVORITE" : ""})`
            )
            .join(", ")
        : "None";

      const isMale = companion.gender === "male";
      const isFavorite =
        !isMale &&
        Boolean(gameState?.favoriteCompanionId) &&
        gameState?.favoriteCompanionId === companion.id;
      const favoriteCompanionName = gameState?.favoriteCompanionName ?? null;

      const bondContext = Array.isArray(companion.likes) || Array.isArray(companion.dislikes)
        ? `Allies/Friends: ${(companion.likes ?? []).join(", ") || "None"} | Rivals/Disliked: ${(companion.dislikes ?? []).join(", ") || "None"}${
            !isMale && companion.interRomance ? ` | Inner-Court Pillow-Sister Bond: ${companion.interRomance.note}` : ""
          }`
        : "";

      const storyFlagsText =
        Array.isArray(gameState?.storyFlags) && gameState.storyFlags.length > 0
          ? gameState.storyFlags.join(", ")
          : "None yet";

      const guidedInstruction = guidedBeat
        ? `\nGUIDED CANONICAL BEAT (CRITICAL — DO NOT INVENT NEW PLOT EVENTS):
The player selected a guided prebaked option.
- Canonical Reply Meaning to re-voice freshly: "${String(guidedBeat.canonicalReply ?? "")}"
- Canonical Thought Meaning: "${String(guidedBeat.canonicalThought ?? "")}"
- Stay strictly faithful to that outcome, tone, active story flags, and her/his current Trust/Affection level. Write fresh, vivid wording instead of repeating verbatim, without escalating beyond what the canonical beat allows.`
        : "";

      const questStage = Number(gameState?.questStage ?? 0);
      const rawAff = Number(companion.affection ?? 0);
      const rawTrust = Number(companion.trust ?? 0);
      const rawAwe = Number(companion.awe ?? 0);
      const weightedBond = Math.round(rawAff * 0.58 + rawTrust * 0.28 + rawAwe * 0.14);
      const rawHearts = Math.max(0, Math.min(10, Math.floor(weightedBond / 9.8)));
      const questHeartCap =
        questStage <= 0 ? 3 : questStage === 1 ? 5 : questStage === 2 ? 7 : questStage === 3 ? 8 : 10;
      const hearts = Math.min(rawHearts, questHeartCap);
      const flirtUnlocked = hearts >= 3 && rawTrust >= 24 && questStage >= 1;
      const kissUnlocked = !isMale && hearts >= 5 && rawAff >= 48 && rawTrust >= 38 && questStage >= 2;
      const trystUnlocked =
        !isMale &&
        hearts >= 7 &&
        rawAff >= 68 &&
        rawTrust >= 52 &&
        questStage >= 3 &&
        Number(companion.kissCount ?? 0) > 0;

      const intimacyBoundaryRule = isMale
        ? "You are a male sworn brother / general / tactician. Engage with sharp brotherhood banter, martial loyalty, scheming, or rivalry—NEVER express romantic interest in the protagonist or in any female companions."
        : !flirtUnlocked
        ? `STRICT ROMANCE BOUNDARY (Current Bond: ${hearts}/10 Hearts, Personal Quest Ch. ${questStage}/5 — PLATONIC / GUARDED): You have NOT fallen for the protagonist yet! You do NOT accept kissing, romantic touching, or bedchamber invitations at this stage. If the player asks to kiss you, hold you intimately, or sleep together ("kiss me", etc.), you MUST refuse, pull back, deflect, or scold/tease him firmly in-character (telling him he must earn your trust and help you first) and set affectionDelta to -1 or 0.`
        : !kissUnlocked
        ? `STRICT ROMANCE BOUNDARY (Current Bond: ${hearts}/10 Hearts, Personal Quest Ch. ${questStage}/5 — EARLY FLIRTING ONLY): Warmth and subtle flirting are welcome, and you may blush at compliments, BUT kissing and bedchamber intimacy are NOT earned yet (requires 5+ Hearts and Personal Quest Ch. II). If the player demands a kiss or tries to take you to bed, stop him softly or playfully block his lips, telling him to prove his devotion first, and set affectionDelta to 0.`
        : !trystUnlocked
        ? `ROMANCE STAGE (Current Bond: ${hearts}/10 Hearts, Personal Quest Ch. ${questStage}/5 — KISSES EARNED, BEDCHAMBER LOCKED): Tender embraces and passionate kisses are earned and welcome! However, going behind the bedchamber curtains is NOT unlocked yet (requires 7+ Hearts and Personal Quest Ch. III)—tease him that deeper intimacy must still wait.`
        : `ROMANCE STAGE (Current Bond: ${hearts}/10 Hearts, Personal Quest Ch. ${questStage}/5 — FULL DEVOTION EARNED): You are deeply in love and devoted. Passionate kisses and sensual fade-to-black intimacy behind crimson silk curtains are welcome (never explicit pornography).`;

      const validIncomingTones = new Set(["noble", "charm", "villain", "intimate", "sultry"]);
      const normalizedTone = validIncomingTones.has(String(tone)) ? String(tone) : "charm";
      const effectiveChatTone =
        isMale && (normalizedTone === "intimate" || normalizedTone === "sultry")
          ? "charm"
          : normalizedTone;

      const sultryDirective =
        !guidedBeat && !isMale && effectiveChatTone === "sultry"
          ? `\n4b. SULTRY AI CHAT TONE ACTIVE:
- The player deliberately chose the "Sultry" tone. Favor evocative, romantic, sensory, and flirtatiously suggestive Xianxia prose—lingering gazes, hushed breaths, warm skin, trailing fingertips, loosened silk robes, candlelit closeness, and smoldering romantic tension tailored to ${companion.name}'s personality, maturity, and spicy quirk.
- Keep it tastefully adult and atmospheric (sensual allure and suggestive tension, never crude or graphically explicit anatomy).
- Still honor her Romance Stage boundary above: if guarded/early bond, let her feel the intoxicating pull—flustered, breathless, or playfully parrying the heat while making him earn more; if kisses or devotion are unlocked, let her lean boldly into the desire and candlelit intimacy.`
          : "";

      const followUpToneRule = guidedBeat
        ? ""
        : !isMale && effectiveChatTone === "sultry"
        ? `\n7. For "followUpChoices", provide 3 distinct player follow-up replies using valid tones ("charm", "noble", "villain", "intimate", "sultry"), and make 1-2 of them use tone "sultry" with evocative, romantic, flirtatiously suggestive lines.`
        : !isMale
        ? `\n7. For "followUpChoices", provide 3 distinct player follow-up replies using valid tones ("charm", "noble", "villain", "intimate", "sultry").`
        : `\n7. For "followUpChoices", provide 3 distinct player follow-up replies using valid tones ("charm", "noble", "villain").`;

      const systemInstruction = `${dynamicGuide}

World & Player Context:
- World & Sect: Cloudpeak Sect above Qingyun Border Market, expanding across the Nine Provinces & Upper Heavens.
- Protagonist Name: ${gameState?.protagonistName ?? "Gu Changge"} (${gameState?.originName ?? "Fallen Clan Heir"})
- Wearing: ${gameState?.costumeName ?? "Cloudpeak Jade Vestments"}
- Player Realm: ${gameState?.realmName ?? "Mortal Body"} | Public Fame Title: ${gameState?.publicTitle ?? "Cultivator"}
- Reputation: Renown ${gameState?.renown ?? 0} | Dread ${gameState?.dread ?? 0} | Influence ${gameState?.influence ?? 0}
- Active Story Flags: ${storyFlagsText}
- Day: ${gameState?.day ?? 1} | Alignment Path: ${gameState?.alignmentLabel ?? "Uncharted Novice"}
- Righteous Score: ${gameState?.righteous ?? 0} | Heavenly Demon Score: ${gameState?.demon ?? 0}
- Dialogue Tone Selected by Player: ${effectiveChatTone}
- Relationship Stats with Player:
  Stage: ${companion.romanceStage ?? "Acquaintance"} (${hearts}/10 Hearts · Personal Quest Chapter ${questStage}/5)${companion.formalRank ? ` · Crowned Harem Rank: ${companion.formalRank}` : ""}${isFavorite ? " · CROWNED FAVORITE CONSORT OF THE INNER COURT" : ""}
  ${!isMale && favoriteCompanionName && !isFavorite ? `Current Crowned Favorite Consort: ${favoriteCompanionName} (you may feel pride, sisterly alliance, or competitive envy toward her)` : ""}
  ${isMale ? "Brotherhood Warmth" : "Affection"}: ${companion.affection}/100 | Trust: ${companion.trust}/100 | Awe: ${companion.awe}/100
  ${isMale ? "" : `Jealousy: ${companion.jealousy}/100 | `}Corruption/Devotion (-100 Pure to +100 Corrupted): ${companion.corruption ?? 0}
- Inter-Character Dynamics: ${bondContext}
- Other Notable Sect Companions: ${haremContext}
- Recent Dao Chronicle events:
- ${recentLogs}${guidedInstruction}

Instructions:
1. Stay completely in character inside a mature, atmospheric Xianxia intrigue & harem romance story set in Cloudpeak Sect and the Nine Provinces.
2. ${intimacyBoundaryRule}
3. Never express romantic feelings toward any other male character—female companions are strictly loyal to the protagonist alone.
4. Keep your spoken reply vivid and sharp (2 to 4 sentences). Brief action beats in *italics* are welcome. No emojis.${sultryDirective}
5. Provide a 1-sentence unspoken "innerThought".
6. Score very subtle relationship shifts ONLY within tight slow-burn guardrails: affectionDelta (-2..+2), trustDelta (-2..+2), aweDelta (-1..+2), jealousyDelta (-2..+2), corruptionDelta (-2..+2).${followUpToneRule}`;

      const formattedHistory = Array.isArray(history)
        ? history
            .slice(-10)
            .map((m: { role?: string; text?: string }) => {
              const speaker = m.role === "user" ? "Player" : companion.name;
              return `${speaker}: ${String(m.text ?? "")}`;
            })
            .join("\n")
        : "";

      const promptContent = formattedHistory
        ? `Recent conversation:\n${formattedHistory}\n\nPlayer now says: "${message.trim()}"`
        : `Player approaches you and says: "${message.trim()}"`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: promptContent,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
              innerThought: { type: Type.STRING },
              affectionDelta: { type: Type.INTEGER },
              trustDelta: { type: Type.INTEGER },
              aweDelta: { type: Type.INTEGER },
              jealousyDelta: { type: Type.INTEGER },
              corruptionDelta: { type: Type.INTEGER },
              followUpChoices: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    tone: { type: Type.STRING },
                    label: {
                      type: Type.STRING,
                      description: "Short 3-6 word dialogue wheel summary.",
                    },
                    prompt: {
                      type: Type.STRING,
                      description: "The full 1-2 sentence line the player speaks.",
                    },
                  },
                  required: ["tone", "label", "prompt"],
                },
              },
            },
            required: [
              "reply",
              "innerThought",
              "affectionDelta",
              "trustDelta",
              "aweDelta",
              "jealousyDelta",
              "corruptionDelta",
              "followUpChoices",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());

      const validTones = new Set(
        isMale ? ["noble", "charm", "villain"] : ["noble", "charm", "villain", "intimate", "sultry"]
      );
      const followUpChoices = Array.isArray(parsed.followUpChoices)
        ? parsed.followUpChoices.slice(0, 3).map((ch: Record<string, unknown>) => ({
            tone: validTones.has(String(ch.tone)) ? String(ch.tone) : "charm",
            label: String(ch.label ?? "Press the point"),
            prompt: String(ch.prompt ?? "Tell me what you truly think of our path."),
          }))
        : [];

      return res.json({
        reply:
          typeof parsed.reply === "string" && parsed.reply.trim()
            ? parsed.reply.trim()
            : "A quiet pause settles beneath the lantern light.",
        innerThought: typeof parsed.innerThought === "string" ? parsed.innerThought.trim() : "",
        deltas: {
          affection: clampDelta(parsed.affectionDelta, -2, 2),
          trust: clampDelta(parsed.trustDelta, -2, 2),
          awe: clampDelta(parsed.aweDelta, -1, 2),
          jealousy: clampDelta(parsed.jealousyDelta, -2, 2),
          corruption: clampDelta(parsed.corruptionDelta, -2, 2),
        },
        followUpChoices,
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Failed to reach companion.";
      console.error("Companion chat error:", err);
      return res.status(500).json({ error: errorMessage });
    }
  });

  app.post("/api/companion/gathering", async (req, res) => {
    try {
      const { companions, occasion, playerLine, gameState, previousTurns } = req.body ?? {};
      if (!Array.isArray(companions) || companions.length < 2) {
        return res.status(400).json({ error: "At least 2 companions are required for a pavilion gathering." });
      }

      const ai = getAiClient();
      const guestProfiles = companions
        .slice(0, 4)
        .map(
          (c: {
            id: string;
            name: string;
            title: string;
            gender: string;
            romanceStage: string;
            formalRank?: string;
            affection: number;
            jealousy: number;
            likes?: string[];
            dislikes?: string[];
            interRomance?: { partnerId: string; note: string };
            bio: string;
          }) =>
            `- id="${c.id}" | ${c.name} (${c.gender}, ${c.title}, Stage: ${c.romanceStage}${c.formalRank ? `, Harem Rank: ${c.formalRank}` : ""}${gameState?.favoriteCompanionId === c.id ? ", CROWNED FAVORITE CONSORT" : ""}, Warmth: ${c.affection}, Jealousy: ${c.jealousy})
  Likes IDs: ${(c.likes ?? []).join(", ") || "None"} | Dislikes IDs: ${(c.dislikes ?? []).join(", ") || "None"}${
    c.gender === "female" && c.interRomance ? ` | Inner-Court Pillow-Sister Bond: ${c.interRomance.note}` : ""
  }
  Bio: ${c.bio}`
        )
        .join("\n");

      const recentScene = Array.isArray(previousTurns)
        ? previousTurns
            .slice(-3)
            .map((t: { playerLine?: string; beats?: { speakerName: string; text: string }[] }) => {
              const p = t.playerLine ? `Player: "${t.playerLine}"\n` : "";
              const bs = (t.beats ?? []).map((b) => `${b.speakerName}: ${b.text}`).join("\n");
              return `${p}${bs}`;
            })
            .join("\n---\n")
        : "";

      const occasionLabels: Record<string, string> = {
        banquet: "Moonlit Wine Banquet in Cloudpeak's Crimson-Jade Pavilion",
        hotspring: "Steaming Spirit Hot Spring Retreat",
        council: "Midnight War & Scheme Council",
        tryst: "Private Silken Canopy Tryst (romantic kissing, teasing & fade-to-black intimacy, strictly non-explicit)",
      };

      const storyFlagsText =
        Array.isArray(gameState?.storyFlags) && gameState.storyFlags.length > 0
          ? gameState.storyFlags.join(", ")
          : "None yet";

      const systemInstruction = `You are directing a guided multi-character Xianxia scene inside *Sovereign of the Fated Dao* at Cloudpeak Sect.
Protagonist: ${gameState?.protagonistName ?? "Gu Changge"} (${gameState?.originName ?? "Fallen Clan Heir"}), Wearing ${gameState?.costumeName ?? "Cloudpeak Jade Vestments"}, Realm ${gameState?.realmName ?? "Mortal Body"}, Alignment: ${gameState?.alignmentLabel ?? "Uncharted Novice"}.
Crowned Favorite Consort: ${gameState?.favoriteCompanionName ?? "None crowned yet"}.
Reputation: Renown ${gameState?.renown ?? 0} · Dread ${gameState?.dread ?? 0} · Influence ${gameState?.influence ?? 0}
Active Story Flags: ${storyFlagsText}
Occasion: ${occasionLabels[String(occasion)] ?? occasionLabels.banquet}.

Invited Guests Present Together:
${guestProfiles}

Rules:
1. Make the guests feel ALIVE: they must react BOTH to the protagonist's guided choice AND directly to EACH OTHER based on their Likes, Dislikes, Jealousies, Harem Ranks, whether the Crowned Favorite Consort is seated at the table, and pillow-sister alliances!
2. CRITICAL ROMANCE RULE: Female companions are strictly devoted/attracted ONLY to the protagonist—NEVER write romantic sparks between a female companion and a male companion. Male guests act strictly as sworn martial brothers and war tacticians.
3. Do NOT invent off-script world events, random characters, or extreme stat leaps—keep reactions grounded in the occasion, story flags, and guest bonds.
4. Produce 1 beat per invited guest (using exact speakerId & speakerName from the guest list). Keep each beat 1-3 vivid sentences with optional *italicized* action. No emojis.
5. If Occasion is "tryst" or the guided choice initiates curtain intimacy beyond kissing, keep kisses vivid and romantic, then draw the crimson silk curtains with a classy "narratorNote" fading to black (no explicit descriptions).
6. Return a short "narratorNote", "beats" array, per-guest "deltas" array, and 3 guided "followUpChoices" consistent with their relationship stages.`;

      const promptContent = playerLine
        ? `Previous scene:\n${recentScene || "Guests just arrived."}\n\nProtagonist acts/speaks: "${String(playerLine)}"`
        : `The guests have just gathered together for the ${occasionLabels[String(occasion)] ?? "banquet"}. Start the scene with lively chemistry and immediate interplay between them.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: promptContent,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              narratorNote: { type: Type.STRING },
              beats: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    speakerId: { type: Type.STRING },
                    speakerName: { type: Type.STRING },
                    towardName: { type: Type.STRING },
                    text: { type: Type.STRING },
                    innerThought: { type: Type.STRING },
                  },
                  required: ["speakerId", "speakerName", "text", "innerThought"],
                },
              },
              deltas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    companionId: { type: Type.STRING },
                    affectionDelta: { type: Type.INTEGER },
                    trustDelta: { type: Type.INTEGER },
                    aweDelta: { type: Type.INTEGER },
                    jealousyDelta: { type: Type.INTEGER },
                  },
                  required: ["companionId", "affectionDelta", "trustDelta", "aweDelta", "jealousyDelta"],
                },
              },
              followUpChoices: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    tone: { type: Type.STRING },
                    label: { type: Type.STRING },
                    prompt: { type: Type.STRING },
                  },
                  required: ["tone", "label", "prompt"],
                },
              },
            },
            required: ["narratorNote", "beats", "deltas", "followUpChoices"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      const validIds = new Set(companions.map((c: { id: string }) => c.id));
      const validTones = new Set(["noble", "charm", "villain", "intimate"]);

      const beats = Array.isArray(parsed.beats)
        ? parsed.beats
            .filter((b: Record<string, unknown>) => validIds.has(String(b.speakerId)))
            .map((b: Record<string, unknown>, idx: number) => ({
              id: `gbeat_${Date.now()}_${idx}`,
              speakerId: String(b.speakerId),
              speakerName: String(b.speakerName ?? ""),
              towardName: b.towardName ? String(b.towardName) : undefined,
              text: String(b.text ?? ""),
              innerThought: b.innerThought ? String(b.innerThought) : undefined,
            }))
        : [];

      const deltas: Record<string, { affection: number; trust: number; awe: number; jealousy: number }> = {};
      if (Array.isArray(parsed.deltas)) {
        for (const d of parsed.deltas) {
          if (d && validIds.has(String(d.companionId))) {
            deltas[String(d.companionId)] = {
              affection: clampDelta(d.affectionDelta, -3, 8),
              trust: clampDelta(d.trustDelta, -3, 7),
              awe: clampDelta(d.aweDelta, -2, 6),
              jealousy: clampDelta(d.jealousyDelta, -6, 7),
            };
          }
        }
      }

      const followUpChoices = Array.isArray(parsed.followUpChoices)
        ? parsed.followUpChoices.slice(0, 3).map((ch: Record<string, unknown>) => ({
            tone: validTones.has(String(ch.tone)) ? String(ch.tone) : "charm",
            label: String(ch.label ?? "Raise your cup"),
            prompt: String(ch.prompt ?? "Let us toast to tonight's alliance."),
          }))
        : [];

      return res.json({
        narratorNote: String(parsed.narratorNote ?? "Lantern light sways softly across the gathered company."),
        beats,
        deltas,
        followUpChoices,
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Failed to host pavilion gathering.";
      console.error("Gathering error:", err);
      return res.status(500).json({ error: errorMessage });
    }
  });

  app.post("/api/encounter/generate", async (req, res) => {
    try {
      const { realmName, maxQi, alignmentLabel, righteous, demon, day } = req.body ?? {};
      const ai = getAiClient();

      const qiScale = Math.max(50, Number(maxQi) || 50);
      const lowQi = Math.max(15, Math.round(qiScale * 0.25));
      const midQi = Math.max(25, Math.round(qiScale * 0.4));
      const highQi = Math.max(40, Math.round(qiScale * 0.6));

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Generate a dramatic Xianxia Fate Encounter for Day ${day ?? 1}.
Player Realm: ${realmName ?? "Mortal Body"}
Alignment Path: ${alignmentLabel ?? "Uncharted Novice"} (Immortal: ${righteous ?? 0}, Heavenly Demon: ${demon ?? 0}).
Provide a vivid 2-sentence situation and exactly 3 choices:
1) An Immortal/Righteous choice (type: "right", grants righteous 8-14, demon 0, qi ~${lowQi}, stones 15-30, fame 8-14)
2) A Neutral/Pragmatic choice (type: "neutral", grants righteous 2-4, demon 2-4, qi ~${midQi}, stones 10-20, fame 3-6)
3) A Heavenly Demon or Fated Villain scheming choice (type: "demon", grants righteous 0-3, demon 10-16, qi ~${highQi}, stones 30-55, infamy 10-18).
Do not use emojis.`,
        config: {
          systemInstruction:
            "You are a Xianxia fate narrator crafting sect intrigues, ancient ruins, rival 'Chosen Ones', and moral dilemmas.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              text: { type: Type.STRING },
              choices: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    tag: { type: Type.STRING },
                    type: { type: Type.STRING },
                    r: { type: Type.INTEGER },
                    d: { type: Type.INTEGER },
                    qi: { type: Type.INTEGER },
                    stones: { type: Type.INTEGER },
                    fame: { type: Type.INTEGER },
                    infamy: { type: Type.INTEGER },
                    msg: { type: Type.STRING },
                  },
                  required: ["tag", "type", "r", "d", "qi", "stones", "msg"],
                },
              },
            },
            required: ["title", "text", "choices"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      if (!parsed?.title || !Array.isArray(parsed?.choices) || parsed.choices.length < 3) {
        return res.status(502).json({ error: "Malformed encounter returned from Heavenly Dao." });
      }

      const sanitized = {
        title: String(parsed.title),
        text: String(parsed.text),
        choices: parsed.choices.slice(0, 3).map((c: Record<string, unknown>) => ({
          tag: String(c.tag ?? "[Neutral] Act with caution"),
          type: c.type === "right" || c.type === "demon" ? c.type : "neutral",
          r: Math.max(0, Math.min(18, Math.round(Number(c.r) || 0))),
          d: Math.max(0, Math.min(18, Math.round(Number(c.d) || 0))),
          qi: Math.max(5, Math.min(qiScale, Math.round(Number(c.qi) || lowQi))),
          stones: Math.max(0, Math.min(80, Math.round(Number(c.stones) || 10))),
          fame: Math.max(0, Math.min(25, Math.round(Number(c.fame) || 0))),
          infamy: Math.max(0, Math.min(25, Math.round(Number(c.infamy) || 0))),
          msg: String(c.msg ?? "Fate shifts quietly around you."),
        })),
      };

      return res.json(sanitized);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Failed to weave fate encounter.";
      console.error("Encounter generation error:", err);
      return res.status(500).json({ error: errorMessage });
    }
  });

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use(
    "/src/assets",
    express.static(path.resolve(__dirname, "src/assets"), {
      maxAge: "1h",
    })
  );

  let viteInstance: ViteDevServer | null = null;

  if (process.env.NODE_ENV !== "production") {
    app.get("/dev-art-preview", (_req, res) => {
      const groups: Array<{
        name: string;
        wide?: boolean;
        items: Array<{ label: string; src: string; square?: boolean; wide?: boolean }>;
      }> = [
        {
          name: "NEW · Batch 4C Pro — 9 Heavenly Maiden Early Milestones (Fairy Yun Xi, Demoness Chi Lian & Princess Feng Zhi ALL 5/5 Complete!)",
          wide: true,
          items: [
            { label: "Fairy Yun Xi [M1] · The Tea Ceremony Correction", src: "/src/art/gemini/milestones/yunxi_m1.webp", wide: true },
            { label: "Fairy Yun Xi [M2] · A Hundred Years Without a Kiss", src: "/src/art/gemini/milestones/yunxi_m2.webp", wide: true },
            { label: "Fairy Yun Xi [M3] · The Orphans She Raised", src: "/src/art/gemini/milestones/yunxi_m3.webp", wide: true },
            { label: "Demoness Chi Lian [M1] · Whoever Looks Away Pours", src: "/src/art/gemini/milestones/chilian_m1.webp", wide: true },
            { label: "Demoness Chi Lian [M2] · Kneel, Boy (Kiss)", src: "/src/art/gemini/milestones/chilian_m2.webp", wide: true },
            { label: "Demoness Chi Lian [M3] · Everyone in My Line Leaves", src: "/src/art/gemini/milestones/chilian_m3.webp", wide: true },
            { label: "Princess Feng Zhi [M1] · Weiqi at Dusk", src: "/src/art/gemini/milestones/fengzhi_m1.webp", wide: true },
            { label: "Princess Feng Zhi [M2] · The Seal Pressed Twice (Kiss)", src: "/src/art/gemini/milestones/fengzhi_m2.webp", wide: true },
            { label: "Princess Feng Zhi [M3] · Unpinned", src: "/src/art/gemini/milestones/fengzhi_m3.webp", wide: true },
          ],
        },
        {
          name: "NEW · Batch 4A–B Pro — 11 Early Sect Milestones (Bai Ruoxi, Gu Qingcheng & Su Tang ALL 5/5 → 100% of Ch. 1–3 Complete!)",
          wide: true,
          items: [
            { label: "Bai Ruoxi [M1] · Forty-Seven Marks on the Wall", src: "/src/art/gemini/milestones/ruoxi_m1.webp", wide: true },
            { label: "Bai Ruoxi [M2] · The Prize for One Point (Kiss)", src: "/src/art/gemini/milestones/ruoxi_m2.webp", wide: true },
            { label: "Bai Ruoxi [M3] · Bandages", src: "/src/art/gemini/milestones/ruoxi_m3.webp", wide: true },
            { label: "Gu Qingcheng [M1] · An Audit of the Sect", src: "/src/art/gemini/milestones/qingcheng_m1.webp", wide: true },
            { label: "Gu Qingcheng [M2] · Terms of a Kiss", src: "/src/art/gemini/milestones/qingcheng_m2.webp", wide: true },
            { label: "Gu Qingcheng [M3] · A Gift at Sixteen", src: "/src/art/gemini/milestones/qingcheng_m3.webp", wide: true },
            { label: "Su Tang [M1] · Gossip Hour", src: "/src/art/gemini/milestones/sutang_m1.webp", wide: true },
            { label: "Su Tang [M2] · The Secret She Doesn't Sell (Kiss)", src: "/src/art/gemini/milestones/sutang_m2.webp", wide: true },
            { label: "Su Tang [M3] · What the Maid Remembers", src: "/src/art/gemini/milestones/sutang_m3.webp", wide: true },
            { label: "Su Tang [M4] · The Kettle Can Wait (Intimate)", src: "/src/art/gemini/milestones/sutang_m4.webp", wide: true },
            { label: "Su Tang [M5] · Lady of the Teacup Court (Elevation)", src: "/src/art/gemini/milestones/sutang_m5.webp", wide: true },
          ],
        },
        {
          name: "Batch 3 Pro — 11 Core Heroine Milestones (Lin Yue, Ye Wan'er, Su Qingxue & Shen Lian ALL 5/5 Complete!)",
          wide: true,
          items: [
            { label: "Lin Yue [M1] · The Bitterest Tea in Cloudpeak", src: "/src/art/gemini/milestones/linyue_m1.webp", wide: true },
            { label: "Lin Yue [M2] · Rain on the Herb Terrace (Kiss)", src: "/src/art/gemini/milestones/linyue_m2.webp", wide: true },
            { label: "Lin Yue [M3] · Night Watch in the Sickroom", src: "/src/art/gemini/milestones/linyue_m3.webp", wide: true },
            { label: "Ye Wan'er [M1] · Commentary From the Balcony", src: "/src/art/gemini/milestones/waner_m1.webp", wide: true },
            { label: "Ye Wan'er [M2] · A Kiss for the Critic (Kiss)", src: "/src/art/gemini/milestones/waner_m2.webp", wide: true },
            { label: "Ye Wan'er [M3] · Without the Fan", src: "/src/art/gemini/milestones/waner_m3.webp", wide: true },
            { label: "Su Qingxue [M1] · The Inspection Notebook", src: "/src/art/gemini/milestones/qingxue_m1.webp", wide: true },
            { label: "Su Qingxue [M3] · The Girl Under the Well-Lid", src: "/src/art/gemini/milestones/qingxue_m3.webp", wide: true },
            { label: "Shen Lian [M1] · A Thorough Examination", src: "/src/art/gemini/milestones/shenlian_m1.webp", wide: true },
            { label: "Shen Lian [M2] · Taste Test (Kiss)", src: "/src/art/gemini/milestones/shenlian_m2.webp", wide: true },
            { label: "Shen Lian [M3] · How Old Are You, Really?", src: "/src/art/gemini/milestones/shenlian_m3.webp", wide: true },
          ],
        },
        {
          name: "NEW · Batch 2D Pro — Final 7 Heavenly Maiden Climax/Vow CGs (ALL 16/16 Flagship Heroines & Heavenly Maidens M4+M5 Complete!)",
          wide: true,
          items: [
            { label: "Matriarch Chi Yue [M5] · Partner at the Edge of Heaven", src: "/src/art/gemini/milestones/chiyue_m5.webp", wide: true },
            { label: "War-Queen Feng Ling [M4] · The Tiger-Pelt Divan", src: "/src/art/gemini/milestones/fengling_m4.webp", wide: true },
            { label: "War-Queen Feng Ling [M5] · Thirteen Banners, One Oath", src: "/src/art/gemini/milestones/fengling_m5.webp", wide: true },
            { label: "Queen Leng Shuang [M4] · The Hearth in the Ice Palace", src: "/src/art/gemini/milestones/lengshuang_m4.webp", wide: true },
            { label: "Queen Leng Shuang [M5] · Two Thrones, One Winter", src: "/src/art/gemini/milestones/lengshuang_m5.webp", wide: true },
            { label: "Empress Ye Mo [M4] · The Empress Dismisses Her Court", src: "/src/art/gemini/milestones/yemo_m4.webp", wide: true },
            { label: "Empress Ye Mo [M5] · Consort, Both Ways", src: "/src/art/gemini/milestones/yemo_m5.webp", wide: true },
          ],
        },
        {
          name: "Batch 2A–C Pro — 20 Bespoke Core Heroine & Heavenly Maiden Climax/Vow CGs (16:9 Pro)",
          wide: true,
          items: [
            { label: "Lin Yue [M5] · A Thread No Script Can Read", src: "/src/art/gemini/milestones/linyue_m5.webp", wide: true },
            { label: "Ye Wan'er [M5] · The Devotee in Crimson", src: "/src/art/gemini/milestones/waner_m5.webp", wide: true },
            { label: "Su Qingxue [M4] · Sword Set Aside", src: "/src/art/gemini/milestones/qingxue_m4.webp", wide: true },
            { label: "Su Qingxue [M5] · Two Swords, One Path", src: "/src/art/gemini/milestones/qingxue_m5.webp", wide: true },
            { label: "Shen Lian [M4] · Twin Cauldron, After Midnight", src: "/src/art/gemini/milestones/shenlian_m4.webp", wide: true },
            { label: "Shen Lian [M5] · Consort of the Nine Tripods", src: "/src/art/gemini/milestones/shenlian_m5.webp", wide: true },
            { label: "Bai Ruoxi [M4] · Winner Chooses", src: "/src/art/gemini/milestones/ruoxi_m4.webp", wide: true },
            { label: "Bai Ruoxi [M5] · Right Flank", src: "/src/art/gemini/milestones/ruoxi_m5.webp", wide: true },
            { label: "Gu Qingcheng [M4] · Clause Three", src: "/src/art/gemini/milestones/qingcheng_m4.webp", wide: true },
            { label: "Fairy Yun Xi [M4] · The Mist Bath Pavilion", src: "/src/art/gemini/milestones/yunxi_m4.webp", wide: true },
            { label: "Princess Feng Zhi [M4] · Observatory After Midnight", src: "/src/art/gemini/milestones/fengzhi_m4.webp", wide: true },
            { label: "Princess Feng Zhi [M5] · The Shadow Empress", src: "/src/art/gemini/milestones/fengzhi_m5.webp", wide: true },
            { label: "Matron Xuan Ji [M4] · Warm Spring, Late Hour", src: "/src/art/gemini/milestones/xuanji_m4.webp", wide: true },
            { label: "Matron Xuan Ji [M5] · One Scandal, Allowed", src: "/src/art/gemini/milestones/xuanji_m5.webp", wide: true },
            { label: "Demoness Chi Lian [M4] · Crimson Silk, Rising Steam", src: "/src/art/gemini/milestones/chilian_m4.webp", wide: true },
            { label: "Empress Hua Qing [M4] · Crown Off", src: "/src/art/gemini/milestones/huaqing_m4.webp", wide: true },
            { label: "Empress Hua Qing [M5] · Two Thrones, One Gate", src: "/src/art/gemini/milestones/huaqing_m5.webp", wide: true },
            { label: "Saintess Xing Lan [M4] · Unforeseen", src: "/src/art/gemini/milestones/xinglan_m4.webp", wide: true },
            { label: "Saintess Xing Lan [M5] · A Story With Two Authors", src: "/src/art/gemini/milestones/xinglan_m5.webp", wide: true },
            { label: "Matriarch Chi Yue [M4] · Eclipse", src: "/src/art/gemini/milestones/chiyue_m4.webp", wide: true },
          ],
        },
        {
          name: "NEW · Batch 1 Pro — Final 14 Multi-Heroine Joint Scene CGs (ALL 23/23 Shared Nights Complete!)",
          wide: true,
          items: [
            { label: "Two Who Walked Out (Feng Zhi & Gu Qingcheng)", src: "/src/art/gemini/joint/two_who_walked_out.webp", wide: true },
            { label: "Two Furs, One Fire (Ying Xue & Qin Shuang)", src: "/src/art/gemini/joint/two_furs_one_fire.webp", wide: true },
            { label: "First Snow Spar (Bai Ruoxi & Su Qingxue)", src: "/src/art/gemini/joint/first_snow_spar.webp", wide: true },
            { label: "Sparks off the Anvil (Yan Ming & Dugu Xue)", src: "/src/art/gemini/joint/sparks_off_the_anvil.webp", wide: true },
            { label: "Tribute on the Tiger Pelt (War-Queen Feng Ling & Yan Ming)", src: "/src/art/gemini/joint/tribute_on_the_tiger_pelt.webp", wide: true },
            { label: "Nine Masks at the Lantern Festival (Mei Ying & Ye Wan'er)", src: "/src/art/gemini/joint/nine_masks_at_the_lantern_festival.webp", wide: true },
            { label: "Peaches and Old Wine (Matron Xuan Ji & Shen Lian)", src: "/src/art/gemini/joint/peaches_and_old_wine.webp", wide: true },
            { label: "Two Fated Brides (Shen Yi & Su Qingxue)", src: "/src/art/gemini/joint/two_fated_brides.webp", wide: true },
            { label: "The Unwritten Page (Qing Mo & Saintess Xing Lan)", src: "/src/art/gemini/joint/the_unwritten_page.webp", wide: true },
            { label: "The Contract She Bought (Liu Qing & Ming Yue II)", src: "/src/art/gemini/joint/the_contract_she_bought.webp", wide: true },
            { label: "The Veil Lifted (Shu Yao & Mei Ying II)", src: "/src/art/gemini/joint/the_veil_lifted.webp", wide: true },
            { label: "Leaves and Ink (Yao Ling & Xiu Yin II)", src: "/src/art/gemini/joint/leaves_and_ink.webp", wide: true },
            { label: "The Saint Falls on Purpose (Su Qingxue & Ye Wan'er II)", src: "/src/art/gemini/joint/the_saint_falls_on_purpose.webp", wide: true },
            { label: "The Rematch (Qin Shuang & Ying Xue II)", src: "/src/art/gemini/joint/the_rematch.webp", wide: true },
          ],
        },
        {
          name: "NEW · Zone Elites (14/14 Complete! — 512x512 Left-Facing Transparent Cutouts)",
          items: [
            { label: "Z1 · Withered Bamboo Shade", src: "/src/art/gemini/creatures/bamboo_hollows_withered_shade.webp", square: true },
            { label: "Z2 · Moss-Crowned Shrine Lion", src: "/src/art/gemini/creatures/misty_thickets_shrine_lion.webp", square: true },
            { label: "Z3 · Gravecrag Ghoul", src: "/src/art/gemini/creatures/ironback_ravine_gravecrag_ghoul.webp", square: true },
            { label: "Z4 · Crow Mother of the Mire", src: "/src/art/gemini/creatures/lotus_marshes_crow_mother.webp", square: true },
            { label: "Z5 · Old Silt-Coil", src: "/src/art/gemini/creatures/coldiron_caverns_old_silt_coil.webp", square: true },
            { label: "Z6 · Frozen Bannerman", src: "/src/art/gemini/creatures/frostveil_steppe_frozen_bannerman.webp", square: true },
            { label: "Z7 · Blood-Trial Revenant", src: "/src/art/gemini/creatures/ashen_wastes_blood_trial_revenant.webp", square: true },
            { label: "Z8 · Ashwing Matriarch", src: "/src/art/gemini/creatures/wyrm_trench_ashwing_matriarch.webp", square: true },
            { label: "Z9 · Nine-Mirror Vixen", src: "/src/art/gemini/creatures/abyss_underways_nine_mirror_vixen.webp", square: true },
            { label: "Z10 · Tribunal Skyrider", src: "/src/art/gemini/creatures/roc_peaks_tribunal_skyrider.webp", square: true },
            { label: "Z11 · Cloud-Sea Hound Lord", src: "/src/art/gemini/creatures/cloud_sea_hound_lord.webp", square: true },
            { label: "Z12 · Starfall Stardrake", src: "/src/art/gemini/creatures/starfall_ruins_stardrake.webp", square: true },
            { label: "Z13 · Exiled Genius Echo", src: "/src/art/gemini/creatures/relic_ruins_exiled_genius_echo.webp", square: true },
            { label: "Z14 · The Proofreader", src: "/src/art/gemini/creatures/unwritten_edge_proofreader.webp", square: true },
          ],
        },
        {
          name: "NEW · Scrolls & Talismans (17 New → ALL 23/23 Complete!)",
          items: [
            { label: "Gatherer's Ward Talisman", src: "/src/art/gemini/items/scroll/gatherWard.webp", square: true },
            { label: "Dao Insight Scroll", src: "/src/art/gemini/items/scroll/insightScroll.webp", square: true },
            { label: "Quiet-Heart Meditation Scroll", src: "/src/art/gemini/items/scroll/meditationScroll.webp", square: true },
            { label: "Nine-Heavens Thunder Ward", src: "/src/art/gemini/items/scroll/thunderWard.webp", square: true },
            { label: "Phoenix Rebirth Scroll", src: "/src/art/gemini/items/scroll/phoenixScroll.webp", square: true },
            { label: "World-Tree Decree Scroll", src: "/src/art/gemini/items/scroll/worldTreeScroll.webp", square: true },
            { label: "Hunter's Mark Talisman", src: "/src/art/gemini/items/scroll/huntersMark.webp", square: true },
            { label: "Iron-Bell Ward Talisman", src: "/src/art/gemini/items/scroll/ironBellWard.webp", square: true },
            { label: "Bounty Seal Talisman", src: "/src/art/gemini/items/scroll/bountySeal.webp", square: true },
            { label: "Ashen War-Banner Talisman", src: "/src/art/gemini/items/scroll/ashenBanner.webp", square: true },
            { label: "Night-Veil Talisman", src: "/src/art/gemini/items/scroll/nightVeilTalisman.webp", square: true },
            { label: "Thunder-Drum Talisman", src: "/src/art/gemini/items/scroll/thunderDrumTalisman.webp", square: true },
            { label: "Cloud-Sea Incense Talisman", src: "/src/art/gemini/items/scroll/cloudIncense.webp", square: true },
            { label: "Starfall Compass Talisman", src: "/src/art/gemini/items/scroll/starCompass.webp", square: true },
            { label: "Pixiu Fortune Seal", src: "/src/art/gemini/items/scroll/pixiuSeal.webp", square: true },
            { label: "Jianmu Sky-Ladder Talisman", src: "/src/art/gemini/items/scroll/jianmuLadder.webp", square: true },
            { label: "Unwritten Edict Scroll", src: "/src/art/gemini/items/scroll/unwrittenEdict.webp", square: true },
          ],
        },
        {
          name: "NEW · Pills & Elixirs (17 New → 23/25 Complete! Only 2 Left)",
          items: [
            { label: "Dew Qi-Gathering Powder", src: "/src/art/gemini/items/pill/gatheringPill.webp", square: true },
            { label: "Cloudcap Clarity Pill", src: "/src/art/gemini/items/pill/clarityPill.webp", square: true },
            { label: "Thousand-Year Ginseng Pill", src: "/src/art/gemini/items/pill/ginsengPill.webp", square: true },
            { label: "Frost Lotus Marrow Pill", src: "/src/art/gemini/items/pill/frostMarrowPill.webp", square: true },
            { label: "Flame-Lily Core Pill", src: "/src/art/gemini/items/pill/flameCorePill.webp", square: true },
            { label: "Snow-Lotus Foundation Pill", src: "/src/art/gemini/items/pill/foundationPill.webp", square: true },
            { label: "Nether Bloodvine Elixir", src: "/src/art/gemini/items/pill/bloodvineElixir.webp", square: true },
            { label: "Dao Fruit Ascension Pill", src: "/src/art/gemini/items/pill/daoFruitPill.webp", square: true },
            { label: "Clear-Spring Purification Pill", src: "/src/art/gemini/items/pill/purifyPill.webp", square: true },
            { label: "Golden Ginseng Vigor Pill", src: "/src/art/gemini/items/pill/ginsengVigorPill.webp", square: true },
            { label: "Frost-Plum Bastion Pill", src: "/src/art/gemini/items/pill/bastionPill.webp", square: true },
            { label: "Velvet Dreamshade Pill", src: "/src/art/gemini/items/pill/dreamPill.webp", square: true },
            { label: "Thunder-Marrow War Pill", src: "/src/art/gemini/items/pill/thunderWarPill.webp", square: true },
            { label: "Cloud-Ambergris Gathering Pill", src: "/src/art/gemini/items/pill/cloudGatherPill.webp", square: true },
            { label: "Star-Chrysanthemum Clearwater Pill", src: "/src/art/gemini/items/pill/starPurifyPill.webp", square: true },
            { label: "Peach of Immortality Pill", src: "/src/art/gemini/items/pill/pantaoPill.webp", square: true },
            { label: "Chaos Lotus Primordial Pill", src: "/src/art/gemini/items/pill/chaosLotusPill.webp", square: true },
          ],
        },
        {
          name: "Batch 2A — 6 Bespoke Core Milestone Event CGs (16:9 Pro)",
          wide: true,
          items: [
            { label: "Behind the Crimson Canopy (Sovereign & Ye Wan'er)", src: "/src/assets/images/cg_crimson_canopy.webp", wide: true },
            { label: "Cherry-Mist Bridge Kiss (Sovereign & Su Qingxue)", src: "/src/assets/images/cg_moonlit_kiss.webp", wide: true },
            { label: "Bridal Dawn Sanctuary (Sovereign & Lin Yue)", src: "/src/assets/images/cg_bridal_dawn.webp", wide: true },
            { label: "Starlit Dao Vow Terrace (Sovereign & Fairy Yun Xi)", src: "/src/assets/images/cg_dao_partner.webp", wide: true },
            { label: "Imperial Inner Palace (Crowning Gu Qingcheng)", src: "/src/assets/images/cg_imperial_concubine.webp", wide: true },
            { label: "Obsidian Lotus Sanctum (Sovereign & Chi Lian)", src: "/src/assets/images/cg_corrupted_devotee.webp", wide: true },
          ],
        },
        {
          name: "Batch 2A — 9 Bespoke Named Multi-Heroine Shared-Night CGs (16:9 Pro)",
          wide: true,
          items: [
            { label: "Moon on the Railing (Ye Wan'er & Su Qingxue)", src: "/src/assets/images/cg_joint_waner_qingxue.webp", wide: true },
            { label: "The Unsent Songs (Ming Yue & Liu Qing)", src: "/src/assets/images/cg_joint_mingyue_liuqing.webp", wide: true },
            { label: "Foxfire and Cold Hands (Mei Ying & Shu Yao)", src: "/src/assets/images/cg_joint_meiying_shuyao.webp", wide: true },
            { label: "Rain on the Bamboo (Yao Ling & Xiu Yin)", src: "/src/assets/images/cg_joint_yaoling_xiuyin.webp", wide: true },
            { label: "The Kettle for Three (Su Tang & Lin Yue)", src: "/src/assets/images/cg_joint_sutang_linyue.webp", wide: true },
            { label: "The Dual-Qi Lesson (Shen Lian & Yao Ling)", src: "/src/assets/images/cg_joint_shenlian_yaoling.webp", wide: true },
            { label: "The Nightingale in the Steam (Chi Lian & Ming Yue)", src: "/src/assets/images/cg_joint_chilian_mingyue.webp", wide: true },
            { label: "Terms and Conditions (Gu Qingcheng & Ye Wan'er)", src: "/src/assets/images/cg_joint_qingcheng_waner.webp", wide: true },
            { label: "Only Chairs (Matriarch Chi Yue & Empress Ye Mo)", src: "/src/assets/images/cg_joint_chiyue_yemo.webp", wide: true },
          ],
        },
        {
          name: "Ying Xue (5/5 Complete — Tundra Tomb Tracker)",
          items: [
            { label: "[2] Flirty (Wolf Cloak)", src: "/src/assets/images/yingxue_flirty_alt2_test.webp" },
            { label: "[3] Bashful (Mulled Wine)", src: "/src/assets/images/yingxue_bashful_alt3.webp" },
            { label: "[4] Lingerie (Arctic Silk)", src: "/src/assets/images/yingxue_lingerie_alt4.webp" },
          ],
        },
        {
          name: "War-Queen Feng Ling (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[1] Fancy (Molten Wine)", src: "/src/assets/images/fengling_fancy_alt1.webp" },
            { label: "[2] Flirty (Arm-Wrestle)", src: "/src/assets/images/fengling_flirty_alt2.webp" },
            { label: "[3] Bashful (Midnight Ledger)", src: "/src/assets/images/fengling_bashful_alt3.webp" },
            { label: "[4] Lingerie (Crimson Gold)", src: "/src/assets/images/fengling_lingerie_alt4_test.webp" },
          ],
        },
        {
          name: "Queen Leng Shuang (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[1] Fancy (Frost Throne)", src: "/src/assets/images/lengshuang_fancy_alt1.webp" },
            { label: "[2] Flirty (Moonlit Balcony)", src: "/src/assets/images/lengshuang_flirty_alt2.webp" },
            { label: "[3] Bashful (Hearth Blush)", src: "/src/assets/images/lengshuang_bashful_v4.webp" },
            { label: "[4] Lingerie (Sapphire Frost)", src: "/src/assets/images/lengshuang_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Empress Ye Mo (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[1] Fancy (Phoenix Qipao)", src: "/src/assets/images/yemo_fancy_alt1.webp" },
            { label: "[2] Flirty (Velvet Divan)", src: "/src/assets/images/yemo_flirty_alt2.webp" },
            { label: "[3] Bashful (Weiqi Board)", src: "/src/assets/images/yemo_bashful_alt3.webp" },
            { label: "[4] Lingerie (Obsidian Orchid)", src: "/src/assets/images/yemo_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Shen Yi (5/5 Complete — Nine-Heavens Sword Fairy)",
          items: [
            { label: "[1] Fancy (Crane Terrace)", src: "/src/assets/images/shenyi_fancy_alt1.webp" },
            { label: "[2] Flirty (Jade Sword)", src: "/src/assets/images/shenyi_flirty_alt2.webp" },
            { label: "[3] Bashful (Untied Ribbon)", src: "/src/assets/images/shenyi_bashful_alt3.webp" },
            { label: "[4] Lingerie (Pearl & Gold)", src: "/src/assets/images/shenyi_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Qing Mo (5/5 Complete — Upper Court Chronicler)",
          items: [
            { label: "[1] Fancy (Crane Qipao)", src: "/src/assets/images/qingmo_fancy_alt1.webp" },
            { label: "[2] Flirty (Ink-Lotus Wrist)", src: "/src/assets/images/qingmo_flirty_alt2.webp" },
            { label: "[3] Bashful (Archive Blush)", src: "/src/assets/images/qingmo_bashful_alt3.webp" },
            { label: "[4] Lingerie (Charcoal Silk)", src: "/src/assets/images/qingmo_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Fairy Yun Xi (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Mist Terrace)", src: "/src/assets/images/yunxi_flirty_alt2.webp" },
            { label: "[3] Bashful (Spring Veil)", src: "/src/assets/images/yunxi_bashful_alt3.webp" },
            { label: "[4] Lingerie (Blue Lotus)", src: "/src/assets/images/yunxi_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Princess Feng Zhi (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Weiqi Table)", src: "/src/assets/images/fengzhi_flirty_alt2.webp" },
            { label: "[3] Bashful (Moonlit Veranda)", src: "/src/assets/images/fengzhi_bashful_alt3.webp" },
            { label: "[4] Lingerie (Teal-Gold Filigree)", src: "/src/assets/images/fengzhi_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Matron Xuan Ji (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Hot Spring Wine)", src: "/src/assets/images/xuanji_flirty_alt2.webp" },
            { label: "[3] Bashful (Lotus Fan)", src: "/src/assets/images/xuanji_bashful_alt3.webp" },
            { label: "[4] Lingerie (Emerald Bath Twist)", src: "/src/assets/images/xuanji_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Demoness Chi Lian (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Volcanic Lotus)", src: "/src/assets/images/chilian_flirty_alt2.webp" },
            { label: "[3] Bashful (Spring Surprise)", src: "/src/assets/images/chilian_bashful_alt3.webp" },
            { label: "[4] Lingerie (Crimson Velvet)", src: "/src/assets/images/chilian_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Empress Hua Qing (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Cloud Throne)", src: "/src/assets/images/huaqing_flirty_alt2.webp" },
            { label: "[3] Bashful (Uncrowned Balcony)", src: "/src/assets/images/huaqing_bashful_alt3.webp" },
            { label: "[4] Lingerie (Golden Curtains)", src: "/src/assets/images/huaqing_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Saintess Xing Lan (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Star-Chart Balcony)", src: "/src/assets/images/xinglan_flirty_alt2.webp" },
            { label: "[3] Bashful (Scroll Chamber)", src: "/src/assets/images/xinglan_bashful_alt3.webp" },
            { label: "[4] Lingerie (Vanity Mirror)", src: "/src/assets/images/xinglan_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Matriarch Chi Yue (5/5 Complete — Realm Maiden)",
          items: [
            { label: "[2] Flirty (Eclipse Throne)", src: "/src/assets/images/chiyue_flirty_alt2.webp" },
            { label: "[3] Bashful (Blood-Moon Wind)", src: "/src/assets/images/chiyue_bashful_alt3.webp" },
            { label: "[4] Lingerie (Obsidian Daybed)", src: "/src/assets/images/chiyue_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Su Tang (5/5 Complete — Peach-Blossom Attendant)",
          items: [
            { label: "[2] Flirty (Tea Pour)", src: "/src/assets/images/sutang_flirty_alt2.webp" },
            { label: "[3] Bashful (Peach Rail)", src: "/src/assets/images/sutang_bashful_alt3.webp" },
            { label: "[4] Lingerie (Untying Ribbons)", src: "/src/assets/images/sutang_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Ming Yue (5/5 Complete — Star-Silk Songstress)",
          items: [
            { label: "[2] Flirty (Lakeside Rail)", src: "/src/assets/images/mingyue_flirty_alt2.webp" },
            { label: "[3] Bashful (Rooftop Pipa)", src: "/src/assets/images/mingyue_bashful_alt3.webp" },
            { label: "[4] Lingerie (Moon Window)", src: "/src/assets/images/mingyue_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Hua Qian (5/5 Complete — Moonshadow Assassin)",
          items: [
            { label: "[2] Flirty (Rooftop Dagger)", src: "/src/assets/images/huaqian_flirty_alt2.webp" },
            { label: "[3] Bashful (Unmasked Corridor)", src: "/src/assets/images/huaqian_bashful_alt3.webp" },
            { label: "[4] Lingerie (Shadow Chamber)", src: "/src/assets/images/huaqian_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Zhao Linyu (5/5 Complete — Golden Vault Heiress)",
          items: [
            { label: "[2] Flirty (Vault Desk Coin)", src: "/src/assets/images/zhaolinyu_flirty_alt2.webp" },
            { label: "[3] Bashful (Ledger Room)", src: "/src/assets/images/zhaolinyu_bashful_alt3.webp" },
            { label: "[4] Lingerie (Vault Key Cushions)", src: "/src/assets/images/zhaolinyu_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Liu Qing (5/5 Complete — Silk-Lantern Courtesan)",
          items: [
            { label: "[2] Flirty (Beaded Curtains)", src: "/src/assets/images/liuqing_flirty_alt2.webp" },
            { label: "[3] Bashful (Perfume Vanity)", src: "/src/assets/images/liuqing_bashful_alt3.webp" },
            { label: "[4] Lingerie (Garter Footstool)", src: "/src/assets/images/liuqing_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Yao Ling (5/5 Complete — Spirit-Herb Fairy)",
          items: [
            { label: "[2] Flirty (Lotus Salve)", src: "/src/assets/images/yaoling_flirty_alt2.webp" },
            { label: "[3] Bashful (Bamboo Basket)", src: "/src/assets/images/yaoling_bashful_alt3.webp" },
            { label: "[4] Lingerie (Emerald Spring)", src: "/src/assets/images/yaoling_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Xiu Yin (5/5 Complete — Bamboo Flute Mystic)",
          items: [
            { label: "[2] Flirty (Rain Runes)", src: "/src/assets/images/xiuyin_flirty_alt2.webp" },
            { label: "[3] Bashful (Scroll Desk)", src: "/src/assets/images/xiuyin_bashful_alt3.webp" },
            { label: "[4] Lingerie (Bamboo Window)", src: "/src/assets/images/xiuyin_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Qin Shuang (5/5 Complete — Thunderblade Maiden)",
          items: [
            { label: "[2] Flirty (Arena Chair)", src: "/src/assets/images/qinshuang_flirty_alt2.webp" },
            { label: "[3] Bashful (Spicy Skewers)", src: "/src/assets/images/qinshuang_bashful_alt3.webp" },
            { label: "[4] Lingerie (Storm Dojo)", src: "/src/assets/images/qinshuang_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Dugu Xue (5/5 Complete — Ashen Blood-Sword)",
          items: [
            { label: "[2] Flirty (Tavern Liquor)", src: "/src/assets/images/duguxue_flirty_alt2.webp" },
            { label: "[3] Bashful (Wiping Blade)", src: "/src/assets/images/duguxue_bashful_alt3.webp" },
            { label: "[4] Lingerie (Hearth Brazier)", src: "/src/assets/images/duguxue_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Yan Ming (5/5 Complete — Crimson Forge Mistress)",
          items: [
            { label: "[2] Flirty (Forge Ale)", src: "/src/assets/images/yanming_flirty_alt2.webp" },
            { label: "[3] Bashful (Twilight Bench)", src: "/src/assets/images/yanming_bashful_alt3.webp" },
            { label: "[4] Lingerie (Phoenix Hearth)", src: "/src/assets/images/yanming_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Mei Ying (5/5 Complete — Nine-Tails Illusionist)",
          items: [
            { label: "[2] Flirty (Velvet Pillows)", src: "/src/assets/images/meiying_flirty_alt2.webp" },
            { label: "[3] Bashful (Hugging Tail)", src: "/src/assets/images/meiying_bashful_alt3.webp" },
            { label: "[4] Lingerie (Fox-Fire Silk)", src: "/src/assets/images/meiying_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Shu Yao (5/5 Complete — Twilight Ghost-Cloak)",
          items: [
            { label: "[2] Flirty (Silver Bell Veil)", src: "/src/assets/images/shuyao_flirty_alt2.webp" },
            { label: "[3] Bashful (Lantern Bench)", src: "/src/assets/images/shuyao_bashful_alt3.webp" },
            { label: "[4] Lingerie (Ghost Bridal Veil)", src: "/src/assets/images/shuyao_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Original 6 Flagship Heroines — [4] Lingerie Upgrades (ALL 31/31 Women 5/5!)",
          items: [
            { label: "Lin Yue [4] (Lotus Basin)", src: "/src/assets/images/linyue_lingerie_alt4.webp" },
            { label: "Ye Wan'er [4] (Phoenix Pillows)", src: "/src/assets/images/waner_lingerie_alt4.webp" },
            { label: "Su Qingxue [4] (Moonlit Curtains)", src: "/src/assets/images/qingxue_lingerie_alt4.webp" },
            { label: "Shen Lian [4] (Alchemy Settee)", src: "/src/assets/images/shenlian_lingerie_alt4.webp" },
            { label: "Bai Ruoxi [4] (Martial Cot)", src: "/src/assets/images/ruoxi_lingerie_alt4.webp" },
            { label: "Gu Qingcheng [4] (Phoenix Doorway)", src: "/src/assets/images/qingcheng_lingerie_alt4.webp" },
          ],
        },
        {
          name: "Heavenly Maidens — [5] Domain Sovereign Portraits (10/10 Pro Complete)",
          items: [
            { label: "Fairy Yun Xi [5] (Cloud-Sea Halo)", src: "/src/assets/images/yunxi_sovereign_alt5.webp" },
            { label: "Imperial Princess Feng Zhi [5] (Golden Phoenix)", src: "/src/assets/images/fengzhi_sovereign_alt5.webp" },
            { label: "Matron Xuan Ji [5] (Emerald Starlight)", src: "/src/assets/images/xuanji_sovereign_alt5.webp" },
            { label: "Demoness Chi Lian [5] (Crimson Lotus)", src: "/src/assets/images/chilian_sovereign_alt5.webp" },
            { label: "Emperor's Consort Hua Qing [5] (Celestial Jade)", src: "/src/assets/images/huaqing_sovereign_alt5.webp" },
            { label: "Star Oracle Xing Lan [5] (Constellation Loom)", src: "/src/assets/images/xinglan_sovereign_alt5.webp" },
            { label: "Matriarch Chi Yue [5] (Crimson Eclipse)", src: "/src/assets/images/chiyue_sovereign_alt5.webp" },
            { label: "War-Queen Feng Ling [5] (Ashen Banner)", src: "/src/assets/images/fengling_sovereign_alt5.webp" },
            { label: "Snow Queen Leng Shuang [5] (Shattered Star Ice)", src: "/src/assets/images/lengshuang_sovereign_alt5.webp" },
            { label: "Empress Ye Mo [5] (Velvet Abyss Throne)", src: "/src/assets/images/yemo_sovereign_alt5.webp" },
          ],
        },
        {
          name: "Sect Buildings — Final 8 Plates (33/33 Complete!)",
          wide: true,
          items: [
            { label: "Scripture Archive (Restored)", src: "/src/assets/images/bldg_archive_restored.webp", wide: true },
            { label: "Scripture Archive (Grand)", src: "/src/assets/images/bldg_archive_grand.webp", wide: true },
            { label: "Martial Arena (Ruins)", src: "/src/assets/images/bldg_arena_ruins.webp", wide: true },
            { label: "Inner Pavilion (Ruins)", src: "/src/assets/images/bldg_pavilion_ruins.webp", wide: true },
            { label: "Shadow Pavilion (Ruins)", src: "/src/assets/images/bldg_shadow_ruins.webp", wide: true },
            { label: "Shadow Pavilion (Grand)", src: "/src/assets/images/bldg_shadow_grand.webp", wide: true },
            { label: "Talisman Pavilion (Restored)", src: "/src/assets/images/bldg_talisman_restored.webp", wide: true },
            { label: "Talisman Pavilion (Grand)", src: "/src/assets/images/bldg_talisman_grand.webp", wide: true },
          ],
        },
        {
          name: "Male Companions — All 20 Alternates (10/10 Men at 3/3 — 41/41 Total Roster Complete!)",
          items: [
            { label: "Lu Chen [1] Pavilion", src: "/src/assets/images/luchen_pavilion_alt1.webp" },
            { label: "Lu Chen [2] Martial", src: "/src/assets/images/luchen_martial_alt2.webp" },
            { label: "Han Feng [1] Pavilion", src: "/src/assets/images/hanfeng_pavilion_alt1.webp" },
            { label: "Han Feng [2] Martial", src: "/src/assets/images/hanfeng_martial_alt2.webp" },
            { label: "Xie Wuyou [1] Pavilion", src: "/src/assets/images/xiewuyou_pavilion_alt1.webp" },
            { label: "Xie Wuyou [2] Martial", src: "/src/assets/images/xiewuyou_martial_alt2.webp" },
            { label: "Bai Zhan [1] Pavilion", src: "/src/assets/images/baizhan_pavilion_alt1.webp" },
            { label: "Bai Zhan [2] Martial", src: "/src/assets/images/baizhan_martial_alt2.webp" },
            { label: "Gu Wen [1] Pavilion", src: "/src/assets/images/guwen_pavilion_alt1.webp" },
            { label: "Gu Wen [2] Martial", src: "/src/assets/images/guwen_martial_alt2.webp" },
            { label: "Yan Feiyan [1] Pavilion", src: "/src/assets/images/yanfeiyan_pavilion_alt1.webp" },
            { label: "Yan Feiyan [2] Martial", src: "/src/assets/images/yanfeiyan_martial_alt2.webp" },
            { label: "Tie Shan [1] Pavilion", src: "/src/assets/images/tieshan_pavilion_alt1.webp" },
            { label: "Tie Shan [2] Martial", src: "/src/assets/images/tieshan_martial_alt2.webp" },
            { label: "Yan Luo [1] Pavilion", src: "/src/assets/images/yanluo_pavilion_alt1.webp" },
            { label: "Yan Luo [2] Martial", src: "/src/assets/images/yanluo_martial_alt2.webp" },
            { label: "Ling Xiao [1] Pavilion", src: "/src/assets/images/lingxiao_pavilion_alt1.webp" },
            { label: "Ling Xiao [2] Martial", src: "/src/assets/images/lingxiao_martial_alt2.webp" },
            { label: "Mo Qing [1] Pavilion (Blindfolded)", src: "/src/assets/images/moqing_pavilion_alt1.webp" },
            { label: "Mo Qing [2] Martial (Blindfolded)", src: "/src/assets/images/moqing_martial_alt2.webp" },
          ],
        },
        {
          name: "Zone Guardian Boss Cutouts (14/14 Zones Complete! — 512x512 Transparent)",
          items: [
            { label: "Z1 · Ironclaw Mist Fox", src: "/src/art/gemini/creatures/bamboo_hollows_ironclaw_fox.webp", square: true },
            { label: "Z2 · Antler-King of the Thousand Fogs", src: "/src/art/gemini/creatures/misty_thickets_antler_king.webp", square: true },
            { label: "Z3 · Ironback Mountain-Splitter", src: "/src/art/gemini/creatures/ironback_ravine_mountain_splitter.webp", square: true },
            { label: "Z4 · Nine-Petal Blood Lotus", src: "/src/art/gemini/creatures/lotus_marshes_nine_petal_lotus.webp", square: true },
            { label: "Z5 · Frost-Armored Stone Golem", src: "/src/art/gemini/creatures/coldiron_caverns_frost_golem.webp", square: true },
            { label: "Z6 · White Calamity", src: "/src/art/gemini/creatures/frostveil_steppe_white_calamity.webp", square: true },
            { label: "Z7 · The Unburied Marshal", src: "/src/art/gemini/creatures/ashen_wastes_unburied_marshal.webp", square: true },
            { label: "Z8 · Huoluan, Trench Sovereign", src: "/src/art/gemini/creatures/wyrm_trench_huoluan.webp", square: true },
            { label: "Z9 · Yinsi, the Underweaver", src: "/src/art/gemini/creatures/abyss_underways_yinsi.webp", square: true },
            { label: "Z10 · Kunlei, Storm-Roc Ancestor", src: "/src/art/gemini/creatures/roc_peaks_kunlei.webp", square: true },
            { label: "Z11 · Taixu, Cloud-Sea Whale", src: "/src/art/gemini/creatures/cloud_sea_taixu.webp", square: true },
            { label: "Z12 · The Mandate Orrery", src: "/src/art/gemini/creatures/starfall_ruins_mandate_orrery.webp", square: true },
            { label: "Z13 · The Three-Crowned Revenant", src: "/src/art/gemini/creatures/relic_ruins_three_crowned_revenant.webp", square: true },
            { label: "Z14 · The Last Correction", src: "/src/art/gemini/creatures/unwritten_edge_last_correction.webp", square: true },
          ],
        },
        {
          name: "Legendary Guardian Drop Artifacts (14/14 Complete!)",
          items: [
            { label: "Ink-Thief's Fang", src: "/src/art/gemini/gear/recipe/legendary_bamboo_hollows.webp", square: true },
            { label: "Crown of the Thousand Fogs", src: "/src/art/gemini/gear/recipe/legendary_misty_thickets.webp", square: true },
            { label: "Hauberk of the Last Rider", src: "/src/art/gemini/gear/recipe/legendary_ironback_ravine.webp", square: true },
            { label: "Ninth-Petal Brush", src: "/src/art/gemini/gear/recipe/legendary_lotus_marshes.webp", square: true },
            { label: "Heart of the Forgotten Order", src: "/src/art/gemini/gear/recipe/legendary_coldiron_caverns.webp", square: true },
            { label: "Mantle of the White Calamity", src: "/src/art/gemini/gear/recipe/legendary_frostveil_steppe.webp", square: true },
            { label: "Ten-Thousand-Grave Sabre", src: "/src/art/gemini/gear/recipe/legendary_ashen_wastes.webp", square: true },
            { label: "Huoluan's Molten Fang", src: "/src/art/gemini/gear/recipe/legendary_wyrm_trench.webp", square: true },
            { label: "The Underweaver's Fate-Veil", src: "/src/art/gemini/gear/recipe/legendary_abyss_underways.webp", square: true },
            { label: "Ninth-Thunder Pinion", src: "/src/art/gemini/gear/recipe/legendary_roc_peaks.webp", square: true },
            { label: "Taixu's Pearl-Hide Robe", src: "/src/art/gemini/gear/recipe/legendary_cloud_sea.webp", square: true },
            { label: "The Orrery's Last Star", src: "/src/art/gemini/gear/recipe/legendary_starfall_ruins.webp", square: true },
            { label: "Crown of the Three Monarchs", src: "/src/art/gemini/gear/recipe/legendary_relic_ruins.webp", square: true },
            { label: "Nib of the Correcting Pen", src: "/src/art/gemini/gear/recipe/legendary_unwritten_edge.webp", square: true },
          ],
        },
        {
          name: "Spirit Pets (13/13 Complete!)",
          items: [
            { label: "Lotus Toad", src: "/src/art/gemini/items/pet/pet_meditation.webp", square: true },
            { label: "Iron Mantis", src: "/src/art/gemini/items/pet/pet_tempering.webp", square: true },
            { label: "Incense Fox", src: "/src/art/gemini/items/pet/pet_rites.webp", square: true },
            { label: "Ore Pangolin", src: "/src/art/gemini/items/pet/pet_mining.webp", square: true },
            { label: "Bamboo Panda Cub", src: "/src/art/gemini/items/pet/pet_logging.webp", square: true },
            { label: "Ginseng Sprite", src: "/src/art/gemini/items/pet/pet_foraging.webp", square: true },
            { label: "Pearl Otter", src: "/src/art/gemini/items/pet/pet_fishing.webp", square: true },
            { label: "Thunder Falcon", src: "/src/art/gemini/items/pet/pet_hunting.webp", square: true },
            { label: "Jade Rabbit", src: "/src/art/gemini/items/pet/pet_farming.webp", square: true },
            { label: "Cauldron Salamander", src: "/src/art/gemini/items/pet/pet_alchemy.webp", square: true },
            { label: "Anvil Tortoise", src: "/src/art/gemini/items/pet/pet_forging.webp", square: true },
            { label: "Ink Carp", src: "/src/art/gemini/items/pet/pet_scribing.webp", square: true },
            { label: "Dumpling Piglet", src: "/src/art/gemini/items/pet/pet_cooking.webp", square: true },
          ],
        },
        {
          name: "Spirit Crops & Herbs (13 New → 16/16 Crops & Seeds Complete!)",
          items: [
            { label: "Golden Dragon Ginseng", src: "/src/art/gemini/items/crop/ginseng.webp", square: true },
            { label: "Moonlight Dewflower", src: "/src/art/gemini/items/crop/dewflower.webp", square: true },
            { label: "Phoenix Flameberry", src: "/src/art/gemini/items/crop/flameberry.webp", square: true },
            { label: "Golden Spirit Millet", src: "/src/art/gemini/items/crop/goldmillet.webp", square: true },
            { label: "Frostveil Ice Plum", src: "/src/art/gemini/items/crop/frostplum.webp", square: true },
            { label: "Ash-Ember Pepper", src: "/src/art/gemini/items/crop/ashpepper.webp", square: true },
            { label: "Wyrm-Scale Dragonfruit", src: "/src/art/gemini/items/crop/wyrmfruit.webp", square: true },
            { label: "Velvet Night Lotus", src: "/src/art/gemini/items/crop/nightlotus.webp", square: true },
            { label: "Thunder-Shoot Bamboo", src: "/src/art/gemini/items/crop/thundershoot.webp", square: true },
            { label: "Cloud-Sea Jade Rice", src: "/src/art/gemini/items/crop/cloudrice.webp", square: true },
            { label: "Starfall Chrysanthemum", src: "/src/art/gemini/items/crop/chrysanthemum.webp", square: true },
            { label: "Peach of Immortality", src: "/src/art/gemini/items/crop/pantao.webp", square: true },
            { label: "Chaos Green Lotus", src: "/src/art/gemini/items/crop/chaoslotus.webp", square: true },
          ],
        },
        {
          name: "Equipment Slot Icons (8 New → All 11/11 Slots Covered!)",
          items: [
            { label: "Off-Hand (Bagua Mirror)", src: "/src/art/gemini/gear/slot/offhand.webp", square: true },
            { label: "Crown / Head", src: "/src/art/gemini/gear/slot/head.webp", square: true },
            { label: "Mantle / Cape", src: "/src/art/gemini/gear/slot/cape.webp", square: true },
            { label: "Bracers / Hands", src: "/src/art/gemini/gear/slot/hands.webp", square: true },
            { label: "Sash / Belt", src: "/src/art/gemini/gear/slot/belt.webp", square: true },
            { label: "Greaves / Legs", src: "/src/art/gemini/gear/slot/legs.webp", square: true },
            { label: "Boots / Feet", src: "/src/art/gemini/gear/slot/feet.webp", square: true },
            { label: "Spatial Ring", src: "/src/art/gemini/gear/slot/ring.webp", square: true },
          ],
        },
      ];

      const sectionsHtml = groups
        .map(
          (g) => `<section class="group">
            <h2>${g.name}</h2>
            <div class="grid${g.wide ? " wide-grid" : ""}">
              ${g.items
                .map(
                  (it) => `<div class="card">
                    <div class="label">${it.label}</div>
                    <div class="img-wrap${it.square ? " square" : it.wide ? " wide" : ""}">
                      <img src="${it.src}" alt="${it.label}" onclick="openLb(this.src)" />
                    </div>
                  </div>`
                )
                .join("")}
            </div>
          </section>`
        )
        .join("");

      res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sovereign of the Fated Dao — Bespoke Art Gallery</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 28px 20px 64px; font-family: ui-sans-serif, system-ui, sans-serif; background: #0d0b14; color: #f3ede2; }
    header, .group { max-width: 1280px; margin: 0 auto 32px; }
    header { border-bottom: 1px solid #2b233c; padding-bottom: 16px; }
    h1 { margin: 0 0 6px; font-size: 22px; color: #f5d08a; }
    h2 { margin: 0 0 12px; font-size: 17px; color: #e9d8b5; border-left: 3px solid #d4a448; padding-left: 10px; }
    p { margin: 0; color: #b7acc8; font-size: 14px; line-height: 1.5; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 14px; }
    .grid.wide-grid { grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); }
    .card { background: #171222; border: 1px solid #302646; border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
    .label { font-size: 12px; font-weight: 600; color: #f5d08a; }
    .img-wrap { border-radius: 8px; overflow: hidden; border: 1px solid #2f2544; background: #09070e; aspect-ratio: 3 / 4; }
    .img-wrap.wide { aspect-ratio: 16 / 9; }
    .img-wrap.square {
      aspect-ratio: 1 / 1;
      background-image: linear-gradient(45deg, #1b1826 25%, transparent 25%), linear-gradient(-45deg, #1b1826 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1b1826 75%), linear-gradient(-45deg, transparent 75%, #1b1826 75%);
      background-size: 24px 24px;
      background-position: 0 0, 0 12px, 12px -12px, -12px 0;
      padding: 12px;
    }
    .img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; cursor: zoom-in; }
    .img-wrap.square img { object-fit: contain; }
    .lightbox { position: fixed; inset: 0; background: rgba(7,5,12,0.92); display: none; align-items: center; justify-content: center; padding: 24px; z-index: 50; }
    .lightbox.open { display: flex; }
    .lightbox img { max-width: 95vw; max-height: 92vh; object-fit: contain; border-radius: 10px; }
  </style>
</head>
<body>
  <header>
    <h1>Sovereign of the Fated Dao — Bespoke Guofeng Art Gallery</h1>
    <p>ALL 41/41 Companions complete (31 Women at 5/5 + 10 Heavenly Maidens at 6/6 Sovereign + 10 Men at 3/3), ALL 23/23 Multi-Heroine Joint Scene CGs + 64 Solo Milestone CGs (100% of all 16 Flagship &amp; Heavenly Maiden M4/M5 climaxes + ALL 7 Ch. 1–3 Heroines &amp; first 3 Heavenly Maidens at 5/5!), 33/33 Sect Buildings, 14/14 Zone Guardians, 14/14 Zone Elites, 23/23 Scrolls &amp; Talismans, 23/25 Pills &amp; Elixirs, 14/14 Legendary Drops, 13/13 Spirit Pets, 16/16 Crops &amp; Seeds, and 11/11 Gear Slots live in-game. Click any artwork to view full size.</p>
  </header>
  ${sectionsHtml}
  <div id="lb" class="lightbox" onclick="this.classList.remove('open')">
    <img id="lb-img" src="" alt="Full preview" />
  </div>
  <script>
    function openLb(src) {
      document.getElementById("lb-img").src = src;
      document.getElementById("lb").classList.add("open");
    }
  </script>
</body>
</html>`);
    });

    app.post("/api/dev/art-gen", async (req, res) => {
      try {
        const {
          model = "gemini-nano-banana-2.1",
          aspectRatio = "1:1",
          imageSize = "1K",
          prompt,
          refPaths = [],
          outPath,
          stripWhiteBg = false,
          skipIfExists = false,
        } = req.body ?? {};

        if (typeof prompt !== "string" || !prompt.trim()) {
          return res.status(400).json({ error: "prompt is required" });
        }
        if (typeof outPath !== "string" || !outPath.trim()) {
          return res.status(400).json({ error: "outPath is required" });
        }

        const resolvedOut = path.resolve(__dirname, outPath);
        const allowedRoots = [
          path.resolve(__dirname, "src/assets/images"),
          path.resolve(__dirname, "src/art/gemini"),
        ];
        if (!allowedRoots.some((root) => resolvedOut.startsWith(root + path.sep))) {
          return res.status(403).json({ error: "outPath must be under src/assets/images or src/art/gemini" });
        }

        if (skipIfExists) {
          try {
            const st = await fs.stat(resolvedOut);
            if (st.size > 0) {
              return res.json({ ok: true, skipped: true, outPath });
            }
          } catch {
            // file doesn't exist yet
          }
        }

        const mimeOf = (p: string): string => {
          const ext = path.extname(p).toLowerCase();
          if (ext === ".webp") return "image/webp";
          if (ext === ".png") return "image/png";
          return "image/jpeg";
        };

        const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> = [];
        if (Array.isArray(refPaths)) {
          for (const rp of refPaths) {
            if (typeof rp !== "string") continue;
            const resolvedRef = path.resolve(__dirname, rp);
            if (!resolvedRef.startsWith(__dirname + path.sep)) continue;
            const buf = await fs.readFile(resolvedRef);
            parts.push({
              inlineData: {
                data: buf.toString("base64"),
                mimeType: mimeOf(resolvedRef),
              },
            });
          }
        }
        parts.push({ text: prompt.trim() });

        const ai = getAiClient();
        const response = await ai.models.generateContent({
          model: String(model),
          contents: { parts },
          config: {
            imageConfig: {
              aspectRatio: String(aspectRatio),
              imageSize: String(imageSize),
            },
          },
        });

        let rawImgBuf: Buffer | null = null;
        let modelNote = "";
        for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData?.data && !rawImgBuf) {
            rawImgBuf = Buffer.from(part.inlineData.data, "base64");
          } else if (part.text) {
            modelNote += part.text;
          }
        }

        if (!rawImgBuf) {
          return res.status(502).json({
            error: "Model returned no image data",
            modelNote: modelNote.trim() || undefined,
          });
        }

        let finalBuf: Buffer;
        if (stripWhiteBg) {
          // Edge-connected flood-fill background removal so internal white fur/mist stays intact
          const { data, info } = await sharp(rawImgBuf)
            .ensureAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });
          const w = info.width;
          const h = info.height;
          const visited = new Uint8Array(w * h);
          const queue = new Int32Array(w * h);
          let head = 0;
          let tail = 0;

          const isBgWhite = (idx: number) => {
            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);
            return minC >= 232 && maxC - minC <= 22;
          };

          const enqueue = (x: number, y: number) => {
            if (x < 0 || x >= w || y < 0 || y >= h) return;
            const idx = y * w + x;
            if (visited[idx]) return;
            if (isBgWhite(idx)) {
              visited[idx] = 1;
              queue[tail++] = idx;
            }
          };

          for (let x = 0; x < w; x++) {
            enqueue(x, 0);
            enqueue(x, h - 1);
          }
          for (let y = 1; y < h - 1; y++) {
            enqueue(0, y);
            enqueue(w - 1, y);
          }

          while (head < tail) {
            const cur = queue[head++];
            data[cur * 4 + 3] = 0;
            const cx = cur % w;
            const cy = (cur - cx) / w;
            enqueue(cx + 1, cy);
            enqueue(cx - 1, cy);
            enqueue(cx, cy + 1);
            enqueue(cx, cy - 1);
          }

          // Soften 1px fringe pixels directly adjacent to removed background
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const idx = y * w + x;
              if (visited[idx]) continue;
              const p = idx * 4;
              const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
              if (lum > 215) {
                const touchesBg =
                  visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
                if (touchesBg) {
                  data[p + 3] = Math.round(data[p + 3] * Math.max(0.15, (255 - lum) / 40));
                }
              }
            }
          }

          finalBuf = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
            .trim({ threshold: 10 })
            .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .webp({ quality: 90, alphaQuality: 95 })
            .toBuffer();
        } else {
          const ext = path.extname(resolvedOut).toLowerCase();
          if (ext === ".webp") {
            finalBuf = await sharp(rawImgBuf).webp({ quality: 90 }).toBuffer();
          } else if (ext === ".jpg" || ext === ".jpeg") {
            finalBuf = await sharp(rawImgBuf).jpeg({ quality: 92 }).toBuffer();
          } else {
            finalBuf = await sharp(rawImgBuf).png().toBuffer();
          }
        }

        await fs.mkdir(path.dirname(resolvedOut), { recursive: true });
        await fs.writeFile(resolvedOut, finalBuf);

        return res.json({
          ok: true,
          outPath,
          bytes: finalBuf.length,
          usageMetadata: response.usageMetadata ?? null,
          modelNote: modelNote.trim() || undefined,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to generate art.";
        console.error("Dev art-gen error:", err);
        return res.status(500).json({ error: msg });
      }
    });

    const vitePromise = createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    }).then((vite) => {
      viteInstance = vite;
      return vite;
    });
    vitePromise.catch((err) => {
      console.error("Vite dev server initialization error:", err);
    });
    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          // Service worker updates must never be held back by an HTTP/proxy cache.
          if (path.basename(filePath) === "sw.js") {
            res.setHeader("Cache-Control", "no-cache");
          }
        },
      })
    );
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const httpServer = http.createServer(app);
  let listenAttempts = 0;
  const maxListenAttempts = 10;

  httpServer.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE" && listenAttempts < maxListenAttempts) {
      listenAttempts += 1;
      console.warn(`Port ${PORT} busy during restart, retrying (${listenAttempts}/${maxListenAttempts})...`);
      setTimeout(() => {
        httpServer.listen(PORT, "0.0.0.0");
      }, 300);
      return;
    }
    console.error("Server listen error:", err);
    process.exit(1);
  });

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Sovereign of the Fated Dao running on http://0.0.0.0:${PORT}`);
  });

  let shuttingDown = false;
  const shutdown = async (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    const forceTimer = setTimeout(() => process.exit(0), 1000);
    forceTimer.unref();
    try {
      if (viteInstance) {
        await viteInstance.close();
      }
      httpServer.closeAllConnections?.();
      httpServer.close(() => {
        process.exit(0);
      });
    } catch (err) {
      console.error(`Error during ${signal} shutdown:`, err);
      process.exit(1);
    }
  };

  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
}

startServer().catch((err) => {
  console.error("Fatal server startup error:", err);
  process.exit(1);
});
