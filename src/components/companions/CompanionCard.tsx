import { unwrittenReady } from "../../game/unwritten";
import { unwrittenNightWaiting } from "../../game/unwrittenNights";
import { formalRankTitle } from "../../data/companionsRoster";
import React from "react";
import { REALM_TARGETS } from "../../data/gameData";
import { talkedRecently } from "../../game/socialClock";
import { waitedOn } from "../../game/waitingOn";
import { Crown, Heart, Lock, MessageSquare } from "lucide-react";
import type { Companion, GameState } from "../../types/game";
import { getCompanionCourtingProfile } from "../../data/gameData";
import { getDynamicCompanionOverviewArt } from "../../data/companionIllustrations";
import { Button, Panel, cx } from "../ui";
import { BondIcon, Portrait, StatChip, bondTone } from "./shared";
import { idleThought, nextAuthoredTalk } from "../../data/guidedDialogue";
import { Tag } from "../world/parts";
import { useSleek } from "../../utils/uiStyle";

/** Sleek: the status as a two-word pill (companionStatus' sentence stays the accessible label). */
export function shortStatus(status: string): string {
  if (status.startsWith("Strained")) return "Strained";
  if (status.startsWith("Someone waits")) return "Waited on";
  if (status.startsWith("New messages")) return "New messages";
  if (status.startsWith("New conversation")) return "New talk";
  if (status.startsWith("New heart")) return "Heart event";
  if (status.startsWith("Waiting at your gate")) return "At your gate";
  return status;
}

/** A new talk is no summons: it keeps, and more save up behind it (game/socialClock.ts). It is said quietly, without the
 *  seal, the light and the place at the top that go to those who need you (owner, 31 Dec 2026: “I feel like I have to talk
 *  to each every day in fear of missing out”). */
export const keeps = (status: string | null): boolean => Boolean(status?.startsWith("New conversation"));

/** What a roster entry (a card, or a tile of the portrait grid) is drawn from; `sameCard` compares it. */
export interface RosterEntryProps {
  c: Companion;
  gameState: GameState;
  isActiveChat?: boolean;
  isFavorite?: boolean;
  unread: boolean;
  milestoneReady: boolean;
  canTalk: boolean;
  /** Arrived at the gate (or recruited / a realm sovereign). */
  arrived: boolean;
  /** An open recruit / maiden / bond quest step exists. */
  hasQuest: boolean;
  onOpen: () => void;
}

export interface CompanionCardProps extends RosterEntryProps {
  isActiveChat: boolean;
  isFavorite: boolean;
  onTalk: () => void;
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
    : waitedOn(gameState, c.id, Date.now())
    ? "Someone waits on them"
    : o.milestoneReady
    ? "New heart event ready"
    : unwrittenReady(gameState, c) !== null
    ? `${c.gender === "male" ? "His" : "Her"} thread stirs`
    : unwrittenNightWaiting(gameState, c)
    ? "Her Unwritten night waits"
    : !c.recruited && !c.staysInDomain && o.arrived
    ? "Waiting at your gate"
    : talk && !talkedRecently(gameState, c.id)
    ? `New conversation: ${talk.title}`
    : null;
}

/** Roster card: portrait, name/title, hearts, compact stats and two actions (Talk, Profile). */
const CompanionCardView: React.FC<CompanionCardProps> = ({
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
  // Someone not yet met: a name and a title only (29 strangers each showed 0/10 and a mood, “Teasing Behind a Silk Fan”).
  const stranger = !c.recruited && !c.staysInDomain && !arrived;

  if (sleek) {
    const inCircle = (gameState.innerCircle ?? []).includes(c.id);
    return (
      <Panel as="article" className={cx("!p-3", isActiveChat && "ring-2 ring-vermilion/55")}>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onOpen} className="pressable flex min-w-0 flex-1 items-center gap-3 text-left" aria-label={`${c.name}: profile`}>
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
              {/* One row whatever the tag says: a long disposition truncates rather than push Lv. below (audit). */}
              {!stranger && <span className="mt-1.5 flex min-w-0 items-center gap-1">
                <Tag tone={bondTone(c)} className="shrink-0">
                  <BondIcon c={c} className="h-3 w-3" />
                  {court.hearts}/10
                </Tag>
                {status ? (
                  <Tag tone={c.strained ? "vermilion" : keeps(status) ? "ink" : "jade"} className="shrink-0">
                    {!keeps(status) && <span aria-hidden="true" className={cx("h-1.5 w-1.5 rounded-full", c.strained ? "bg-vermilion" : "bg-jade")} />}
                    <span title={status}>{shortStatus(status)}</span>
                  </Tag>
                ) : (
                  <Tag className="min-w-0 overflow-hidden">
                    <span className="truncate">{court.dispositionStage}</span>
                  </Tag>
                )}
                {showStats && <Tag className="shrink-0">Lv.{c.level}</Tag>}
              </span>}
            </span>
          </button>
          {canTalk ? (
            <Button variant="ghost" size="sm" className="shrink-0 !text-vermilion" onClick={onTalk}>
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
        {/* Sleek: hearts and the talk chip say enough; her page keeps Affection, Trust and Awe. */}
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
            {c.formalRank ? <span className="text-jade"> · {formalRankTitle(c)}</span> : null}
          </p>
          {!stranger && <div className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[11.5px] text-ink-2">
            <BondIcon c={c} className={cx("h-3.5 w-3.5", c.gender === "male" ? "text-jade" : "text-vermilion")} />
            <span className={cx("shrink-0 font-bold tabular-nums", c.gender === "male" ? "text-jade" : "text-vermilion")}>{court.hearts}/10</span>
            <span className="truncate text-ink-3">· {court.dispositionStage}</span>
          </div>}
          {status && <p className={cx("mt-1 truncate text-[11.5px]", keeps(status) ? "text-ink-3" : "font-semibold text-vermilion")}>{status}</p>}
          {thought && !stranger && <p className="mt-1 text-[11.5px] italic leading-snug text-ink-3">“{thought}”</p>}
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
        <Button variant="quiet" size="sm" onClick={onOpen} className="justify-self-end">
          Profile ›
        </Button>
      </div>
    </Panel>
  );
};

/**
 * A card re-renders only when she, what is waiting with her, or the parts of the game it reads change, and at most
 * once a minute otherwise (her talk's rest running out, the day's portrait): the game tick changes stones every
 * second and rebuilt all forty cards each time (perf audit, Dec 2026). Its handlers only close over her id and these
 * flags, so a stale closure does the same thing.
 */
export const sameCard = (a: RosterEntryProps, b: RosterEntryProps): boolean =>
  a.c === b.c &&
  a.isActiveChat === b.isActiveChat &&
  a.isFavorite === b.isFavorite &&
  a.unread === b.unread &&
  a.milestoneReady === b.milestoneReady &&
  a.canTalk === b.canTalk &&
  a.arrived === b.arrived &&
  a.hasQuest === b.hasQuest &&
  a.gameState.chatHistory?.[a.c.id] === b.gameState.chatHistory?.[b.c.id] &&
  a.gameState.companionStoryProgress === b.gameState.companionStoryProgress &&
  a.gameState.ties === b.gameState.ties &&
  a.gameState.storyFlags === b.gameState.storyFlags &&
  a.gameState.innerCircle === b.gameState.innerCircle &&
  a.gameState.companionQuests === b.gameState.companionQuests &&
  Math.floor((a.gameState.lastTickAt ?? 0) / 60_000) === Math.floor((b.gameState.lastTickAt ?? 0) / 60_000);

export const CompanionCard = React.memo(CompanionCardView, sameCard);
