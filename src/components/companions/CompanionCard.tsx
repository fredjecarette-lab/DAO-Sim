import React from "react";
import { REALM_TARGETS } from "../../data/gameData";
import { talkedRecently } from "../../game/socialClock";
import { Crown, Heart, Lock, MessageSquare } from "lucide-react";
import type { Companion, GameState } from "../../types/game";
import { getCompanionCourtingProfile } from "../../data/gameData";
import { getDynamicCompanionOverviewArt } from "../../data/companionIllustrations";
import { Button, Panel, cx } from "../ui";
import { Portrait, StatChip } from "./shared";
import { idleThought, nextAuthoredTalk } from "../../data/guidedDialogue";
import { Tag } from "../world/parts";
import { useSleek } from "../../utils/uiStyle";

/** Sleek: the status as a two-word pill (companionStatus' sentence stays the accessible label). */
export function shortStatus(status: string): string {
  if (status.startsWith("Strained")) return "Strained";
  if (status.startsWith("New messages")) return "New messages";
  if (status.startsWith("New conversation")) return "New talk";
  if (status.startsWith("New heart")) return "Heart event";
  if (status.startsWith("Waiting at your gate")) return "At your gate";
  return status;
}

export interface CompanionCardProps {
  c: Companion;
  gameState: GameState;
  isActiveChat: boolean;
  isFavorite: boolean;
  unread: boolean;
  milestoneReady: boolean;
  canTalk: boolean;
  /** Arrived at the gate (or recruited / a realm sovereign). */
  arrived: boolean;
  /** An open recruit / maiden / bond quest step exists. */
  hasQuest: boolean;
  onTalk: () => void;
  onOpen: () => void;
}

/** What is waiting with her, in a few words, or null on a quiet day (the roster card's status line and the
 *  portrait grid's glowing ring). */
export function companionStatus(
  c: Companion,
  gameState: GameState,
  o: { unread: boolean; milestoneReady: boolean; canTalk: boolean; arrived: boolean }
): string | null {
  // A new authored conversation (not had yet in this stretch of real time).
  const talk = o.canTalk ? nextAuthoredTalk(c, gameState) : null;
  return c.strained
    ? "Strained: make amends"
    : o.unread
    ? "New messages to read"
    : talk && !talkedRecently(gameState, c.id)
    ? `New conversation: ${talk.title}`
    : o.milestoneReady
    ? "New heart event ready"
    : !c.recruited && !c.staysInDomain && o.arrived
    ? "Waiting at your gate"
    : null;
}

/** Roster card: portrait, name/title, hearts, compact stats and two actions (Talk, Profile). */
export const CompanionCard: React.FC<CompanionCardProps> = ({
  c,
  gameState,
  isActiveChat,
  isFavorite,
  unread,
  milestoneReady,
  canTalk,
  arrived,
  hasQuest,
  onTalk,
  onOpen,
}) => {
  const court = getCompanionCourtingProfile(c, gameState);
  const art = getDynamicCompanionOverviewArt(c, gameState.chatHistory?.[c.id] ?? []);
  const showStats = canTalk;
  const status = companionStatus(c, gameState, { unread, milestoneReady, canTalk, arrived });
  // On quiet days the card shows what she is privately thinking instead.
  const thought = status ? null : idleThought(c, gameState);
  const sleek = useSleek();

  if (sleek) {
    const inCircle = (gameState.innerCircle ?? []).includes(c.id);
    return (
      <Panel as="article" className={cx("!p-3", isActiveChat && "ring-2 ring-vermilion/55")}>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onOpen} data-tutorial={`companion-open-${c.id}`} className="pressable flex min-w-0 flex-1 items-center gap-3 text-left" aria-label={`${c.name}: profile`}>
            <span className="relative shrink-0">
              <Portrait c={c} src={art.portraitUrl} alt={`${c.name} (${art.moodLabel})`} className="h-[64px] w-[50px] bg-paper-4" />
              {unread && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-vermilion" aria-label="New message" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5">
                <span className="min-w-0 truncate text-[15px] font-semibold leading-tight text-ink">{c.name}</span>
                {inCircle && <Heart className="h-3.5 w-3.5 shrink-0 fill-current text-jade" aria-label="Inner Circle" role="img" />}
                {isFavorite && <Crown className="h-3.5 w-3.5 shrink-0 text-[#8a6418]" aria-label="Crowned Favourite" role="img" />}
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-ink-3">{c.title}</span>
              <span className="mt-1.5 flex flex-wrap items-center gap-1">
                <Tag tone="vermilion">
                  <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
                  {court.hearts}/10
                </Tag>
                {status ? (
                  <Tag tone={c.strained ? "vermilion" : "jade"}>
                    <span aria-hidden="true" className={cx("h-1.5 w-1.5 rounded-full", c.strained ? "bg-vermilion" : "bg-jade")} />
                    <span title={status}>{shortStatus(status)}</span>
                  </Tag>
                ) : (
                  <Tag>{court.dispositionStage}</Tag>
                )}
                {showStats && <Tag>Lv.{c.level}</Tag>}
              </span>
            </span>
          </button>
          {canTalk ? (
            <Button variant="ghost" size="sm" className="shrink-0 !text-vermilion" data-tutorial={`companion-talk-${c.id}`} onClick={onTalk}>
              {c.staysInDomain ? "Visit" : "Talk"}
            </Button>
          ) : arrived && hasQuest ? (
            <Button variant="ghost" size="sm" className="shrink-0 !text-vermilion" onClick={onOpen}>
              Greet
            </Button>
          ) : (
            <span className="flex shrink-0 items-center gap-1 text-[11.5px] text-ink-3">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {c.staysInDomain ? "Domain" : !arrived ? "Not here" : "Locked"}
            </span>
          )}
        </div>
        {showStats && (
          <div className="mt-2 flex flex-wrap gap-1 pl-[62px]">
            <StatChip label={c.gender === "male" ? "Bond" : "Aff"} value={c.affection} tone="vermilion" />
            <StatChip label="Trust" value={c.trust} tone="jade" />
            <StatChip label="Awe" value={c.awe} tone="gold" />
          </div>
        )}
      </Panel>
    );
  }

  return (
    <Panel as="article" className={cx(isActiveChat && "ring-2 ring-vermilion/55")}>
      <div className="flex cursor-pointer gap-3.5" onClick={onOpen}>
        <div className="relative shrink-0">
          <Portrait
            c={c}
            src={art.portraitUrl}
            alt={`${c.name} (${art.moodLabel})`}
            className="h-[92px] w-[70px] border border-[color:var(--thread)] bg-paper-4 shadow-[0_2px_6px_rgba(20,20,30,0.18)]"
          />
          {unread && (
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-paper-2 bg-vermilion" aria-label="New message" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-1.5">
            <h3 className="min-w-0 flex-1 truncate font-heading text-[16.5px] font-extrabold leading-tight text-ink">
              {c.name}
            </h3>
            {/* The same marks as on her page: a jade heart for the Inner Circle, a gold crown for the favourite. */}
            {(gameState.innerCircle ?? []).includes(c.id) && (
              <Heart className="mt-0.5 h-4 w-4 shrink-0 fill-current text-jade" aria-label="Inner Circle" role="img" />
            )}
            {isFavorite && <Crown className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6418]" aria-label="Crowned Favourite" role="img" />}
            <span className="mt-0.5 shrink-0 text-[11px] tabular-nums text-ink-3">Lv.{c.level}</span>
          </div>
          <p className="mt-1 truncate text-[12px] font-semibold text-gold">
            {c.title}
            {c.formalRank ? <span className="text-jade"> · {c.formalRank}</span> : null}
          </p>
          <div className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[11.5px] text-ink-2">
            <Heart className="h-3.5 w-3.5 shrink-0 fill-vermilion text-vermilion" aria-hidden="true" />
            <span className="shrink-0 font-bold tabular-nums text-vermilion">{court.hearts}/10</span>
            <span className="truncate text-ink-3">· {court.dispositionStage}</span>
          </div>
          {status && <p className="mt-1 truncate text-[11.5px] font-semibold text-vermilion">{status}</p>}
          {thought && <p className="mt-1 text-[11.5px] italic leading-snug text-ink-3">“{thought}”</p>}
          {showStats && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              <StatChip label={c.gender === "male" ? "Bond" : "Aff"} value={c.affection} tone="vermilion" />
              <StatChip label="Trust" value={c.trust} tone="jade" />
              <StatChip label="Awe" value={c.awe} tone="gold" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        {canTalk ? (
          <Button
            variant="primary"
            size="sm"
            data-tutorial={`companion-talk-${c.id}`}
            onClick={onTalk}
            icon={<MessageSquare className="h-4 w-4" />}
          >
            {c.staysInDomain ? "Visit" : "Talk"}
          </Button>
        ) : arrived && hasQuest ? (
          <Button variant="primary" size="sm" onClick={onOpen}>
            Greet
          </Button>
        ) : (
          <div className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-paper-4 px-2 text-center text-[12px] font-medium leading-tight text-ink-3">
            {c.staysInDomain ? (
              <>
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Win {REALM_TARGETS.find((r) => r.id === c.homeRealmId)?.name ?? "her domain"} first
              </>
            ) : !arrived ? (
              "Not arrived yet"
            ) : (
              "Locked"
            )}
          </div>
        )}
        <Button variant="quiet" size="sm" data-tutorial={`companion-open-${c.id}`} onClick={onOpen} className="justify-self-end">
          Profile ›
        </Button>
      </div>
    </Panel>
  );
};
