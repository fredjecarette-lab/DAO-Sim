// Domain court actions: hold court (tribute + news + a petition), judge petitions,
// swear a pact, and wed a domain maiden to rule her realm. You must be in her realm.

import { courtReq } from "../game/realmOath";
import { laterText } from "../data/storyQuests";
import { installDreams } from "../data/dreams";
import { advanceDream, dreamProgress, getDream, tellDream } from "../game/dreams";
import type { Dispatch, SetStateAction } from "react";
import type { Companion, DomainCourtProgress, GameState, PillKey, ResourceKey } from "../types/game";
import { computeRomanceStage } from "../data/gameData";
import {
  DOMAIN_TUNING,
  courtProgress,
  courtReadyIn,
  courtTribute,
  domainStage,
  getDomainCourt,
  nextDomainNews,
  nextDomainPetition,
  petitionOptionVisible,
  pick,
  nextGrowthGreeting,
  shortName,
  WEDDING_BOND_SCENES,
} from "../data/domains";
import { appendLog, clampStat, queueRewardBurst } from "../game/engine";
import { sound } from "../utils/sound";
import { withCourtOrder } from "../game/realmCourts";
import { askTopic, claimRegalia, courtFavour, HALL_TUNING, readPlaceNote, spendNight, takeStroll } from "../game/realmHall";
import type { RegaliaSlot } from "../data/realmHalls/types";

const addFlag = (flags: string[], f?: string) => (f && !flags.includes(f) ? [...flags, f] : flags);

function patchCourt(prev: GameState, realmId: string, patch: Partial<DomainCourtProgress>): GameState["domainCourts"] {
  return { ...(prev.domainCourts ?? {}), [realmId]: { ...courtProgress(prev, realmId), ...patch } };
}

function updateCompanion(list: Companion[], id: string, fn: (c: Companion) => Companion): Companion[] {
  return list.map((c) => {
    if (c.id !== id) return c;
    const next = fn(c);
    next.romanceStage = computeRomanceStage(next);
    return next;
  });
}


/** A spoken line in curly quotes, unless it already opens with a quote or an *action*. */
export const quoteLine = (line: string) => (/^[“*]/.test(line.trim()) ? line : `“${line.replace(/^"|"$/g, "")}”`);

export function useDomainActions(game: GameState, setGame: Dispatch<SetStateAction<GameState>>) {
  void game;

  const handleHoldCourt = (realmId: string) => {
    setGame((prev) => {
      const court = getDomainCourt(realmId);
      const stage = domainStage(prev, realmId);
      const now = Date.now();
      if (!court || !stage || prev.currentLocationId !== realmId || prev.activeTravel) return prev;
      if (courtReadyIn(prev, realmId, now) > 0) return prev;
      const her = prev.companions.find((c) => c.id === court.companionId);
      if (!her) return prev;
      sound.harvest();

      const p = courtProgress(prev, realmId);
      const tribute = courtTribute(prev, realmId, now);
      const news = nextDomainNews(prev, court);
      const petition = p.openPetition ? null : nextDomainPetition(prev, court);
      const missedYou = p.lastVisitAt > 0 && now - p.lastVisitAt >= 8 * 3_600_000;
      // A greeting that notices how far the Sovereign has come plays once, before the usual ones.
      const growth = nextGrowthGreeting(prev, court, p.growthSeen);
      installDreams();
      const greeting = growth?.text ?? pick(court.greetings[stage], p.visits + prev.day) ?? "";

      const parts = [
        greeting,
        `Tribute laid before you: +${tribute.stones} Spirit Stones${tribute.resourceKey && tribute.resourceQty > 0 ? ` and ${tribute.resourceQty} realm goods` : ""}.`,
      ];
      if (news) parts.push(`News of the realm: ${news.title}: ${news.text}`);
      if (missedYou) parts.push(`${shortName(her.name)} missed you (+${DOMAIN_TUNING.missedYouAffection} Affection).`);

      queueRewardBurst("stones", tribute.stones, 0);
      const resources = { ...prev.resources };
      if (tribute.resourceKey && tribute.resourceQty > 0) {
        const k = tribute.resourceKey as ResourceKey;
        resources[k] = (resources[k] ?? 0) + tribute.resourceQty;
      }

      return {
        ...prev,
        stones: prev.stones + tribute.stones,
        resources,
        insightPoints: prev.insightPoints + (news ? 1 : 0),
        companions: missedYou
          ? updateCompanion(prev.companions, her.id, (c) => ({ ...c, affection: clampStat(c.affection + DOMAIN_TUNING.missedYouAffection) }))
          : prev.companions,
        domainCourts: patchCourt(prev, realmId, {
          favour: (p.favour ?? 0) + courtFavour(prev, realmId),
          favourEarned: (p.favourEarned ?? 0) + courtFavour(prev, realmId),
          visits: p.visits + 1,
          lastVisitAt: now,
          newsRead: news ? [...p.newsRead, news.id] : p.newsRead,
          growthSeen: growth ? [...(p.growthSeen ?? []), growth.id] : p.growthSeen,
          openPetition: p.openPetition ?? petition?.id ?? null,
          lastScene: { title: `Court at ${court.courtName}`, text: parts.filter(Boolean).join("\n\n") },
        }),
        log: appendLog(prev.log, prev.day, `Held court at ${court.courtName} (+${tribute.stones} Stones${news ? `, news: ${news.title}` : ""}).`),
      };
    });
  };

  const handleResolveDomainPetition = (realmId: string, optionIndex: number) => {
    setGame((prev) => {
      const court = getDomainCourt(realmId);
      if (!court || prev.currentLocationId !== realmId) return prev;
      const p = courtProgress(prev, realmId);
      const pet = court.petitions.find((x) => x.id === p.openPetition);
      if (!pet) return prev;
      const her = prev.companions.find((c) => c.id === court.companionId);
      const opt = pet.options[optionIndex];
      if (!opt || !petitionOptionVisible(opt, her, prev)) return prev;
      sound.breakthrough();
      if (opt.stones && opt.stones > 0) queueRewardBurst("stones", opt.stones, 0);
      // Her realm's region steadies at the Throne too (game/realmCourts.ts).
      return withCourtOrder({
        ...prev,
        stones: Math.max(0, prev.stones + (opt.stones ?? 0)),
        righteous: prev.righteous + (opt.righteous ?? 0),
        demon: prev.demon + (opt.demon ?? 0),
        storyFlags: addFlag(addFlag(prev.storyFlags, opt.setFlag), `petition_${pet.id}`),
        companions: updateCompanion(prev.companions, court.companionId, (c) => ({
          ...c,
          affection: clampStat(c.affection + (opt.affection ?? 0)),
          trust: clampStat(c.trust + (opt.trust ?? 0)),
          awe: clampStat(c.awe + (opt.awe ?? 0)),
          corruption: clampStat(c.corruption + (opt.corruption ?? 0), -100, 100),
        })),
        domainCourts: patchCourt(prev, realmId, {
          favour: (p.favour ?? 0) + HALL_TUNING.petition,
          favourEarned: (p.favourEarned ?? 0) + HALL_TUNING.petition,
          openPetition: null,
          resolvedPetitions: [...p.resolvedPetitions, pet.id],
          lastScene: { title: pet.title, text: `${opt.label}\n\n${laterText(opt.outcome, opt.outcomeAfter, prev.storyFlags)}` },
        }),
        log: appendLog(prev.log, prev.day, `Judged "${pet.title}" at ${court.courtName}: ${opt.label}.`),
      }, realmId);
    });
  };

  const handleSwearPact = (realmId: string) => {
    setGame((prev) => {
      const court = getDomainCourt(realmId);
      if (!court || prev.currentLocationId !== realmId || domainStage(prev, realmId) !== "sworn") return prev;
      const her = prev.companions.find((c) => c.id === court.companionId);
      const r = courtReq(prev, court, "pact");
      if (!her || her.affection < r.affection || her.trust < r.trust || prev.stones < r.stones) return prev;
      const res = { ...prev.resources };
      for (const [k, n] of Object.entries(r.resources ?? {}) as [ResourceKey, number][]) {
        if ((res[k] ?? 0) < n) return prev;
        res[k] -= n;
      }
      sound.breakthrough();
      return {
        ...prev,
        stones: prev.stones - r.stones,
        resources: res,
        insightPoints: prev.insightPoints + 2,
        storyFlags: addFlag(prev.storyFlags, `pact_${court.companionId}`),
        companions: updateCompanion(prev.companions, court.companionId, (c) => ({
          ...c,
          affection: clampStat(c.affection + 6),
          trust: clampStat(c.trust + 8),
        })),
        domainCourts: patchCourt(prev, realmId, {
          pact: true,
          lastScene: { title: court.pact.name, text: `${court.pact.scene}\n\n${quoteLine(court.pact.vowLine)}` },
        }),
        log: appendLog(prev.log, prev.day, `Swore the ${court.pact.name} with ${her.name}. Her realm's tribute rises.`),
      };
    });
  };

  const handleWedDomain = (realmId: string, residence: "domain" | "sect") => {
    setGame((prev) => {
      const court = getDomainCourt(realmId);
      if (!court || prev.currentLocationId !== realmId || domainStage(prev, realmId) !== "pact") return prev;
      const her = prev.companions.find((c) => c.id === court.companionId);
      const r = courtReq(prev, court, "wedding");
      if (!her || her.affection < r.affection || her.trust < r.trust || prev.stones < r.stones) return prev;
      // The order of firsts (bible §2): the wedding and its night come after the first night (bond scene 4).
      if ((her.completedMilestones?.length ?? 0) < WEDDING_BOND_SCENES) return prev;
      const res = { ...prev.resources };
      for (const [k, n] of Object.entries(r.resources ?? {}) as [ResourceKey, number][]) {
        if ((res[k] ?? 0) < n) return prev;
        res[k] -= n;
      }
      const pills = { ...prev.pills };
      for (const [k, n] of Object.entries(r.pills ?? {}) as [PillKey, number][]) {
        if ((pills[k] ?? 0) < n) return prev;
        pills[k] -= n;
      }
      sound.breakthrough();
      const line = residence === "domain" ? court.wedding.stayLine : court.wedding.comeHomeLine;
      return {
        ...prev,
        stones: prev.stones - r.stones,
        resources: res,
        pills,
        insightPoints: prev.insightPoints + 5,
        storyFlags: addFlag(addFlag(prev.storyFlags, `wed_${court.companionId}`), "wed_any_domain"),
        companions: updateCompanion(prev.companions, court.companionId, (c) => ({
          ...c,
          affection: clampStat(c.affection + 10),
          trust: clampStat(c.trust + 10),
          recruited: true,
          staysInDomain: residence === "domain",
        })),
        domainCourts: patchCourt(prev, realmId, {
          wed: true,
          lastScene: {
            title: court.wedding.name,
            text: [court.wedding.ceremony, court.wedding.night, court.wedding.morning, quoteLine(line)].filter(Boolean).join("\n\n"),
          },
        }),
        log: appendLog(prev.log, prev.day, `Wed ${her.name}. You are now ${court.playerTitle}.`),
      };
    });
  };

  /** After the wedding: she keeps her court, or comes home to Cloudpeak with you. */
  const handleSetDomainResidence = (realmId: string, residence: "domain" | "sect") => {
    setGame((prev) => {
      const court = getDomainCourt(realmId);
      if (!court || prev.currentLocationId !== realmId || !courtProgress(prev, realmId).wed) return prev;
      const her = prev.companions.find((c) => c.id === court.companionId);
      if (!her) return prev;
      const farewell = pick(court.farewells, prev.day) ?? "";
      return {
        ...prev,
        partyIds: residence === "domain" ? prev.partyIds.filter((id) => id !== her.id) : prev.partyIds,
        companions: prev.companions.map((c) => (c.id === her.id ? { ...c, staysInDomain: residence === "domain" } : c)),
        domainCourts: patchCourt(prev, realmId, {
          lastScene: {
            title: residence === "domain" ? `${her.name} keeps her court` : `${her.name} comes home`,
            text: residence === "domain" ? farewell : court.wedding.comeHomeLine,
          },
        }),
        log: appendLog(
          prev.log,
          prev.day,
          residence === "domain" ? `${her.name} returned to rule ${court.courtName}.` : `${her.name} travels home with you to Cloudpeak.`
        ),
      };
    });
  };

  const handleDismissCourtScene = (realmId: string) => {
    setGame((prev) => ({ ...prev, domainCourts: patchCourt(prev, realmId, { lastScene: null }) }));
  };

  /** She tells you her dream (game/dreams.ts). */
  const handleTellDream = (companionId: string) => {
    setGame((prev) => {
      const next = tellDream(prev, companionId);
      if (!next) return prev;
      const her = prev.companions.find((c) => c.id === companionId);
      const d = getDream(companionId);
      return { ...next, log: appendLog(next.log, prev.day, `${her?.name ?? "She"} told you her dream: ${d?.title ?? ""}.`) };
    });
  };

  /** You help with the next chapter of her dream; the fifth makes it come true. */
  const handleAdvanceDream = (companionId: string) => {
    setGame((prev) => {
      const next = advanceDream(prev, companionId);
      if (!next) return prev;
      const p = dreamProgress(next, companionId);
      const d = getDream(companionId);
      const her = prev.companions.find((c) => c.id === companionId);
      if (p.done) sound.breakthrough();
      else sound.harvest();
      const whose = her ? `${her.name}'s` : "Her";
      const what = p.done ? `${whose} dream came true: ${d?.celebration.title ?? ""}.` : `${d?.steps[p.step - 1]?.title ?? "A chapter"} (${whose} dream, ${p.step}/5).`;
      return { ...next, log: appendLog(next.log, prev.day, what) };
    });
  };

  /** Her hall (game/realmHall.ts): read a place's next note, ask her about something, stroll her realm, her regalia. */
  const handleReadPlaceNote = (realmId: string, placeId: string) => {
    setGame((prev) => readPlaceNote(prev, realmId, placeId) ?? prev);
  };
  const handleAskTopic = (realmId: string, topicId: string) => {
    setGame((prev) => askTopic(prev, realmId, topicId) ?? prev);
  };
  const handleTakeStroll = (realmId: string) => {
    setGame((prev) => {
      const r = takeStroll(prev, realmId, Date.now());
      if (!r) return prev;
      sound.harvest();
      return r.state;
    });
  };
  const handleSpendNight = (realmId: string, nightId: string, answer?: number) => {
    setGame((prev) => spendNight(prev, realmId, nightId, answer) ?? prev);
  };
  const handleClaimRegalia = (realmId: string, slot: RegaliaSlot) => {
    setGame((prev) => {
      const r = claimRegalia(prev, realmId, slot);
      if (!r) return prev;
      sound.breakthrough();
      return r.state;
    });
  };

  return {
    handleReadPlaceNote,
    handleAskTopic,
    handleTakeStroll,
    handleClaimRegalia,
    handleSpendNight,
    handleTellDream,
    handleAdvanceDream,
    handleHoldCourt,
    handleResolveDomainPetition,
    handleSwearPact,
    handleWedDomain,
    handleSetDomainResidence,
    handleDismissCourtScene,
  };
}
