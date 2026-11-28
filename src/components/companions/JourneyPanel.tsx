// "Your journey with her": one place that shows where a companion's story stands —
// conversations heard, what unlocks the next one, her personal quest, the women she is
// close to, and the nights she has invited someone in.

import React from "react";
import type { Companion, GameState } from "../../types/game";
import type { CompanionTalk } from "../../types/companionStory";
import { COMPANION_TALKS, JOINT_SCENES, getCompanionPack } from "../../data/companions";
import { isTalkUnlocked, nextTalkToShow, talkLockHint } from "../../data/guidedDialogue";
import { hasMetCompanion, namedCompanions } from "../../data/companions/costars";
import { MAIN_STORY_CHAPTERS } from "../../data/mainStory";
import { Panel, ProgressBar, ScrollHeader } from "../ui";
import { InfoRow } from "./shared";
import { arcProgress, arcsFor } from "../../data/pairArcs";
import { DOMAIN_STAGE_LABEL, courtProgress, domainStage, getDomainCourtByCompanion } from "../../data/domains";

const RELATION_LABEL: Record<string, string> = {
  sister: "Sister",
  friend: "Friend",
  rival: "Rival",
  enemy: "Enemy",
  mentor: "Mentor",
  disciple: "Disciple",
  kin: "Kin",
  liege: "Liege",
  sworn: "Sworn",
  lover: "Lover",
};

/** Why a talk is still locked, in plain words. */
function lockHint(t: CompanionTalk, c: Companion, state: GameState, done: Set<string>): string {
  const u = t.unlock;
  if (u.recruited !== false && !c.recruited) return "after she joins your sect";
  if (u.minChapter && state.storyChapterIndex + 1 < u.minChapter) {
    const ch = MAIN_STORY_CHAPTERS[u.minChapter - 1];
    return `when the story reaches Chapter ${u.minChapter}${ch ? ` · ${ch.title}` : ""}`;
  }
  if (u.afterTalk && !done.has(u.afterTalk)) return "after an earlier conversation";
  if (u.minAffection && c.affection < u.minAffection) return `at ${u.minAffection} ${c.gender === "male" ? "Brotherhood" : "Affection"}`;
  if (u.minTrust && c.trust < u.minTrust) return `at ${u.minTrust} Trust`;
  if (u.minQuestStage && (state.companionQuests?.[c.id] ?? 0) < u.minQuestStage)
    return `after step ${u.minQuestStage} of her personal quest`;
  const waiting = namedCompanions(`talk:${t.id}`, t.stages.map((st) => st.narrative).join("\n"), state.companions, [c.id])
    .map((id) => state.companions.find((x) => x.id === id))
    .filter((x): x is Companion => Boolean(x && !x.recruited && !x.staysInDomain));
  if (waiting.length) return `once ${waiting.map((x) => x.name).join(" and ")} ${waiting.length > 1 ? "have" : "has"} joined your sect`;
  // Milestones, rest time, past lives, flags and paths: the shared hint checks each one against the save.
  return talkLockHint(t, c, state, done);
}

export const JourneyPanel: React.FC<{ c: Companion; gameState: GameState; names: Map<string, string> }> = ({ c, gameState, names }) => {
  const talks = COMPANION_TALKS[c.id] ?? [];
  const pack = getCompanionPack(c.id);
  const done = new Set(gameState.companionStoryProgress?.[c.id]?.completedEpisodes ?? []);
  const heard = talks.filter((t) => done.has(t.id)).length;
  // The next talk you can actually have (talks waiting for someone to join are skipped for now).
  const next = nextTalkToShow(talks, c, gameState, done);
  const nextOpen = next ? isTalkUnlocked(next, c, gameState, done) : false;
  const joints = JOINT_SCENES.filter((j) => j.hostId === c.id || j.guestId === c.id);
  const jointsDone = joints.filter((j) => gameState.storyFlags.includes(`joint_${j.id}`)).length;
  // Only people the player has met are named (the lists fill in as the sect grows).
  const met = (id: string) => hasMetCompanion(gameState, id);
  const romance = c.gender === "female" && c.interRomance && met(c.interRomance.partnerId) ? c.interRomance : undefined;
  const relations = pack?.relations.filter((r) => met(r.id)) ?? [];

  const arcs = arcsFor(c.id).filter((arc) => met(arc.a === c.id ? arc.b : arc.a));
  const court = getDomainCourtByCompanion(c.id);
  const courtStage = court ? domainStage(gameState, court.realmId) : null;
  const courtVisits = court ? courtProgress(gameState, court.realmId).visits : 0;

  if (!pack && talks.length === 0) return null;

  return (
    <Panel>
      <ScrollHeader title="Your journey" meta={talks.length > 0 ? `${heard}/${talks.length} talks` : undefined} />
      <div className="divide-y divide-[color:var(--hairline)]">
        {talks.length > 0 && (
          <InfoRow label="Conversations" tone="text-[#593b8b]">
            <ProgressBar value={heard / talks.length} tone="gold" size="sm" label="Conversations heard" className="mb-1.5" />
            {!next
              ? "You have heard every story she has to tell, for now."
              : nextOpen
              ? <>Ready: <b className="text-ink">{next.title}</b>. Talk to {c.gender === "male" ? "him" : "her"} today.</>
              : <>Next talk unlocks {lockHint(next, c, gameState, done)}.</>}
            <span className="mt-0.5 block text-[11px] text-ink-3">A new conversation every 10 hours or so.</span>
          </InfoRow>
        )}
        {court && (
          <InfoRow label="Her domain" tone="text-vermilion">
            <b className="text-ink">{court.courtName}</b>
            {" · "}
            {courtStage ? `${DOMAIN_STAGE_LABEL[courtStage]} · ${courtVisits} visits` : "not yet aligned with you"}
            <span className="mt-0.5 block text-[11px] text-ink-3">
              {courtStage
                ? "Travel there (World) and open “Her Court” to hold court, swear a pact or wed her."
                : "Ally with or subdue her realm through a World campaign first."}
            </span>
          </InfoRow>
        )}
        {arcs.length > 0 && (
          <InfoRow label="Entwined fates" tone="text-[#593b8b]">
            {arcs
              .map((arc) => {
                const other = names.get(arc.a === c.id ? arc.b : arc.a) ?? "";
                const step = arcProgress(gameState, arc.id).step;
                return `${arc.title} (with ${other}) · ${step >= arc.steps.length ? "woven" : step > 0 ? `step ${step + 1}/${arc.steps.length}` : "not begun"}`;
              })
              .join(" · ")}
            <span className="mt-0.5 block text-[11px] text-ink-3">Stories she shares with another companion (Living Pulse).</span>
          </InfoRow>
        )}
        {romance && (
          <InfoRow label="Her heart, besides you" tone="text-[#593b8b]">
            <b className="text-ink">{names.get(romance.partnerId) ?? romance.partnerId}</b>
            {" · "}
            {romance.status === "secret_crush" ? "a secret crush" : romance.status === "courting" ? "courting" : "lovers"}
          </InfoRow>
        )}
        {relations.length > 0 && (
          <InfoRow label="Who she's close to" tone="text-jade">
            {relations
              .map((r) => `${names.get(r.id) ?? r.id} (${RELATION_LABEL[r.kind] ?? r.kind})`)
              .join(" · ")}
          </InfoRow>
        )}
        {c.gender === "female" && joints.length > 0 && (
          <InfoRow label="Shared nights" tone="text-vermilion">
            {jointsDone}/{joints.length} · Grow close to her and the women she loves: one of them may invite you in.
          </InfoRow>
        )}
      </div>
    </Panel>
  );
};
