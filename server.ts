import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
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
- Dialogue Tone Selected by Player: ${tone ?? "charm"}
- Relationship Stats with Player:
  Stage: ${companion.romanceStage ?? "Acquaintance"}${companion.formalRank ? ` · Crowned Harem Rank: ${companion.formalRank}` : ""}${isFavorite ? " · CROWNED FAVORITE CONSORT OF THE INNER COURT" : ""}
  ${!isMale && favoriteCompanionName && !isFavorite ? `Current Crowned Favorite Consort: ${favoriteCompanionName} (you may feel pride, sisterly alliance, or competitive envy toward her)` : ""}
  ${isMale ? "Brotherhood Warmth" : "Affection"}: ${companion.affection}/100 | Trust: ${companion.trust}/100 | Awe: ${companion.awe}/100
  ${isMale ? "" : `Jealousy: ${companion.jealousy}/100 | `}Corruption/Devotion (-100 Pure to +100 Corrupted): ${companion.corruption ?? 0}
- Inter-Character Dynamics: ${bondContext}
- Other Notable Sect Companions: ${haremContext}
- Recent Dao Chronicle events:
- ${recentLogs}${guidedInstruction}

Instructions:
1. Stay completely in character inside a mature, atmospheric Xianxia intrigue & harem romance story set in Cloudpeak Sect and the Nine Provinces.
2. ${
        isMale
          ? "You are a male sworn brother / general / tactician. Engage with sharp brotherhood banter, martial loyalty, scheming, or rivalry—NEVER express romantic interest in the protagonist or in any female companions."
          : "CRITICAL RULE: As a female companion, you are ONLY romanceable by the protagonist. You NEVER hold romantic feelings, crushes, or flirtation toward any other male character. Respond with rich 3-dimensional personality to romance, teasing, harem rivalries, concubine politics, whether you are his Crowned Favorite Consort, or his Fated Villain aura. Keep intimate moments classy and sensual—passionate kisses and teasing are welcome, and anything beyond kissing fades to black behind crimson silk curtains (never explicit pornography)."
      }
3. Keep your spoken reply vivid and sharp (2 to 4 sentences). Brief action beats in *italics* are welcome. No emojis.
4. Provide a 1-sentence unspoken "innerThought".
5. Score subtle relationship shifts only within tight guardrails: affectionDelta (-2..+6), trustDelta (-2..+6), aweDelta (-2..+5), jealousyDelta (-4..+5), corruptionDelta (-4..+5).`;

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

      const validTones = new Set(["noble", "charm", "villain", "intimate"]);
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
          affection: clampDelta(parsed.affectionDelta, -4, 7),
          trust: clampDelta(parsed.trustDelta, -4, 7),
          awe: clampDelta(parsed.aweDelta, -3, 7),
          jealousy: clampDelta(parsed.jealousyDelta, -6, 7),
          corruption: clampDelta(parsed.corruptionDelta, -6, 8),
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

  app.use(
    "/src/assets",
    express.static(path.resolve(__dirname, "src/assets"), {
      maxAge: "1h",
    })
  );

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sovereign of the Fated Dao running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
